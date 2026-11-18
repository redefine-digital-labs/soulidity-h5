import { bcs } from '@mysten/sui/bcs'
import { deriveDynamicFieldID, fromBase64, toBase64 } from '@mysten/sui/utils'
import { sha256 } from '@noble/hashes/sha2.js'
import { decodeNativeBcs, receiveId } from './native-receive'
import type { EquipmentReadSet } from './native-equipment'
import type { PackRelease } from './native-equipment-pack'

const A = bcs.Address, U = bcs.u64(), V = bcs.vector(bcs.u8())
const fields = { version: U, protocol_config_id: A, soul_id: A, soul_state_id: A, release_id: A,
  root_id: A, root_version: U, root_content_commitment: V, release_content_commitment: V,
  buyer: A, paid_atomic: U, issued_at_ms: U, legacy_pass_id: bcs.option(A) }
export const SoulPackPassV1Bcs = bcs.struct('SoulPackPassV1', { id: A, ...fields, commitment: V })
const PassCommitmentBcs = bcs.struct('SoulPackPassCommitmentV1', { domain: V, ...fields })
export const SoulPackAccessKeyV1Bcs = bcs.struct('SoulPackAccessKeyV1', { soul_id: A })
const EmptyKey = bcs.struct('SoulPackEntitlementsKeyV1', { dummy_field: bcs.bool() })
const Entitlements = bcs.vector(bcs.struct('SoulPackEntitlementV1', { release_id: A, pass_id: A }))
export type SoulPackPass = ReturnType<typeof SoulPackPassV1Bcs.parse>
export interface SoulPackBinding { soulId: string; stateId: string; protocolConfigId: string; equipmentId: string }
const equal = (a: number[], b: number[]) => a.length === 32 && b.length === 32 && a.every((byte, index) => byte === b[index])
function check(value: unknown, message: string): asserts value { if (!value) throw new Error(message) }

export function soulPackPassCommitment(pass: SoulPackPass) {
  return [...sha256(PassCommitmentBcs.serialize({ ...pass,
    domain: [...new TextEncoder().encode('animacraft/runtime/soul-pack-pass/v1')],
  }).toBytes())]
}
export function assertSoulPackPass(pass: SoulPackPass, scope: Pick<SoulPackBinding, 'soulId' | 'stateId' | 'protocolConfigId'>) {
  check(pass.version === '1' && pass.soul_id === scope.soulId && pass.soul_state_id === scope.stateId
    && pass.protocol_config_id === scope.protocolConfigId && equal(pass.commitment, soulPackPassCommitment(pass)),
  'Pack Pass Soul, protocol or commitment mismatch.')
}

/** Shared Pass authority follows the exact Soul. Buyer remains receipt data. */
export async function readSoulPackPass(reads: EquipmentReadSet, input: {
  runtimeType: (name: string) => string; protocolConfigId: string; soulId: string; stateId: string; release: PackRelease
}): Promise<SoulPackPass | null> {
  const { release } = input, key = { soul_id: receiveId(input.soulId) }, keyType = input.runtimeType('SoulPackAccessKeyV1')
  const fieldId = deriveDynamicFieldID(release.id, keyType, SoulPackAccessKeyV1Bcs.serialize(key).toBytes())
  const bytes = await reads.optional(fieldId, `0x2::dynamic_field::Field<${keyType},0x2::object::ID>`, 2, release.id)
  if (bytes === null) return null
  const field = decodeNativeBcs(bcs.struct('Field', { id: A, name: SoulPackAccessKeyV1Bcs, value: A }), bytes)
  check(field.id === fieldId && field.name.soul_id === input.soulId, 'Pack Pass lookup belongs to a different Soul.')
  const passId = receiveId(field.value)
  const pass = decodeNativeBcs(SoulPackPassV1Bcs, await reads.read(passId, input.runtimeType('SoulPackPassV1'), 3))
  assertSoulPackPass(pass, input)
  check(pass.id === passId && pass.release_id === release.id && pass.root_id === release.root_id
    && pass.root_version === release.root_version && equal(pass.root_content_commitment, release.root_content_commitment)
    && equal(pass.release_content_commitment, release.content_commitment), 'Pack Pass Release or content binding mismatch.')
  return pass
}

type Cursor = { schema: 'soulidity.soul-pack-page.v1'; equipmentId: string; offset: number }
const cursor = (equipmentId: string, offset: number) => toBase64(new TextEncoder().encode(JSON.stringify({
  schema: 'soulidity.soul-pack-page.v1', equipmentId, offset,
})))
function parseCursor(value: string | undefined, scope: SoulPackBinding): Cursor | null {
  if (!value) return null
  let parsed: unknown
  try { parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(fromBase64(value))) }
  catch { return null }
  if (!parsed || typeof parsed !== 'object' || !('schema' in parsed) || parsed.schema !== 'soulidity.soul-pack-page.v1') return null
  const row = parsed as Cursor
  check(Object.keys(row).sort().join(',') === 'equipmentId,offset,schema' && row.equipmentId === scope.equipmentId
    && Number.isSafeInteger(row.offset) && row.offset >= 0 && row.offset <= 10000, 'Pack page belongs to another Soul or has an invalid offset.')
  return row
}

/** Enumerate the actual equipment entitlement vector in twenty-Pass pages.
 * The canonical opaque cursor is bound to this Soul's equipment object. */
export async function readSoulPackInventory(reads: EquipmentReadSet, input: {
  runtimeType: (name: string) => string; scope: SoulPackBinding; cursor?: string
}) {
  const { runtimeType: rt, scope } = input
  const parsed = parseCursor(input.cursor, scope)
  // An existing wallet inventory cursor continues on its original reader.
  if (input.cursor && !parsed) return null
  let passType: string
  try { passType = rt('SoulPackPassV1') } catch {
    check(!parsed, 'This saved Soul Pack page requires its original Runtime adapter.')
    return null
  }
  const keyType = rt('SoulPackEntitlementsKeyV1'), valueType = `vector<${rt('SoulPackEntitlementV1')}>`
  const fieldId = deriveDynamicFieldID(scope.equipmentId, keyType, EmptyKey.serialize({ dummy_field: false }).toBytes())
  const bytes = await reads.optional(fieldId, `0x2::dynamic_field::Field<${keyType},${valueType}>`, 2, scope.equipmentId)
  if (bytes === null) { check(!parsed, 'Soul Pack page changed. Refresh its inventory.'); return null }
  const field = decodeNativeBcs(bcs.struct('Field', { id: A, name: EmptyKey, value: Entitlements }), bytes)
  check(field.id === fieldId && field.name.dummy_field === false && field.value.length <= 10000
    && new Set(field.value.map(row => row.pass_id)).size === field.value.length
    && new Set(field.value.map(row => row.release_id)).size === field.value.length, 'Soul Pack entitlement index is inconsistent.')
  const offset = parsed?.offset ?? 0
  check(offset <= field.value.length, 'Soul Pack inventory changed. Refresh it.')
  const entries = field.value.slice(offset, offset + 20)
  const passes = await Promise.all(entries.map(async row => {
    const pass = decodeNativeBcs(SoulPackPassV1Bcs, await reads.read(row.pass_id, passType, 3))
    check(pass.id === row.pass_id && pass.release_id === row.release_id, 'Soul Pack index/Pass mismatch.')
    assertSoulPackPass(pass, scope)
    return pass
  }))
  const hasNextPage = offset + entries.length < field.value.length
  return { passes, hasNextPage, cursor: hasNextPage ? cursor(scope.equipmentId, offset + entries.length) : null }
}
