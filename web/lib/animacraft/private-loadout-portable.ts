import { sha256 } from '@noble/hashes/sha2.js'
import { toHex } from '@mysten/sui/utils'
import type { PrivateNamedLoadoutHeadSnapshot } from '@soulidity/sdk'
import { privateLoadoutCanonical as canonical, privateLoadoutCheck as check, privateLoadoutHash, type PrivateLoadoutScope } from './private-loadout-library'
import { hasPrivateLoadoutHeadReceipt, parsePrivateLoadoutRecovery, parsePrivateLoadoutRecoveryExport, privateLoadoutRecoveryFingerprint,
  privateLoadoutRecoveryKey, validatePrivateLoadoutPaymentRecovery,
  type PrivateLoadoutRecovery, type PrivateLoadoutRecoveryStore, type PrivateLoadoutStorageReceipt } from './private-loadout-recovery'
import { isOriginalP1LoadoutHistory } from './private-loadout-history'
import { validateBrowserPrivateLoadoutConfig, type BrowserPrivateLoadoutConfig } from './browser-private-loadout'
import { isPrivateLoadoutWalletRejection, validatePrivateLoadoutTransactionPacket, type createPrivateLoadoutTransactionAdapter, type PrivateLoadoutPublicPlan,
  type PrivateLoadoutTransactionPacket, type PrivateLoadoutTransactionStatus } from './private-loadout-transaction'
import { parseWalrusSingleRecord, type WalrusSingleRecord } from '../upload/walrus-single-operation'

export type PortablePrivateLoadout = { record: PrivateLoadoutRecovery; walrus: WalrusSingleRecord; handoff?: string }
type ProvePayment = (bundle: PortablePrivateLoadout) => Promise<{ receipt: PrivateLoadoutStorageReceipt; walrus: WalrusSingleRecord }>
export interface PortablePrivateLoadoutStore {
  read(key: string): Promise<PortablePrivateLoadout | null>
  archived(key: string, requestId: string): Promise<PortablePrivateLoadout | null>
  replace(key: string, expected: PortablePrivateLoadout | null, next: PortablePrivateLoadout): Promise<void>
  archive(key: string, expected: PortablePrivateLoadout): Promise<void>
}
const same = (a: unknown, b: unknown) => canonical(a) === canonical(b)
const recordFingerprint = (bundle: PortablePrivateLoadout | null) => bundle === null ? null
  : canonical({ record: privateLoadoutRecoveryFingerprint(bundle.record), walrus: bundle.walrus,
    handoffHash: bundle.handoff ? toHex(sha256(new TextEncoder().encode(bundle.handoff))) : null })

function parsePortable(value: PortablePrivateLoadout, key: string): PortablePrivateLoadout {
  const record = parsePrivateLoadoutRecovery(value.record), walrus = parseWalrusSingleRecord(value.walrus)
  check(privateLoadoutRecoveryKey(record.context.scope, record.context.originalPackageId) === key
    && record.paymentStarted && record.storage && walrus.register && walrus.certify, 'PRIVATE_LOADOUT_PORTABLE_SCOPE_OR_PAYMENT_INVALID')
  validatePrivateLoadoutPaymentRecovery(record, walrus)
  check(value.handoff === undefined || typeof value.handoff === 'string' && value.handoff.length > 0
    && value.handoff.length <= 30 * 1024 * 1024, 'PRIVATE_LOADOUT_PORTABLE_HANDOFF_INVALID')
  return { record, walrus, ...(value.handoff ? { handoff: value.handoff } : {}) }
}

/** A single IDB transaction keeps ciphertext and both original WALs together.
 * This database never provides an active signing record to a controller. */
