'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { useCommittedSession, useSessionState } from './use-committed-session'
import { useCurrentAccount, useCurrentWallet, useSignPersonalMessage, useSignTransaction, useSuiClient } from '@mysten/dapp-kit'
import type { SealCompatibleClient } from '@mysten/seal'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { Transaction } from '@mysten/sui/transactions'
import { fromBase64, toHex } from '@mysten/sui/utils'
import { verifyPersonalMessageSignature, verifyTransactionSignature } from '@mysten/sui/verify'
import { profileReadStep } from '@soulidity/sdk'
import { NAMED_LOADOUT_LIMIT, captureNamedLoadout, type NamedLoadout, type NamedLoadoutSummary } from '@/lib/animacraft/named-loadout'
import { privateLoadoutCanonical, privateLoadoutCheck as check, privateLoadoutSummary, type PrivateLoadoutCapture, type PrivateLoadoutScope } from '@/lib/animacraft/private-loadout-library'
import { getBrowserPrivateLoadoutConfig, readBrowserPrivateLoadoutHead, unlockBrowserPrivateLoadout,
  encryptBrowserPrivateLoadout, decryptBrowserPrivateLoadoutCiphertext } from '@/lib/animacraft/browser-private-loadout'
import { getBrowserPrivateLoadoutUploadConfig, uploadPrivateLoadoutCiphertext, recoverPrivateLoadoutStorage, queryPrivateLoadoutStorageRecord,
  queryHistoricalPrivateLoadoutStorage, verifyLiveHistoricalPrivateLoadoutStorage, type DurableWalrusBlobResult } from '@/lib/animacraft/private-loadout-storage'
import { browserPrivateLoadoutRecoveryStore, encodePrivateLoadoutRecovery, exportPrivateLoadoutRecovery, hasPrivateLoadoutHeadReceipt, importPrivateLoadoutRecovery,
  parsePrivateLoadoutRecoveryExport, privateLoadoutRecoveryKey, privateLoadoutStorageScope, type PrivateLoadoutRecovery } from '@/lib/animacraft/private-loadout-recovery'
import { isOriginalP1LoadoutHistory, parsePrivateLoadoutHistoricalExport, queryAndArchiveOriginalP1Loadout, queryPrivateLoadoutHistory } from '@/lib/animacraft/private-loadout-history'
import { createPrivateLoadoutController, type PrivateLoadoutControllerResult, type OriginalPaidHeadRecovery } from '@/lib/animacraft/private-loadout-controller'
import { createPrivateLoadoutHandoff, readPrivateLoadoutHandoff } from '@/lib/animacraft/private-loadout-handoff-envelope'
import { browserPortablePrivateLoadoutStore, queryPortablePrivateLoadout, restorePortablePrivateLoadout, submitPortablePrivateLoadoutHandoff,
  type PortablePrivateLoadout } from '@/lib/animacraft/private-loadout-portable'
import { createPrivateLoadoutTransactionAdapter } from '@/lib/animacraft/private-loadout-transaction'
import { readBrowserNativeEquipment } from '@/lib/animacraft/browser-native-equipment'
import type { ScopedPrivateLoadouts } from '@/lib/soulidity/browser-wardrobe-release'
import type { EquipmentSnapshot } from '@/lib/animacraft/equipment-operation'

type Controller = ReturnType<typeof createPrivateLoadoutController>
type Index = { revision: string; loadouts: NamedLoadoutSummary[] }
type Approval = { title: string; lines: string[] }
type View = { session: object; index: Index | null; selected: NamedLoadout | null; loading: boolean; busy: boolean;
  error: string | null; notice: string | null; record: PrivateLoadoutRecovery | null; backup: PrivateLoadoutRecovery | null;
  approval: Approval | null; endEpoch: number | null; portable: PortablePrivateLoadout | null; portableBackup: PortablePrivateLoadout | null; historicalScopes: PrivateLoadoutScope[]; historicalResult: string | null; historyBusy: boolean }
const empty = { index: null, selected: null, loading: false, busy: false, error: null, notice: null, record: null,
  backup: null, approval: null, endEpoch: null, portable: null, portableBackup: null, historicalScopes: [], historicalResult: null, historyBusy: false }
const units = (value: bigint) => { const digits = value.toString().padStart(10, '0'); return `${digits.slice(0, -9)}.${digits.slice(-9)}`.replace(/\.?0+$/, '') }

const receipt = (record: PrivateLoadoutRecovery, result: Omit<DurableWalrusBlobResult, 'certifyTxResult'>) => ({
  reference: { blobObjectId: result.blobObjectId, blobId: result.blobId, sha256: record.cipherSha256, byteLength: String(record.ciphertext.length) },
  storageTxDigest: result.storageTxDigest, certifyTxDigest: result.certifyTxDigest, recoveryKey: result.recoveryKey, quoteId: result.quoteId,
})

/** Only the owner's connected wallet unlocks the private library. Mount/refresh
 * never signs. Encrypted pending work is durable; plaintext lives in this session
 * only. Equipment Apply continues to use its separate existing transaction WAL. */
