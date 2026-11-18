import { fromBase64, toBase64, toHex } from '@mysten/sui/utils'
import { sha256 } from '@noble/hashes/sha2.js'
import { LEGACY_SOUL_PACKAGE } from '../soulidity/browser-legacy-soul-read'
import { privateLoadoutCanonical, privateLoadoutCheck as check, type PrivateLoadoutScope } from './private-loadout-library'
import { encodePrivateLoadoutRecovery, parsePrivateLoadoutRecoveryExport, type PrivateLoadoutRecovery } from './private-loadout-recovery'

const SCHEMA = 'soulidity.private-loadout-source-handoff.v1'
export const PRIVATE_LOADOUT_HANDOFF_MAX_BYTES = 30 * 1024 * 1024
const MAX_SIGNATURE_LENGTH = 32768
const utf8 = new TextEncoder()

type VerifyPersonalAuthorization = (message: Uint8Array, signature: string, owner: string) => Promise<void>
type HandoffScope = { scope: PrivateLoadoutScope; originalPackageId: string; verify: VerifyPersonalAuthorization }

function readPreparedRecovery(recovery: string, scope: PrivateLoadoutScope, originalPackageId: string) {
  check(originalPackageId === LEGACY_SOUL_PACKAGE, 'PRIVATE_LOADOUT_HANDOFF_ORIGINAL_REQUIRED')
  const { record, walrus } = parsePrivateLoadoutRecoveryExport(recovery, scope, originalPackageId)
  check(record.config.protocolGateId === null && record.config.p1GatePackage === undefined,
    'PRIVATE_LOADOUT_HANDOFF_ORIGINAL_REQUIRED')
  const packet = record.transaction?.packet
  check(record.status === 'ACTIVE' && record.paymentStarted && record.storage && walrus?.register && walrus.certify
    && packet?.phase === 'PREPARED' && packet.signature === null, 'PRIVATE_LOADOUT_HANDOFF_PREPARED_PAID_REQUIRED')
  check(encodePrivateLoadoutRecovery(record, walrus) === recovery, 'PRIVATE_LOADOUT_HANDOFF_NONCANONICAL_RECOVERY')
  return { recovery, record, walrus, headDigest: packet.digest }
}

function authorizationMessage(recovery: string, record: PrivateLoadoutRecovery, headDigest: string) {
  return utf8.encode('Soulidity source device handoff\n'
    + 'Authorize transfer of this prepared paid loadout recovery to another device.\n'
    + privateLoadoutCanonical({ schema: SCHEMA, network: 'sui:mainnet', scope: record.context.scope,
      originalPackageId: record.context.originalPackageId, requestId: record.context.requestId,
      headDigest, recoverySha256: toHex(sha256(utf8.encode(recovery))) }))
}

function signatureBytes(value: unknown): asserts value is string {
  check(typeof value === 'string' && value.length > 0 && value.length <= MAX_SIGNATURE_LENGTH
    && value.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(value) && toBase64(fromBase64(value)) === value,
  'PRIVATE_LOADOUT_HANDOFF_SIGNATURE_INVALID')
}

function serializeHandoff(recovery: string, signature: string) {
  return JSON.stringify({ schema: SCHEMA, recovery, signature })
}

/** Bind the source wallet's personal authorization to the unchanged unsigned recovery. */
export async function createPrivateLoadoutHandoff(input: HandoffScope & {
  recovery: string; sign: (message: Uint8Array) => Promise<string>
}): Promise<string> {
  const { recovery, scope, originalPackageId, sign, verify } = input
  const { record, headDigest } = readPreparedRecovery(recovery, scope, originalPackageId)
  check(utf8.encode(serializeHandoff(recovery, '')).byteLength <= PRIVATE_LOADOUT_HANDOFF_MAX_BYTES - MAX_SIGNATURE_LENGTH,
    'PRIVATE_LOADOUT_HANDOFF_TOO_LARGE')
  const message = authorizationMessage(recovery, record, headDigest)
  const signature = await sign(new Uint8Array(message))
  signatureBytes(signature)
  await verify(message, signature, record.context.scope.owner)
  return serializeHandoff(recovery, signature)
}

export async function readPrivateLoadoutHandoff(input: HandoffScope & { encoded: string }) {
  const { encoded, scope, originalPackageId, verify } = input
  check(typeof encoded === 'string' && encoded.length > 0 && encoded.length <= PRIVATE_LOADOUT_HANDOFF_MAX_BYTES
    && utf8.encode(encoded).byteLength <= PRIVATE_LOADOUT_HANDOFF_MAX_BYTES, 'PRIVATE_LOADOUT_HANDOFF_TOO_LARGE')
  const envelope: unknown = JSON.parse(encoded)
  check(envelope && typeof envelope === 'object' && 'schema' in envelope && envelope.schema === SCHEMA
    && 'recovery' in envelope && typeof envelope.recovery === 'string' && 'signature' in envelope,
  'PRIVATE_LOADOUT_HANDOFF_INVALID')
  const { recovery, signature } = envelope
  signatureBytes(signature)
  check(serializeHandoff(recovery, signature) === encoded, 'PRIVATE_LOADOUT_HANDOFF_NONCANONICAL')
  const { record, walrus, headDigest } = readPreparedRecovery(recovery, scope, originalPackageId)
  await verify(authorizationMessage(recovery, record, headDigest), signature, record.context.scope.owner)
  return { recovery, record, walrus }
}