export function browserPortablePrivateLoadoutStore(): PortablePrivateLoadoutStore {
  async function open() {
    check(typeof indexedDB !== 'undefined', 'PRIVATE_LOADOUT_PORTABLE_STORAGE_REQUIRED')
    return new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('soulidity-private-loadout-portable-v1', 1)
      request.onupgradeneeded = () => request.result.createObjectStore('requests')
      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }
  async function read(storageKey: string, scopeKey = storageKey) {
    const db = await open()
    try {
      return await new Promise<PortablePrivateLoadout | null>((resolve, reject) => {
        const tx = db.transaction('requests'), request = tx.objectStore('requests').get(storageKey)
        tx.onabort = () => reject(tx.error)
        tx.oncomplete = () => {
          try { resolve(request.result === undefined ? null : parsePortable(request.result, scopeKey)) }
          catch (error) { reject(error) }
        }
      })
    } finally { db.close() }
  }
  async function update(key: string, expected: PortablePrivateLoadout | null, next: PortablePrivateLoadout, archive: boolean) {
    const after = parsePortable(next, key), fingerprint = recordFingerprint(expected)
    check(archive === (after.record.status === 'ARCHIVED'), 'PRIVATE_LOADOUT_PORTABLE_ARCHIVE_MISMATCH')
    const db = await open()
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('requests', 'readwrite', { durability: 'strict' }), rows = tx.objectStore('requests')
        const current = rows.get(key)
        let failure: unknown
        const abort = (error: unknown) => { failure = error; tx.abort() }
        tx.onabort = () => reject(failure ?? tx.error)
        tx.oncomplete = () => resolve()
        current.onsuccess = () => {
          try {
            const prior = current.result === undefined ? null : parsePortable(current.result, key)
            check(recordFingerprint(prior) === fingerprint, 'PRIVATE_LOADOUT_PORTABLE_COLLISION')
            if (!archive) { rows.put(after, key); return }
            const id = `${key}:${after.record.context.requestId}`, existing = rows.get(id)
            existing.onsuccess = () => {
              try {
                check(existing.result === undefined || recordFingerprint(parsePortable(existing.result, key)) === recordFingerprint(after),
                  'PRIVATE_LOADOUT_PORTABLE_ARCHIVE_COLLISION')
                rows.put(after, id); rows.delete(key)
              } catch (error) { abort(error) }
            }
          } catch (error) { abort(error) }
        }
      })
    } finally { db.close() }
  }
  return {
    read, archived: async (key, requestId) => {
      check(privateLoadoutHash(requestId), 'PRIVATE_LOADOUT_PORTABLE_REQUEST_INVALID')
      const archived = await read(`${key}:${requestId}`, key)
      check(!archived || archived.record.status === 'ARCHIVED' && archived.record.context.requestId === requestId,
        'PRIVATE_LOADOUT_PORTABLE_ARCHIVE_MISMATCH')
      return archived
    },
    replace: (key, expected, next) => update(key, expected, next, false),
    archive: (key, expected) => update(key, expected, { ...expected, record: { ...expected.record, status: 'ARCHIVED' } }, true),
  }
}

function mergePortable(prior: PortablePrivateLoadout, next: PortablePrivateLoadout): PortablePrivateLoadout {
  const left = prior.record, right = next.record
  for (const field of ['config', 'uploadConfig', 'context', 'capture', 'cipherSha256', 'storage'] as const)
    check(same(left[field], right[field]), 'PRIVATE_LOADOUT_PORTABLE_INTENT_CONFLICT')
  // The two payment packets were independently proved final. An advanced
  // export may add a signature or acknowledgment but cannot substitute bytes.
  for (const stage of ['register', 'certify'] as const) {
    const a = prior.walrus[stage]!, b = next.walrus[stage]!
    check(a.bytes === b.bytes && a.digest === b.digest && (!a.signature || !b.signature || a.signature === b.signature),
      'PRIVATE_LOADOUT_PORTABLE_PAYMENT_CONFLICT')
  }
  const a = left.transaction, b = right.transaction
  let transaction = a ?? b
  if (a && b) {
    check(same(a.plan, b.plan) && a.packet.bytes === b.packet.bytes && a.packet.digest === b.packet.digest
      && (!a.packet.signature || !b.packet.signature || a.packet.signature === b.packet.signature),
    'PRIVATE_LOADOUT_PORTABLE_PACKET_CONFLICT')
    const rank = { PREPARED: 0, CANCELLED: 1, SIGNING: 2, SIGNED: 3, SUCCEEDED: 4, FAILED: 4 }
    check(rank[a.packet.phase] !== 4 || rank[b.packet.phase] !== 4 || a.packet.phase === b.packet.phase,
      'PRIVATE_LOADOUT_PORTABLE_RESULT_CONFLICT')
    const advanced = rank[a.packet.phase] >= rank[b.packet.phase] ? a : b
    transaction = { ...advanced, packet: { ...advanced.packet, signature: a.packet.signature ?? b.packet.signature } }
  }
  const walrus = { ...next.walrus, acknowledged: prior.walrus.acknowledged || next.walrus.acknowledged }
  for (const stage of ['register', 'certify'] as const) {
    const packet = walrus[stage]!
    walrus[stage] = { ...packet, signature: prior.walrus[stage]!.signature ?? packet.signature }
  }
  const handoff = prior.handoff ?? next.handoff
  return { record: { ...left, transaction }, walrus, ...(handoff ? { handoff } : {}) }
}