export function useNativeLoadouts(params: { snapshot: EquipmentSnapshot; blocked?: boolean; authority?: ScopedPrivateLoadouts }) {
  const account = useCurrentAccount(), client = useSuiClient(), { currentWallet: wallet } = useCurrentWallet()
  const { mutateAsync: signTransaction } = useSignTransaction(), { mutateAsync: signPersonalMessage } = useSignPersonalMessage()
  const snapshot = params.snapshot, address = account?.address ?? null
  const scope = { soulId: snapshot.soulId, stateId: snapshot.stateId, owner: snapshot.owner, ownershipEpoch: snapshot.ownershipEpoch }
  let config: ReturnType<typeof getBrowserPrivateLoadoutConfig> | null = null
  let uploadConfig: ReturnType<typeof getBrowserPrivateLoadoutUploadConfig> | null = null, configError = '', uploadError = ''
  try { config = params.authority?.config ?? getBrowserPrivateLoadoutConfig() }
  catch (error) { configError = error instanceof Error ? error.message : 'Private loadout configuration unavailable.' }
  try { uploadConfig = params.authority ? params.authority.upload : getBrowserPrivateLoadoutUploadConfig() }
  catch (error) { uploadError = error instanceof Error ? error.message : 'Private loadout upload configuration unavailable.' }
  const originalPaidThrough = params.authority?.originalPaidThroughCheckpoint
  const portableHandoffSigning = params.authority?.portableHandoffSigningEnabled === true
  const key = JSON.stringify([scope, address, config, uploadConfig, configError, uploadError, originalPaidThrough, portableHandoffSigning])
  const session = useCommittedSession(key, null, client, wallet)
  const current = useRef({ address, blocked: params.blocked, writes: snapshot.release.writesEnabled })
  useLayoutEffect(() => { current.current = { address, blocked: params.blocked, writes: snapshot.release.writesEnabled } }, [address, params.blocked, snapshot.release.writesEnabled])
  const active = useRef<{ session: object; abort: AbortController; controller: Controller; store: ReturnType<typeof browserPrivateLoadoutRecoveryStore>;
    continueOriginal(scope: PrivateLoadoutScope, handoff?: boolean): Promise<string | null>
    assertNoPortableRecovery: () => Promise<void>
    restorePortable: (encoded: string) => Promise<void>
    queryPortable: () => Promise<void>
    submitHandoff: () => Promise<void>
    readPortable: () => Promise<PortablePrivateLoadout | null>
    exportOriginal: () => Promise<string>
    findPortableBackup: (record: PrivateLoadoutRecovery) => Promise<PortablePrivateLoadout | null>
    running: boolean; approve: ((value: boolean) => void) | null } | null>(null)
  const historyAttempt = useRef<AbortController | null>(null)
  const canManage = Boolean(account && wallet && address === scope.owner)
  const grpc = (client as unknown as { grpc?: SuiGrpcClient }).grpc
  const initialError = canManage ? !config ? configError : !grpc ? 'Reconnect a wallet with the verified chain reader.' : null : null
  const [visible, setView] = useSessionState<View>(session, { session, ...empty, error: initialError })
  const matches = () => session.matches() && active.current?.session === session && !active.current.abort.signal.aborted
  const patch = (value: Partial<View>) => { if (matches()) setView(old => ({ ...(old.session === session ? old : { session, ...empty }), ...value })) }
  const patchHistory = (value: Partial<View>) => { if (session.matches())
    setView(old => ({ ...(old.session === session ? old : { session, ...empty }), ...value })) }

  useEffect(() => {
    const lease = session.capture()
    if (!canManage || !config || !account || !grpc || !lease?.matches()) return
    const abort = new AbortController(), signal = abort.signal, local = browserPrivateLoadoutRecoveryStore()
    const portable = browserPortablePrivateLoadoutStore()
    const scopeKey = privateLoadoutRecoveryKey(scope, config.target.soulidityOriginalPackageId)
    const findPortableBackup = (record: PrivateLoadoutRecovery) => config.p1GatePackage
      ? portable.archived(scopeKey, record.context.requestId) : Promise.resolve(null)
    const store = { ...local, archived: async (key: string, request: string) =>
      await local.archived(key, request) ?? (config.p1GatePackage ? (await portable.archived(key, request))?.record ?? null : null) }
    const readPortable = () => config.p1GatePackage ? portable.read(scopeKey) : Promise.resolve(null)
    const assertNoPortableRecovery = async () => {
      check(!await readPortable(), 'Resolve the portable paid request before starting another library write.')
    }
    lease.requests.add(abort)
    const matches = () => lease.matches() && active.current?.abort === abort && !signal.aborted
    const patch = (value: Partial<View>) => { if (matches()) setView(old => ({ ...old, ...value })) }
    const frozenConfig = config, frozenUpload = uploadConfig
    const live = () => { signal.throwIfAborted(); check(matches(), 'Private loadout wallet or release changed.') }
    const getAddress = () => matches() ? current.current.address : null
    const approve = (value: Approval) => new Promise<boolean>((resolve, reject) => {
      try { live(); check(active.current && !active.current.approve, 'Another approval is open.') }
      catch (error) { reject(error); return }
      const done = (accepted: boolean) => { signal.removeEventListener('abort', cancelled); if (active.current?.session === session) active.current.approve = null
        patch({ approval: null }); resolve(accepted) }
      const cancelled = () => done(false)
      active.current!.approve = done; signal.addEventListener('abort', cancelled, { once: true }); patch({ approval: value })
    })
    const execution = { client: grpc, getAddress, sign: async (transaction: Transaction) => {
      live(); check(frozenUpload && frozenConfig.target.equipmentWritesEnabled === true && current.current.writes && !current.current.blocked, 'Loadout writes are currently disabled.')
      return signTransaction({ transaction, account, chain: 'sui:mainnet' })
    } }
    const readParams = { scope, config: frozenConfig, signal }, dependencies = { client: () => grpc }
    const walletParams = { ...readParams, client: grpc, sealClient: client as unknown as SealCompatibleClient, getAddress,
      signPersonalMessage: async (message: Uint8Array) => { live(); return (await signPersonalMessage({ message, account })).signature } }
    async function captureEquipment(): Promise<{ content: ReturnType<typeof captureNamedLoadout>; capture: PrivateLoadoutCapture }> {
      live()
      const currentEquipment = await readBrowserNativeEquipment({ soulId: scope.soulId, stateId: scope.stateId,
        query: new URLSearchParams({ source: '1' }), signal }, { ...dependencies, target: () => frozenConfig.target })
      live(); check(currentEquipment.owner === scope.owner && currentEquipment.ownershipEpoch === scope.ownershipEpoch, 'Soul owner changed. Refresh the wardrobe.')
      const content = captureNamedLoadout(currentEquipment), equipment = currentEquipment.equipment!.loadout
      return { content, capture: { equipmentId: equipment.id, revision: equipment.revision, commitment: toHex(new Uint8Array(equipment.commitment)) } }
    }
    function makeController(planConfig: NonNullable<typeof config>, planUpload: typeof uploadConfig, originalPaidHead?: OriginalPaidHeadRecovery) {
      const transactions = createPrivateLoadoutTransactionAdapter({ ...execution, preflight: (plan, signing) => controller.preflight(plan, signing) })
      const controller: Controller = createPrivateLoadoutController({ scope, config: planConfig, uploadConfig: planUpload,
        store, signal, getAddress, originalPaidHead, assertNoPortableRecovery,
        writesEnabled: () => Boolean(frozenUpload) && matches() && current.current.writes && !current.current.blocked, transactions,
        readers: {
          head: () => readBrowserPrivateLoadoutHead(readParams, dependencies),
          unlock: () => unlockBrowserPrivateLoadout(walletParams, dependencies),
          capture: captureEquipment,
          verifyCapture: async expected => { check(privateLoadoutCanonical((await captureEquipment()).capture) === privateLoadoutCanonical(expected),
            'Equipment changed after this loadout was captured. Rebase only after checking the current equipment.') },
          encrypt: async (library, verifyCapture) => (await encryptBrowserPrivateLoadout({ ...walletParams, library, verifyCapture }, dependencies)).ciphertext,
          decryptRecovery: async record => (await decryptBrowserPrivateLoadoutCiphertext({ ...walletParams, bytes: record.ciphertext, context: record.context }, dependencies)).library,
        },
        payments: {
          upload: async (record, verify) => {
            check(!originalPaidHead && frozenUpload, 'Loadout upload configuration unavailable; no payment was started.')
            return receipt(record, await uploadPrivateLoadoutCiphertext({ bytes: record.ciphertext, owner: scope.owner,
            operationScope: privateLoadoutStorageScope(record), config: frozenUpload, execution, verify,
            confirmQuote: quote => approve({ title: 'Approve encrypted library storage', lines: [
              `Storage and write: ${units(quote.walStorageCost + quote.walWriteCost)} WAL. Relay tip: ${units(quote.relayTipMist)} SUI.`,
              `Total gas budget across both storage transactions: ${units(quote.gasBudgetMist)} SUI; unused gas is not charged.`,
              `${frozenUpload.storageEpochs} storage epochs. Two storage wallet transactions, then a separate library-head transaction.`,
              'Names and saved references stay encrypted. Previously certified storage is retained if the head conflicts.',
            ] }) }))
          },
          recover: async record => {
            const result = await recoverPrivateLoadoutStorage({ owner: scope.owner, operationScope: privateLoadoutStorageScope(record), config: record.uploadConfig, execution })
            return result.status === 'CERTIFIED' ? { status: 'CERTIFIED', receipt: receipt(record, result.result) } : { status: result.status }
          },
        },
        confirmHead: (plan, packet) => approve({ title: originalPaidHead ? 'Continue original paid loadout' : 'Approve private library update', lines: [
          ...(originalPaidHead ? ['Original package and request. This step only charges transaction gas.'] : []),
          `Library revision ${plan.expectedRevision} → ${BigInt(plan.expectedRevision) + 1n}.`,
          `Head transaction gas budget: ${units(BigInt(Transaction.from(packet.bytes).getData().gasData.budget!))} SUI.`,
          'This updates the encrypted library pointer, not Soul equipment. A conflicting newer library will not be overwritten.',
        ] }),
        onRecord: originalPaidHead ? undefined : record => patch({ record }),
      })
      return controller
    }
    const controller = makeController(frozenConfig, frozenUpload)
    const verifyHandoffAuthorization = async (message: Uint8Array, signature: string, owner: string) => {
      await profileReadStep(signal, () => verifyPersonalMessageSignature(message, signature, { address: owner, client: grpc }))
      live()
    }
    async function continueOriginal(selected: PrivateLoadoutScope, handoff = false) {
      live()
      check(originalPaidThrough && frozenUpload && frozenConfig.target.equipmentWritesEnabled
        && current.current.writes && !current.current.blocked, 'Original paid loadout continuation is disabled.')
      check(privateLoadoutCanonical(selected) === privateLoadoutCanonical(scope), 'The original request belongs to another owner epoch.')
      const record = await store.read(privateLoadoutRecoveryKey(scope, frozenConfig.target.soulidityOriginalPackageId))
      live()
      check(record && isOriginalP1LoadoutHistory(record.config, frozenConfig), 'No original request is active in this browser.')
      let historicalProof: Extract<Awaited<ReturnType<typeof queryHistoricalPrivateLoadoutStorage>>, { status: 'CERTIFIED' }> | null = null
      const recovery = makeController(record.config, record.uploadConfig, { requestId: record.context.requestId,
        verifyPayment: async (row, walrus) => {
          const proof = await queryHistoricalPrivateLoadoutStorage({ record: walrus, ciphertext: row.ciphertext, owner: scope.owner,
            operationScope: privateLoadoutStorageScope(row), config: row.uploadConfig, execution, signal })
          check(proof.status === 'CERTIFIED' && proof.checkpoints.certify <= BigInt(originalPaidThrough),
            'Original storage was not certified before the release cutoff.')
          historicalProof = proof
          return receipt(row, proof.result)
        },
        verifyLivePayment: async row => {
          check(historicalProof && privateLoadoutCanonical(row.storage) === privateLoadoutCanonical(receipt(row, historicalProof.result)),
            'The recovered storage receipt changed.')
          await verifyLiveHistoricalPrivateLoadoutStorage({ proof: historicalProof, owner: scope.owner,
            operationScope: privateLoadoutStorageScope(row), config: row.uploadConfig, execution, signal })
        },
      })
      try {
        if (handoff) {
          const result = await recovery.prepareHandoff((plan, packet) => approve({ title: 'Prepare original loadout handoff', lines: [
            'This browser will switch the original save to query-only.',
            `Exact save digest: ${packet.digest}. Authorization will expire with the prepared transaction.`,
            `Original library revision ${plan.expectedRevision} → ${BigInt(plan.expectedRevision) + 1n}.`,
          ] }))
          check(result.status === 'HANDOFF_READY', 'The original save is not available for handoff. Query its original receipt.')
          const encoded = await createPrivateLoadoutHandoff({ recovery: exportPrivateLoadoutRecovery(result.record), scope,
            originalPackageId: result.record.context.originalPackageId, verify: verifyHandoffAuthorization,
            sign: async message => {
              live()
              check(current.current.writes && !current.current.blocked, 'Original paid loadout continuation is disabled.')
              await readBrowserPrivateLoadoutHead(readParams, dependencies)
              live()
              return walletParams.signPersonalMessage(message)
            },
          })
          live()
          check(current.current.writes && !current.current.blocked, 'Original paid loadout continuation is disabled.')
          patch({ notice: 'Source handoff authorized. The original save stays in query-only recovery on this browser.' })
          return encoded
        }
        const result = await recovery.resume()
        if (result.status === 'SAVED') {
          await recovery.archive()
          live()
          setView(old => old.session === session ? { ...old, index: null, selected: null, record: null, backup: result.record,
            notice: 'Original paid loadout saved and verified. Unlock to view the current library.',
            historicalScopes: old.historicalScopes.filter(row => row.ownershipEpoch !== scope.ownershipEpoch) } : old)
        } else {
          patch({ notice: result.status === 'FAILED'
            ? 'The original save transaction failed. Query its original receipt in recovery.'
            : 'The original request is unresolved. Query the saved transaction before retrying.' })
        }
        return null
      } finally { recovery.lock() }
    }
    const neverSign = async (): Promise<never> => { throw new Error('Portable recovery is query-only.') }
    const queryExecution = { client: grpc, getAddress: () => null, sign: neverSign }
    const provePayment = async ({ record, walrus }: PortablePrivateLoadout) => {
      const proof = await queryHistoricalPrivateLoadoutStorage({ record: walrus, ciphertext: record.ciphertext, owner: scope.owner,
        operationScope: privateLoadoutStorageScope(record), config: record.uploadConfig, execution: queryExecution, signal })
      live()
      check(proof.status === 'CERTIFIED', 'The original storage payment could not be verified.')
      return { receipt: receipt(record, proof.result), walrus: proof.record }
    }
    const readOriginalHead = (row: PrivateLoadoutRecovery) => readBrowserPrivateLoadoutHead({ scope, config: row.config, signal }, dependencies)
    async function restorePortable(encoded: string) {
      live()
      check(frozenConfig.p1GatePackage, 'Original paid portable recovery is unavailable.')
      check(typeof encoded === 'string' && encoded.length <= 30 * 1024 * 1024, 'Encrypted recovery file is too large.')
      const isHandoff = JSON.parse(encoded)?.schema === 'soulidity.private-loadout-source-handoff.v1'
      const handoff = isHandoff ? await readPrivateLoadoutHandoff({ encoded, scope,
        originalPackageId: frozenConfig.target.soulidityOriginalPackageId, verify: verifyHandoffAuthorization }) : null
      live()
      const restored = await restorePortablePrivateLoadout({ encoded: handoff?.recovery ?? encoded, scope, config: frozenConfig, local, portable, provePayment, signal,
        ...(handoff ? { handoff: encoded } : {}),
        readHead: readOriginalHead,
        verifySignature: async (bytes, signature, owner) => {
          await profileReadStep(signal, () => verifyTransactionSignature(fromBase64(bytes), signature, { address: owner, client: grpc }))
        },
      })
      live()
      patch({ portable: restored, notice: handoff
        ? 'Source authorization verified. Check the exact original save on this browser.'
        : 'Original paid backup restored. Check the original save before continuing.' })
    }
    async function queryPortable() {
      live()
      check(frozenConfig.p1GatePackage, 'Original paid portable recovery is unavailable.')
      const result = await queryPortablePrivateLoadout({ scope, original: frozenConfig.target.soulidityOriginalPackageId, local, portable,
        provePayment, signal, transactions: createPrivateLoadoutTransactionAdapter({ ...queryExecution, preflight: neverSign }),
        readHead: readOriginalHead })
      live()
      if (result.archived) patch({ portable: null, backup: null, portableBackup: result.bundle,
        notice: result.headReceipt && result.digest
          ? 'The exact loadout is already saved. The original packet status is ' + result.status + ' · ' + result.digest + '.'
          : 'The original save is verified. Unlock the saved backup from this browser.' })
      else patch({ portable: result.bundle, notice: result.digest
        ? 'Original save status: ' + result.status + ' · ' + result.digest + '. The paid backup remains in recovery.'
        : 'No matching saved loadout is visible. The source device may still have a pending transaction.' })
    }
    async function submitHandoff() {
      const enabled = () => {
        live()
        check(portableHandoffSigning && originalPaidThrough && frozenConfig.p1GatePackage && frozenUpload
          && frozenConfig.target.equipmentWritesEnabled && current.current.writes && !current.current.blocked,
        'Portable handoff signing is disabled.')
        return BigInt(originalPaidThrough)
      }
      const cutoff = enabled()
      let authorization: { bundle: PortablePrivateLoadout;
        proof: Extract<Awaited<ReturnType<typeof queryHistoricalPrivateLoadoutStorage>>, { status: 'CERTIFIED' }> } | null = null
      const transactions = createPrivateLoadoutTransactionAdapter({ ...execution, preflight: async plan => {
        enabled()
        check(authorization && privateLoadoutCanonical(plan) === privateLoadoutCanonical(authorization.bundle.record.transaction?.plan),
          'The original handoff packet changed.')
        const { bundle, proof } = authorization
        const snapshot = await readBrowserPrivateLoadoutHead(readParams, dependencies)
        check(snapshot.revision === plan.expectedRevision && !hasPrivateLoadoutHeadReceipt(snapshot, bundle.record),
          'The library already changed. Query the original handoff.')
        if (plan.capture) check(privateLoadoutCanonical((await captureEquipment()).capture) === privateLoadoutCanonical(plan.capture),
          'Equipment changed after this loadout was captured.')
        await verifyLiveHistoricalPrivateLoadoutStorage({ proof, owner: scope.owner,
          operationScope: privateLoadoutStorageScope(bundle.record), config: bundle.record.uploadConfig, execution: queryExecution, signal })
        enabled()
      } })
      const result = await submitPortablePrivateLoadoutHandoff({
        scope, original: frozenConfig.target.soulidityOriginalPackageId, signal, local, portable, transactions,
        verifyHandoff: encoded => readPrivateLoadoutHandoff({ encoded, scope,
          originalPackageId: frozenConfig.target.soulidityOriginalPackageId, verify: verifyHandoffAuthorization }),
        authorize: async bundle => {
          const row = bundle.record
          const proof = await queryHistoricalPrivateLoadoutStorage({ record: bundle.walrus, ciphertext: row.ciphertext, owner: scope.owner,
            operationScope: privateLoadoutStorageScope(row), config: row.uploadConfig, execution: queryExecution, signal })
          enabled()
          check(proof.status === 'CERTIFIED' && proof.checkpoints.certify <= cutoff
            && privateLoadoutCanonical(row.storage) === privateLoadoutCanonical(receipt(row, proof.result)),
          'The exact original payment is outside the authorized recovery cutoff.')
          authorization = { bundle, proof }
        },
        confirm: (_plan, packet) => approve({ title: 'Submit exact original loadout handoff', lines: [
          `Original save digest: ${packet.digest}.`,
          `Transaction gas budget: ${units(BigInt(Transaction.from(packet.bytes).getData().gasData.budget!))} SUI.`,
          'The original storage payment will be reused.',
        ] }),
      })
      live()
      patch({ portable: result.bundle, notice: 'Original save status: ' + result.status + ' · ' + result.digest
        + '. Check the original receipt to finish recovery.' })
    }
    async function exportOriginal() {
      live()
      return store.exclusive(scopeKey, async () => {
        live()
        const record = await store.read(scopeKey)
        check(record && isOriginalP1LoadoutHistory(record.config, frozenConfig), 'No original request is active in this browser.')
        live()
        return exportPrivateLoadoutRecovery(record)
      })
    }
    const owned = { session, abort, controller, store, continueOriginal, assertNoPortableRecovery,
      restorePortable, queryPortable, submitHandoff, readPortable, exportOriginal, findPortableBackup, running: false, approve: null as ((value: boolean) => void) | null }
    active.current = owned
    if (frozenConfig.p1GatePackage) void readPortable().then(bundle => {
      if (!owned.running) patch({ portable: bundle })
    }).catch(error => patch({ error: error instanceof Error ? error.message : 'Portable recovery unavailable.' }))
    void controller.inspect().then(record => { if (!owned.running) patch({ record }) }).catch(error => patch({ error: error instanceof Error ? error.message : 'Encrypted recovery unavailable.' }))
    return () => { abort.abort(); lease.requests.delete(abort); controller.lock(); owned.approve?.(false); if (active.current === owned) active.current = null }
  // Public configuration, owner epoch, wallet and client are captured together.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session])

  useEffect(() => {
    let cancelled = false
    if (address && wallet && config) {
      const store = browserPrivateLoadoutRecoveryStore(), original = config.target.soulidityOriginalPackageId
      void store.listActiveScopes(original, scope.soulId, scope.stateId, address)
        .then(async scopes => {
          const historical = scopes.filter(row => row.owner !== scope.owner || row.ownershipEpoch !== scope.ownershipEpoch)
          if (config.p1GatePackage && historical.length !== scopes.length && !cancelled) {
            const prior = await store.read(privateLoadoutRecoveryKey(scope, original))
            if (prior && isOriginalP1LoadoutHistory(prior.config, config)) historical.push(scope)
          }
          if (!cancelled) patchHistory({ historicalScopes: historical })
        })
        .catch(error => { if (!cancelled) patchHistory({ historicalResult: error instanceof Error ? error.message : 'Previous ownership requests unavailable.' }) })
    }
    return () => { cancelled = true; historyAttempt.current?.abort(); historyAttempt.current = null }
  // Original transactions remain query-only across ownership or the P1 ABI upgrade.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session])

  async function run(work: (controller: Controller) => Promise<void>, loading = false) {
    const owned = active.current
    if (!canManage || !owned || owned.session !== session || owned.running || historyAttempt.current) return
    owned.running = true; patch({ busy: !loading, loading, error: null, notice: null })
    try { await work(owned.controller) }
    catch (error) { patch({ error: error instanceof Error ? error.message : 'The result is unknown. Query the saved request before trying again.' }) }
    finally { if (matches()) {
      try { patch({ record: await owned.controller.inspect() }) } catch (error) { patch({ error: error instanceof Error ? error.message : 'Recovery storage unavailable.' }) }
      patch({ busy: false, loading: false })
    }; owned.running = false }
  }
  async function acceptResult(controller: Controller, result: PrivateLoadoutControllerResult) {
    if (result.status === 'SAVED') {
      patch({ index: null, selected: null, backup: result.record, notice: 'Private library saved and verified. Unlock to view the new revision.' })
      await controller.archive(); patch({ record: null })
    } else patch({ record: result.record, notice: result.status === 'FAILED' ? 'The recorded transaction failed. Review recovery before starting a new request.'
      : result.pendingTransaction ? 'The original transaction is unresolved. Query it to check the result.'
        : 'The request is not finalized. Query or resume the same saved request.' })
  }
  const unlock = () => run(async controller => {
    const result = await controller.unlock()
    patch({ index: { revision: result.library.revision, loadouts: result.library.entries.map(privateLoadoutSummary) }, selected: null, endEpoch: result.endEpoch })
  }, true)
  const unlockArchived = () => run(async controller => {
    const result = await controller.unlockArchived()
    const portableBackup = await active.current!.findPortableBackup(result.record)
    patch({ portableBackup, index: { revision: result.library.revision, loadouts: result.library.entries.map(privateLoadoutSummary) }, selected: null,
      backup: result.record, endEpoch: result.endEpoch, notice: 'Current encrypted backup unlocked. Renew to store a fresh copy.' })
  }, true)
  const refresh = () => run(async controller => {
    controller.lock(); patch({ index: null, selected: null, endEpoch: null })
    patch({ portable: await active.current!.readPortable() })
    await readBrowserPrivateLoadoutHead({ scope, config: config!, signal: active.current!.abort.signal },
      { client: () => (client as unknown as { grpc: SuiGrpcClient }).grpc })
    patch({ notice: 'Current library head checked. Unlock to view private names and references.' })
  }, true)
  const mutate = (action: 'save' | 'rename' | 'delete' | 'renew', name?: string, loadoutId?: string) => run(async controller => {
    check(!current.current.blocked, 'Wait for the current equipment operation.')
    await acceptResult(controller, await controller.start(action, name, loadoutId))
  })
  const pending = visible.record !== null
  const originalPending = visible.historicalScopes.some(row => row.owner === scope.owner && row.ownershipEpoch === scope.ownershipEpoch)
  const canContinueOriginal = Boolean(canManage && originalPending && originalPaidThrough && uploadConfig
    && config?.target.equipmentWritesEnabled && snapshot.release.writesEnabled && !params.blocked)
  const writesEnabled = Boolean(uploadConfig && config?.target.equipmentWritesEnabled && snapshot.release.writesEnabled
    && !params.blocked && !originalPending && !visible.portable)
  async function queryHistory(input: string | PrivateLoadoutScope) {
    const lease = session.capture()
    if (!lease?.matches() || !account || !wallet || !address || !config || active.current?.running || historyAttempt.current) return
    const controller = new AbortController(); historyAttempt.current = controller
    lease.requests.add(controller)
    const valid = () => lease.matches() && historyAttempt.current === controller && !controller.signal.aborted
    patchHistory({ historyBusy: true, historicalResult: null })
    try {
      const grpc = (client as unknown as { grpc?: SuiGrpcClient }).grpc
      check(grpc, 'Reconnect a wallet with the verified chain reader.')
      const expected = { originalPackageId: config.target.soulidityOriginalPackageId, soulId: scope.soulId, stateId: scope.stateId, owner: address }
      const imported = typeof input === 'string' ? parsePrivateLoadoutHistoricalExport(input, expected) : null
      const record = imported ? imported.record
        : await browserPrivateLoadoutRecoveryStore().read(privateLoadoutRecoveryKey(input as PrivateLoadoutScope, expected.originalPackageId))
      check(record && record.context.scope.soulId === scope.soulId && record.context.scope.stateId === scope.stateId
        && record.context.scope.owner === address, 'The historical request belongs to another Soul or wallet.')
      check(valid(), 'Historical query session changed.')
      const neverSign = async (): Promise<never> => { throw new Error('Historical recovery is query-only.') }
      const execution = { client: grpc, getAddress: () => null, sign: neverSign }
      const transactions = createPrivateLoadoutTransactionAdapter({ ...execution, preflight: neverSign })
      const recoverStorage = async (row: PrivateLoadoutRecovery, walrus?: Parameters<typeof queryPrivateLoadoutStorageRecord>[0]['record'] | null) => {
        if (walrus === null) return { status: 'NONE' as const }
        const storageParams = { owner: row.context.scope.owner, operationScope: privateLoadoutStorageScope(row), config: row.uploadConfig, execution }
        const recovered = walrus === undefined ? await recoverPrivateLoadoutStorage(storageParams)
          : await queryPrivateLoadoutStorageRecord({ ...storageParams, record: walrus })
        return { status: recovered.status }
      }
      const localCurrentOriginal = !imported && record.context.scope.ownershipEpoch === scope.ownershipEpoch
        && isOriginalP1LoadoutHistory(record.config, config)
      const outcome = localCurrentOriginal ? await queryAndArchiveOriginalP1Loadout({ config, scope,
        requestId: record.context.requestId, store: browserPrivateLoadoutRecoveryStore(), signal: controller.signal, transactions, recoverStorage,
        readHead: row => readBrowserPrivateLoadoutHead({ scope: row.context.scope, config: row.config, signal: controller.signal },
          { client: () => grpc }),
        verifyHistoricalStorage: async (row, walrus) => {
          const proof = await queryHistoricalPrivateLoadoutStorage({ record: walrus,
            ciphertext: row.ciphertext, owner: row.context.scope.owner, operationScope: privateLoadoutStorageScope(row),
            config: row.uploadConfig, execution, signal: controller.signal })
          return proof.status === 'CERTIFIED' ? { status: proof.status, receipt: receipt(row, proof.result) } : { status: proof.status }
        } })
        : { result: await queryPrivateLoadoutHistory({ record, config, transactions, recoverStorage,
          ...(imported ? { walrus: imported.walrus } : {}) }), archived: null }
      const { result, archived } = outcome
      if (valid()) {
        const label = result.kind === 'HEAD_RECEIPT' ? 'Original library receipt'
          : result.kind === 'HEAD' ? 'Library transaction' : 'Storage transaction'
        const digest = result.digest ? ' · ' + result.digest : ''
        const message = archived ? 'The finalized original request was moved to history.'
          : result.kind === 'STORAGE' && result.status === 'NONE'
            ? 'This recovery file does not prove that no payment occurred.'
            : localCurrentOriginal ? 'The original request is kept until both receipts resolve.' : 'Query finished.'
        patchHistory({ historicalResult: label + ': ' + result.status + digest + '. ' + message })
        if (archived) setView(old => old.session === session ? { ...old, error: null, record: null, backup: archived,
          historicalScopes: old.historicalScopes.filter(row => row.ownershipEpoch !== scope.ownershipEpoch) } : old)
      }
    } catch (error) { if (valid()) patchHistory({ historicalResult: error instanceof Error ? error.message : 'Historical transaction query is unavailable. Retry the same request.' }) }
    finally { if (valid()) patchHistory({ historyBusy: false }); lease.requests.delete(controller); if (historyAttempt.current === controller) historyAttempt.current = null }
  }
  const headPhase = visible.record?.transaction?.packet.phase
  const pendingHeadQueryOnly = headPhase === 'SIGNING' || headPhase === 'SIGNED'
  const canSubmitHandoff = Boolean(canManage && portableHandoffSigning && originalPaidThrough && uploadConfig
    && config?.p1GatePackage && config.target.equipmentWritesEnabled && snapshot.release.writesEnabled && !params.blocked
    && visible.portable?.handoff && visible.portable.record.transaction?.packet.phase === 'PREPARED')
  return { index: visible.index, selected: visible.selected, loading: visible.loading, busy: visible.busy, error: visible.error,
    notice: visible.notice ?? (canManage && uploadError ? `Library writes unavailable: ${uploadError}. Existing private loadouts can still be unlocked.` : null), approval: visible.approval, endEpoch: visible.endEpoch, pending, canManage, writesEnabled,
    privacyKey: `${key}:${session.generation}`,
    pendingHeadQueryOnly,
    connected: Boolean(account && wallet), historicalScopes: visible.historicalScopes, historicalResult: visible.historicalResult,
    historyBusy: visible.historyBusy, queryHistory, canContinueOriginal,
    canRestorePortable: canManage && Boolean(config?.p1GatePackage), hasPortable: Boolean(visible.portable),
    restorePortable: (encoded: string) => run(async () => { await active.current!.restorePortable(encoded) }),
    queryPortable: () => run(async () => { await active.current!.queryPortable() }),
    canSubmitHandoff,
    submitHandoff: () => run(async () => {
      check(canSubmitHandoff && active.current, 'Portable handoff signing is disabled.')
      const owned = active.current
      try { await owned.submitHandoff() }
      finally {
        const portable = await owned.readPortable()
        patch({ portable })
      }
    }),
    exportOriginal: async () => {
      check(matches() && active.current && !active.current.running && !historyAttempt.current, 'Original recovery is busy.')
      return active.current.exportOriginal()
    },
    continueOriginal: (selected: PrivateLoadoutScope) => run(async () => {
      check(canContinueOriginal && active.current, 'Original paid loadout continuation is disabled.')
      await active.current.continueOriginal(selected)
    }),
    prepareOriginalHandoff: async (selected: PrivateLoadoutScope) => {
      let encoded: string | null = null
      await run(async () => {
        check(canContinueOriginal && active.current, 'Original paid loadout continuation is disabled.')
        encoded = await active.current.continueOriginal(selected, true)
      })
      return encoded
    },
    unlocked: visible.index !== null, canExport: Boolean(visible.record || visible.backup || visible.portable || visible.portableBackup),
    canSave: Boolean(canManage && snapshot.equipment && writesEnabled && !visible.busy && !pending && !visible.loading
      && visible.index && visible.index.loadouts.length < NAMED_LOADOUT_LIMIT),
    approve: (accepted: boolean) => { if (matches()) active.current?.approve?.(accepted) },
    save: (name: string) => mutate('save', name), rename: (id: string, name: string) => mutate('rename', name, id), remove: (id: string) => mutate('delete', undefined, id),
    renew: () => mutate('renew'), unlock, unlockArchived, refresh,
    view: (id: string) => { if (matches() && !active.current!.running) patch({ selected: active.current!.controller.view(id) }) },
    retry: () => run(async controller => acceptResult(controller, await controller.resume())),
    query: () => run(async controller => acceptResult(controller, await controller.resume(true))),
    dismiss: () => run(async controller => { await controller.archive(); patch({ record: null, notice: 'Request archived with its encrypted recovery. No stored library or equipment was deleted.' }) }),
    rebase: () => run(async controller => acceptResult(controller, await controller.rebase())),
    exportRecovery: () => {
      check(matches(), 'No encrypted backup is available in this session.')
      if (visible.record) return exportPrivateLoadoutRecovery(visible.record)
      const portable = visible.portable ?? visible.portableBackup
      if (portable && (!visible.backup || visible.backup.context.requestId === portable.record.context.requestId || visible.portable))
        return visible.portable === portable && portable.handoff && portable.record.transaction?.packet.phase === 'PREPARED'
          ? portable.handoff : encodePrivateLoadoutRecovery(portable.record, portable.walrus)
      check(visible.backup, 'No encrypted backup is available in this session.')
      return exportPrivateLoadoutRecovery(visible.backup)
    },
    importRecovery: (encoded: string, backupOnly = false) => run(async controller => {
      check(config && active.current, 'Private library configuration unavailable.')
      if (backupOnly) {
        const { record } = parsePrivateLoadoutRecoveryExport(encoded, scope, config.target.soulidityOriginalPackageId)
        const result = await controller.unlockBackup(record)
        patch({ index: { revision: result.library.revision, loadouts: result.library.entries.map(privateLoadoutSummary) }, selected: null,
          backup: record, portableBackup: null, endEpoch: result.endEpoch, notice: 'Exact current encrypted backup unlocked. Renew to store a fresh copy.' })
      } else {
        await importPrivateLoadoutRecovery(encoded, active.current.store, scope, config.target.soulidityOriginalPackageId,
          { config, uploadConfig, signal: active.current.abort.signal,
            ...(config.p1GatePackage ? { assertSlotAvailable: active.current.assertNoPortableRecovery } : {}) })
        patch({ record: await controller.inspect(), notice: 'Encrypted recovery imported. Query the original request first.' })
      }
    }),
  }
}
