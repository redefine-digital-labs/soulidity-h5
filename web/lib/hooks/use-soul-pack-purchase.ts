'use client'

import { useEffect } from 'react'
import { useCurrentAccount, useCurrentWallet, useSignTransaction, useSuiClient } from '@mysten/dapp-kit'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { toBase64 } from '@mysten/sui/utils'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { readBrowserSoulPack } from '@/lib/animacraft/browser-soul-pack'
import { boundedNativeMarketClient } from '@/lib/animacraft/browser-native-market-read'
import { readSoulPackTarget } from '@/lib/animacraft/soul-pack-read'
import { createSoulPackPurchaseAdapter, createSoulPackPurchaseStore, soulPackPurchaseKey,
  type SoulPackPurchaseRecord } from '@/lib/animacraft/soul-pack-purchase'
import { validateMarketCancelCheckpoint } from '@/lib/animacraft/market-cancel-checkpoint'
import { getBrowserNativeReceiveTarget } from '@/lib/animacraft/browser-native-config'
import { useCommittedSession, useSessionState } from './use-committed-session'
import { useMySouls } from './use-my-souls'
import type { SoulPackTargetOption } from '@/components/souls/soul-pack-target-selector'

export function useSoulPackPurchase(releaseId: string, selectedSoulId: string | null) {
  const account = useCurrentAccount(), client = useSuiClient(), { currentWallet } = useCurrentWallet()
  const { mutateAsync: signTransaction } = useSignTransaction(), queries = useQueryClient()
  const wallet = account?.address ?? null
  const grpc = (client as unknown as { grpc?: SuiGrpcClient }).grpc
  const session = useCommittedSession(JSON.stringify([releaseId, selectedSoulId, wallet]), account, client, currentWallet)
  const [record, setRecord] = useSessionState<SoulPackPurchaseRecord | null>(session, null)
  const [busy, setBusy] = useSessionState(session, false)
  const [error, setError] = useSessionState<string | null>(session, null)
  const [notice, setNotice] = useSessionState<string | null>(session, null)
  const pack = useQuery({ queryKey: ['soul-pack-release', releaseId], retry: false, gcTime: 0,
    queryFn: ({ signal }) => readBrowserSoulPack({ releaseId, signal }) })
  let legacy = false
  try { legacy = !!pack.data && pack.data.target.soulidityOriginalPackageId !== getBrowserNativeReceiveTarget().soulidityOriginalPackageId }
  catch { /* The release query reports configuration errors. */ }
  const portfolio = useMySouls(legacy ? 'legacy' : 'current')
  const owned = portfolio.data?.owned.filter(soul => soul.provenanceKind === 'animacraft'
    && soul.originalPackageId === pack.data?.target.soulidityOriginalPackageId && soul.currentOwnerAddress === wallet) ?? []
  const discovered = owned.find(soul => soul.onChainId === selectedSoulId)
  const target = useQuery({ queryKey: ['soul-pack-target', releaseId, selectedSoulId, wallet, portfolio.identityKey, pack.data],
    enabled: !!grpc && !!pack.data && !!wallet && !!discovered, retry: false, gcTime: 0,
    queryFn: ({ signal }) => readSoulPackTarget(boundedNativeMarketClient(grpc!, signal), pack.data!, {
      soulId: discovered!.onChainId, stateId: discovered!.stateOnChainId, wallet: wallet! }) })
  const options: SoulPackTargetOption[] = owned.map(soul => {
    const verified = target.data?.soulId === soul.onChainId && target.data.owner === wallet ? target.data : null
    return { soulId: soul.onChainId, name: soul.name, owner: soul.currentOwnerAddress,
      ownershipEpoch: soul.currentOwnershipEpoch, compatible: verified?.compatible ?? false,
      verification: verified ? 'verified' : 'unverified', compatibilityReason: verified?.compatibilityReason ?? null,
      passId: verified?.pass?.id ?? null }
  })
  const canonicalId = (value: string | null) => !!value && /^0x[0-9a-f]{64}$/.test(value) && !/^0x0+$/.test(value)
  const key = wallet && canonicalId(selectedSoulId) && canonicalId(releaseId)
    ? soulPackPurchaseKey(wallet, releaseId, selectedSoulId!) : null
  useEffect(() => {
    const refresh = () => {
      if (!key || !session.matches()) return
      try { setRecord(createSoulPackPurchaseStore(localStorage).read(key)) }
      catch (cause) { setError(message(cause)) }
    }
    refresh()
    const changed = (event: StorageEvent) => { if (event.key === null || event.key === key) refresh() }
    window.addEventListener('storage', changed)
    return () => window.removeEventListener('storage', changed)
  }, [session, key])

  const pending = !!record && ['PREPARED', 'SIGNING', 'SIGNED'].includes(record.phase)
  const canPrepare = !!pack.data?.active && pack.data.policy === 'soul-bound' && pack.data.target.soulPackWritesEnabled === true
    && !!target.data?.compatible && !target.data.pass && !target.data.listed && !!target.data.equipmentId
    && target.data.sourceCurrent && !busy && !pending && !!currentWallet

  async function run(action: 'prepare' | 'sign' | 'submit' | 'check' | 'retire') {
    const lease = session.capture()
    if (!lease?.matches() || lease.isRunning() || !key || !wallet || !grpc) return
    lease.setRunning(true); setBusy(true); setError(null); setNotice(null)
    try {
      if (!navigator.locks) throw new Error('This browser cannot protect a paid Pack operation across tabs. Open a current wallet-enabled browser.')
      await navigator.locks.request(key, async () => {
        if (!lease.matches()) return
        const store = createSoulPackPurchaseStore(localStorage)
        let saved = store.read(key)
        const adapter = createSoulPackPurchaseAdapter({ client: grpc!, getWallet: () => lease.matches() ? wallet : null,
          sign: tx => signTransaction({ transaction: tx, account: account!, chain: 'sui:mainnet' }) })
        const save = (value: SoulPackPurchaseRecord) => {
          store.write(key, value)
          if (lease.matches()) setRecord(value)
          saved = value
        }
        if (action === 'prepare') {
          if (!canPrepare || !pack.data || !target.data) throw new Error('Refresh and select a compatible Soul before preparing this Pack.')
          if (saved && ['PREPARED', 'SIGNING', 'SIGNED'].includes(saved.phase)) throw new Error('A saved Pack purchase is awaiting recovery. Check its original transaction.')
          if (saved) store.archive(key, saved)
          save(await adapter.prepare(pack.data, target.data))
          return
        }
        if (!saved || saved.digest !== record?.digest) throw new Error('The saved Pack packet changed. Refresh before continuing.')
        const original = await adapter.query(saved)
        if (original.status === 'SUCCEEDED') {
          save({ ...saved, phase: 'SUCCEEDED', passId: original.passId,...(original.giftReceipt?{giftReceipt:original.giftReceipt}:{}) })
          if (lease.matches()) {
            setNotice('Pack purchase verified for this Soul.')
            void queries.invalidateQueries({ queryKey: ['soul-pack-target'] })
            void queries.invalidateQueries({ queryKey: ['native-equipment'] })
          }
          return
        }
        if (original.status === 'FAILED') { save({ ...saved, phase: 'FAILED' }); return }
        if (action === 'check') { if (lease.matches()) setNotice(original.status === 'MISSING' ? 'The original transaction has no execution receipt yet.' : 'The original transaction is awaiting its checkpoint.'); return }
        if (original.status !== 'MISSING') throw new Error('Wait for the original transaction checkpoint before continuing.')
        if (action === 'retire') {
          const { response } = await grpc!.ledgerService.getCheckpoint({ checkpointId: { oneofKind: undefined },
            readMask: { paths: ['sequence_number', 'digest', 'summary', 'signature'] } })
          const checkpoint = response.checkpoint
          if (!checkpoint?.summary?.bcs?.value || !checkpoint.digest || checkpoint.summary.epoch === undefined
            || checkpoint.sequenceNumber === undefined) throw new Error('Executed expiry checkpoint unavailable.')
          const retirement = validateMarketCancelCheckpoint({ bytes: toBase64(checkpoint.summary.bcs.value), digest: checkpoint.digest,
            epoch: String(checkpoint.summary.epoch), sequenceNumber: String(checkpoint.sequenceNumber) }, saved.expirationEpoch)
          if ((await adapter.query(saved)).status !== 'MISSING') throw new Error('The original result changed after the expiry checkpoint. Check it again.')
          save({ ...saved, phase: 'RETIRED', retirement })
          return
        }
        if (action === 'sign') {
          if (saved.phase !== 'PREPARED') throw new Error('Check the original transaction or retire the expired packet before preparing a replacement.')
          const signing = { ...saved, phase: 'SIGNING' as const }
          save(signing)
          const signed = await adapter.sign(signing)
          // A late signature remains recoverable even if the wallet changed
          // while its approval window was open. Submission requires a new click.
          save({ ...signing, phase: 'SIGNED', signature: signed.signature })
          return
        }
        if (!lease.matches()) return
        if (saved.phase !== 'SIGNED') throw new Error('A saved holder signature is required before submission.')
        await adapter.submit(saved)
        const confirmed = await adapter.query(saved)
        if (confirmed.status === 'SUCCEEDED') {
          save({ ...saved, phase: 'SUCCEEDED', passId: confirmed.passId,...(confirmed.giftReceipt?{giftReceipt:confirmed.giftReceipt}:{}) })
          if (lease.matches()) void queries.invalidateQueries({ queryKey: ['soul-pack-target'] })
        } else if (lease.matches()) setNotice('Submission returned. Check the original transaction for its finalized result.')
      })
    } catch (cause) { if (lease.matches()) setError(message(cause)) }
    finally { lease.setRunning(false); if (lease.matches()) setBusy(false) }
  }
  return { wallet, pack, portfolio, target, options, record, busy, error, notice, canPrepare,
    prepare: () => run('prepare'), sign: () => run('sign'), submit: () => run('submit'), check: () => run('check'), retire: () => run('retire'),
    refresh: () => { void pack.refetch(); void portfolio.refresh(); if (grpc && pack.data && discovered) void target.refetch() } }
}
function message(cause: unknown) { return cause instanceof Error ? cause.message : 'Pack operation interrupted. Check the saved original transaction.' }