export async function restorePortablePrivateLoadout(input: {
  encoded: string; scope: PrivateLoadoutScope; config: BrowserPrivateLoadoutConfig; signal: AbortSignal
  handoff?: string
  local: PrivateLoadoutRecoveryStore; portable: PortablePrivateLoadoutStore; provePayment: ProvePayment
  verifySignature: (bytes: string, signature: string, owner: string) => Promise<void>
  readHead: (record: PrivateLoadoutRecovery) => Promise<PrivateNamedLoadoutHeadSnapshot>
}) {
  const { local, portable, signal } = input, config = validateBrowserPrivateLoadoutConfig(input.config)
  const original = config.target.soulidityOriginalPackageId
  const { record, walrus } = parsePrivateLoadoutRecoveryExport(input.encoded, input.scope, original)
  check(isOriginalP1LoadoutHistory(record.config, config) && record.paymentStarted && walrus?.register && walrus.certify,
    'PRIVATE_LOADOUT_PORTABLE_ORIGINAL_PAID_REQUIRED')
  const key = privateLoadoutRecoveryKey(record.context.scope, original)
  return local.exclusive(key, async () => {
    signal.throwIfAborted()
    check(await local.read(key) === null, 'PRIVATE_LOADOUT_PORTABLE_LOCAL_OPERATION_EXISTS')
    const prior = await portable.read(key)
    check(!prior || prior.record.context.requestId === record.context.requestId, 'PRIVATE_LOADOUT_PORTABLE_EXISTING_REQUEST')
    check(await local.archived(key, record.context.requestId) === null
      && await portable.archived(key, record.context.requestId) === null, 'PRIVATE_LOADOUT_PORTABLE_ALREADY_ARCHIVED')
    for (const packet of [record.transaction?.packet, walrus.register, walrus.certify]) {
      if (packet?.signature) {
        await input.verifySignature(packet.bytes, packet.signature, record.context.scope.owner)
        signal.throwIfAborted()
      }
    }
    const proof = await input.provePayment({ record: structuredClone(record), walrus: structuredClone(walrus) })
    signal.throwIfAborted()
    check(proof.walrus.register?.bytes === walrus.register!.bytes && proof.walrus.certify?.bytes === walrus.certify!.bytes
      && (!record.storage || same(record.storage, proof.receipt)), 'PRIVATE_LOADOUT_PORTABLE_RECEIPT_CONFLICT')
    const confirmed = parsePortable({ record: { ...record, status: 'ACTIVE', sequence: 0, storage: proof.receipt }, walrus: proof.walrus,
      handoff: input.handoff }, key)
    const next = prior ? parsePortable(mergePortable(prior, confirmed), key) : confirmed
    const head = await input.readHead(structuredClone(record))
    signal.throwIfAborted()
    check(same(head.scope, record.context.scope), 'PRIVATE_LOADOUT_PORTABLE_CURRENT_SCOPE_CHANGED')
    if (recordFingerprint(prior) !== recordFingerprint(next)) await portable.replace(key, prior, next)
    signal.throwIfAborted()
    const restored = await portable.read(key)
    check(restored && recordFingerprint(restored) === recordFingerprint(next), 'PRIVATE_LOADOUT_PORTABLE_READBACK_MISMATCH')
    return restored
  })
}

export async function queryPortablePrivateLoadout(input: {
  scope: PrivateLoadoutScope; original: string; signal: AbortSignal
  local: PrivateLoadoutRecoveryStore; portable: PortablePrivateLoadoutStore; provePayment: ProvePayment
  transactions: Pick<ReturnType<typeof createPrivateLoadoutTransactionAdapter>, 'query'>
  readHead: (record: PrivateLoadoutRecovery) => Promise<PrivateNamedLoadoutHeadSnapshot>
}) {
  const { signal, portable } = input, key = privateLoadoutRecoveryKey(input.scope, input.original)
  return input.local.exclusive(key, async () => {
    signal.throwIfAborted()
    const bundle = await portable.read(key)
    check(bundle, 'PRIVATE_LOADOUT_PORTABLE_REQUEST_MISSING')
    const { record } = bundle
    let status: PrivateLoadoutTransactionStatus = 'MISSING', digest: string | null = null
    if (record.transaction) {
      const { plan, packet } = record.transaction
      status = await input.transactions.query(structuredClone(plan), structuredClone(packet))
      digest = packet.digest
    }
    signal.throwIfAborted()
    const headReceipt = status !== 'SUCCEEDED'
      && hasPrivateLoadoutHeadReceipt(await input.readHead(structuredClone(record)), record)
    signal.throwIfAborted()
    if (status !== 'SUCCEEDED' && !headReceipt) return { bundle, status, digest, archived: false, headReceipt }
    const proof = await input.provePayment(structuredClone(bundle))
    signal.throwIfAborted()
    check(same(proof.receipt, record.storage), 'PRIVATE_LOADOUT_PORTABLE_RECEIPT_CONFLICT')
    await portable.archive(key, bundle)
    return { bundle, status, digest, archived: true, headReceipt }
  })
}

