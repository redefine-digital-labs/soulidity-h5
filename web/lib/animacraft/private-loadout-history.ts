import { validateBrowserPrivateLoadoutConfig, type BrowserPrivateLoadoutConfig, type readBrowserPrivateLoadoutHead } from './browser-private-loadout'
import { privateLoadoutCanonical, privateLoadoutCheck as check, privateLoadoutId, validatePrivateLoadoutScope } from './private-loadout-library'
import { hasPrivateLoadoutHeadReceipt, parsePrivateLoadoutRecovery, parsePrivateLoadoutRecoveryExport, recoverVerifiedPrivateLoadoutPayment, privateLoadoutRecoveryKey, privateLoadoutWalrusKey,
  validatePrivateLoadoutPaymentRecovery, type PrivateLoadoutRecovery, type PrivateLoadoutRecoveryStore, type PrivateLoadoutStorageReceipt } from './private-loadout-recovery'
import type { createPrivateLoadoutTransactionAdapter, PrivateLoadoutTransactionStatus } from './private-loadout-transaction'
import type { recoverPrivateLoadoutStorage } from './private-loadout-storage'
import { parseWalrusSingleRecord, readWalrusSingleRecord, type WalrusSingleRecord } from '../upload/walrus-single-operation'

export interface PrivateLoadoutHistoricalExpected {
  originalPackageId: string; soulId: string; stateId: string; owner: string
}
export type PrivateLoadoutHistoricalStorageStatus = Awaited<ReturnType<typeof recoverPrivateLoadoutStorage>>['status']
export type PrivateLoadoutHistoricalBundle = ReturnType<typeof parsePrivateLoadoutRecoveryExport>
export type PrivateLoadoutHistoryResult = Readonly<
  { kind: 'HEAD'; status: PrivateLoadoutTransactionStatus; digest: string }
  | { kind: 'HEAD_RECEIPT'; status: 'SUCCEEDED'; digest: null }
  | { kind: 'STORAGE'; status: PrivateLoadoutHistoricalStorageStatus; digest: string | null }
>

/** Import validation only: old owner epochs and archived records remain public
 * query evidence. This neither installs a recovery record nor decrypts a library. */
export function parsePrivateLoadoutHistoricalExport(encoded: string, expected: PrivateLoadoutHistoricalExpected): PrivateLoadoutHistoricalBundle {
  const identity = structuredClone(expected)
  check(identity && typeof identity === 'object' && !Array.isArray(identity)
    && Object.keys(identity).length === 4 && ['originalPackageId', 'soulId', 'stateId', 'owner'].every(key => Object.hasOwn(identity, key))
    && Object.values(identity).every(privateLoadoutId), 'PRIVATE_LOADOUT_HISTORY_IDENTITY_INVALID')
  check(typeof encoded === 'string' && encoded.length > 0 && encoded.length <= 30 * 1024 * 1024, 'PRIVATE_LOADOUT_IMPORT_TOO_LARGE')
  const wire = JSON.parse(encoded)
  const scope = validatePrivateLoadoutScope(wire?.record?.context?.scope)
  check(scope.soulId === identity.soulId && scope.stateId === identity.stateId && scope.owner === identity.owner,
    'PRIVATE_LOADOUT_HISTORY_SCOPE_MISMATCH')
  return parsePrivateLoadoutRecoveryExport(encoded, scope, identity.originalPackageId)
}

const readIdentity = (value: BrowserPrivateLoadoutConfig) => ({ ...value, target: { ...value.target, equipmentWritesEnabled: false } })

/** Only the same original P1 scope may cross the new named-call configuration
 * for query. Resume and signing keep the existing exact config checks. */
export function isOriginalP1LoadoutHistory(original: BrowserPrivateLoadoutConfig, current: BrowserPrivateLoadoutConfig) {
  return current.p1GatePackage !== undefined && original.protocolGateId === null
    && privateLoadoutCanonical(readIdentity(original).target) === privateLoadoutCanonical(readIdentity(current).target)
}

/** Exact historical query, deliberately without current-owner, Seal, signing,
 * upload or store capabilities. Status is supplied only by the existing proof
 * readers, never inferred from cached local completion/phase flags. */
export async function queryPrivateLoadoutHistory(input: {
  record: PrivateLoadoutRecovery
  /** undefined selects local recovery; null explicitly selects an unpaid export.
   * An inline payment journal is never installed in localStorage or IndexedDB. */
  walrus?: WalrusSingleRecord | null
  config: BrowserPrivateLoadoutConfig
  transactions: Pick<ReturnType<typeof createPrivateLoadoutTransactionAdapter>, 'query'>
  recoverStorage: (record: PrivateLoadoutRecovery, walrus?: WalrusSingleRecord | null) => Promise<{ status: PrivateLoadoutHistoricalStorageStatus }>
}): Promise<PrivateLoadoutHistoryResult> {
  const record = parsePrivateLoadoutRecovery(input.record), config = validateBrowserPrivateLoadoutConfig(input.config)
  const walrus = input.walrus === undefined ? undefined : input.walrus === null ? null : parseWalrusSingleRecord(input.walrus)
  if (walrus !== undefined) validatePrivateLoadoutPaymentRecovery(record, walrus)
  check(privateLoadoutCanonical(readIdentity(record.config)) === privateLoadoutCanonical(readIdentity(config))
    || isOriginalP1LoadoutHistory(record.config, config), 'PRIVATE_LOADOUT_HISTORY_CONFIGURATION_CHANGED')
  if (record.transaction) {
    check(typeof input.transactions?.query === 'function', 'PRIVATE_LOADOUT_HISTORY_QUERY_REQUIRED')
    const query = input.transactions.query.bind(input.transactions), { plan, packet } = record.transaction
    const digest = packet.digest
    const status = await query(structuredClone(plan), structuredClone(packet))
    check(['MISSING', 'PENDING', 'SUCCEEDED', 'FAILED'].includes(status), 'PRIVATE_LOADOUT_HISTORY_STATUS_INVALID')
    return Object.freeze({ kind: 'HEAD', status, digest })
  }
  check(typeof input.recoverStorage === 'function', 'PRIVATE_LOADOUT_HISTORY_STORAGE_QUERY_REQUIRED')
  const recover = input.recoverStorage, digest = record.storage?.certifyTxDigest ?? walrus?.certify?.digest ?? walrus?.register?.digest ?? null
  const result = await recover(structuredClone(record), walrus === undefined ? undefined : structuredClone(walrus))
  check(result && ['NONE', 'SOURCE_REQUIRED', 'UNKNOWN', 'FAILED', 'CERTIFIED'].includes(result.status), 'PRIVATE_LOADOUT_HISTORY_STATUS_INVALID')
  return Object.freeze({ kind: 'STORAGE', status: result.status, digest })
}