/** An explicit destination action can use only an authenticated handoff's
 * exact unsigned transaction. Raw backups and interrupted destination attempts
 * stay query-only. There is no prepare, gas refresh or upload capability here. */
export async function submitPortablePrivateLoadoutHandoff(input: {
  scope: PrivateLoadoutScope; original: string; signal: AbortSignal
  local: PrivateLoadoutRecoveryStore; portable: PortablePrivateLoadoutStore
  verifyHandoff: (encoded: string) => Promise<{ record: PrivateLoadoutRecovery }>
  authorize: (bundle: PortablePrivateLoadout) => Promise<void>
  confirm: (plan: PrivateLoadoutPublicPlan, packet: PrivateLoadoutTransactionPacket) => Promise<boolean>
  transactions: Pick<ReturnType<typeof createPrivateLoadoutTransactionAdapter>, 'query' | 'preflight' | 'sign' | 'verifySignature' | 'broadcast'>
}) {
  const { signal, portable, transactions } = input, key = privateLoadoutRecoveryKey(input.scope, input.original)
  return input.local.exclusive(key, async () => {
    signal.throwIfAborted()
    check(await input.local.read(key) === null, 'PRIVATE_LOADOUT_PORTABLE_LOCAL_OPERATION_EXISTS')
    const bundle = await portable.read(key)
    check(bundle?.handoff, 'PRIVATE_LOADOUT_PORTABLE_HANDOFF_REQUIRED')
    const transaction = bundle.record.transaction
    check(transaction?.packet.phase === 'PREPARED' && transaction.packet.signature === null,
      'PRIVATE_LOADOUT_PORTABLE_HANDOFF_QUERY_ONLY')
    const { record: authorized } = await input.verifyHandoff(bundle.handoff)
    check(authorized.transaction && same(authorized.transaction, transaction)
      && same(authorized.context, bundle.record.context) && same(authorized.storage, bundle.record.storage)
      && authorized.cipherSha256 === bundle.record.cipherSha256 && same(authorized.capture, bundle.record.capture),
    'PRIVATE_LOADOUT_PORTABLE_HANDOFF_MISMATCH')
    const { plan, packet } = transaction
    check(await transactions.query(structuredClone(plan), structuredClone(packet)) === 'MISSING',
      'PRIVATE_LOADOUT_PORTABLE_HANDOFF_QUERY_ONLY')
    signal.throwIfAborted()
    await input.authorize(structuredClone(bundle))
    await transactions.preflight(plan, packet, true)
    check(await input.confirm(structuredClone(plan), structuredClone(packet)), 'PRIVATE_LOADOUT_HEAD_APPROVAL_CANCELLED')
    await transactions.preflight(plan, packet, true)
    check(await transactions.query(plan, packet) === 'MISSING', 'PRIVATE_LOADOUT_PORTABLE_HANDOFF_QUERY_ONLY')
    signal.throwIfAborted()
    const phase = (next: PrivateLoadoutTransactionPacket): PortablePrivateLoadout =>
      ({ ...bundle, record: { ...bundle.record, transaction: { plan, packet: next } } })
    const signing = phase({ ...packet, phase: 'SIGNING' })
    await portable.replace(key, bundle, signing)
    signal.throwIfAborted()
    let signature
    try { signature = await transactions.sign(plan, signing.record.transaction!.packet) }
    catch (error) {
      if (isPrivateLoadoutWalletRejection(error) && !signal.aborted)
        await portable.replace(key, signing, bundle)
      throw error
    }
    check(signature.bytes === packet.bytes, 'PRIVATE_LOADOUT_WALLET_CHANGED_BYTES')
    const signedPacket = validatePrivateLoadoutTransactionPacket(plan, { ...packet, phase: 'SIGNED', signature: signature.signature })
    await transactions.verifySignature(plan, signedPacket)
    const signed = phase(signedPacket)
    await portable.replace(key, signing, signed)
    signal.throwIfAborted()
    await transactions.broadcast(plan, signedPacket)
    const status = await transactions.query(plan, signedPacket)
    return { bundle: signed, status, digest: packet.digest }
  })
}