/** Resolve an installed original P1 request without entering the current
 * signer. Keep unresolved work under its existing key. Move final work to the
 * existing archive only after both exact public receipts have been checked. */
export async function queryAndArchiveOriginalP1Loadout(input: Pick<Parameters<typeof queryPrivateLoadoutHistory>[0],
  'config' | 'transactions' | 'recoverStorage'> & {
  scope: PrivateLoadoutRecovery['context']['scope']; requestId: string; store: PrivateLoadoutRecoveryStore; signal: AbortSignal
  readHead?: (record: PrivateLoadoutRecovery) => ReturnType<typeof readBrowserPrivateLoadoutHead>
  verifyHistoricalStorage: (record: PrivateLoadoutRecovery, walrus: WalrusSingleRecord) => Promise<{
    status: PrivateLoadoutHistoricalStorageStatus; receipt?: PrivateLoadoutStorageReceipt
  }>
}) {
  const scope = validatePrivateLoadoutScope(input.scope), config = validateBrowserPrivateLoadoutConfig(input.config)
  const { requestId, store, signal, transactions, recoverStorage, verifyHistoricalStorage } = input
  const key = privateLoadoutRecoveryKey(scope, config.target.soulidityOriginalPackageId)
  return store.exclusive(key, async () => {
    signal.throwIfAborted()
    const stored = await store.read(key)
    check(stored, 'PRIVATE_LOADOUT_HISTORY_RECORD_MISSING')
    let record = parsePrivateLoadoutRecovery(stored)
    check(record.context.requestId === requestId, 'PRIVATE_LOADOUT_HISTORY_REQUEST_CHANGED')
    check(privateLoadoutCanonical(record.context.scope) === privateLoadoutCanonical(scope)
      && isOriginalP1LoadoutHistory(record.config, config), 'PRIVATE_LOADOUT_HISTORY_CONFIGURATION_CHANGED')
    const walrus = readWalrusSingleRecord(privateLoadoutWalrusKey(record))
    validatePrivateLoadoutPaymentRecovery(record, walrus)
    let result: PrivateLoadoutHistoryResult | undefined
    if (!record.transaction && record.paymentStarted && walrus?.certify && input.readHead) {
      const snapshot = await input.readHead(structuredClone(record))
      if (snapshot.head?.receipts.some(row => row.requestId === requestId)) {
        signal.throwIfAborted()
        const proof = await verifyHistoricalStorage(structuredClone(record), structuredClone(walrus))
        signal.throwIfAborted()
        if (proof.status !== 'CERTIFIED') return {
          result: { kind: 'STORAGE' as const, status: proof.status, digest: walrus.certify.digest }, archived: null,
        }
        if (!record.storage) {
          check(proof.receipt, 'PRIVATE_LOADOUT_HISTORY_PAYMENT_REQUIRED')
          check(hasPrivateLoadoutHeadReceipt(snapshot, { ...record, storage: proof.receipt }), 'PRIVATE_LOADOUT_HISTORY_RECEIPT_MISSING')
          const paid = parsePrivateLoadoutRecovery({ ...await recoverVerifiedPrivateLoadoutPayment(record, walrus, proof.receipt, signal),
            sequence: record.sequence + 1 })
          signal.throwIfAborted()
          await store.replace(key, record, paid)
          record = paid
        } else check(hasPrivateLoadoutHeadReceipt(snapshot, record), 'PRIVATE_LOADOUT_HISTORY_RECEIPT_MISSING')
        result = { kind: 'HEAD_RECEIPT', status: 'SUCCEEDED', digest: null }
      }
    }
    if (!result) {
      result = await queryPrivateLoadoutHistory({ record, config, walrus, transactions, recoverStorage })
      if (result.kind !== 'HEAD' || (result.status !== 'SUCCEEDED' && result.status !== 'FAILED')) {
        return { result, archived: null }
      }
      check(walrus, 'PRIVATE_LOADOUT_HISTORY_PAYMENT_REQUIRED')
      signal.throwIfAborted()
      const proof = await verifyHistoricalStorage(structuredClone(record), structuredClone(walrus))
      if (proof.status !== 'CERTIFIED') return { result, archived: null }
    }
    signal.throwIfAborted()
    await store.archive(key, record)
    return { result, archived: { ...record, sequence: record.sequence + 1, status: 'ARCHIVED' as const } }
  })
}
