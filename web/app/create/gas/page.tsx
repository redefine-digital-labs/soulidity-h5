'use client'

import { AuthoringRecoveryExport } from '@/components/souls/authoring-recovery-export'

import { useEffect, useRef, useState } from 'react'
import { useAutoConnectWallet, useCurrentWallet } from '@mysten/dapp-kit'
import { formatAtomicAmountForDisplay } from '@soulidity/sdk'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, buttonStyles } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { CreationDisclosure, CreationRequestFrame, CreationRequestRows } from '../_request-ui'
import { usePublish } from '@/lib/hooks/use-publish'
import { useAuth } from '@/components/providers/auth-provider'
import { useLogin } from '@/lib/hooks/use-login'
import { getWalletActionState } from '@/lib/wallet/wallet-action-state'
import { useCreateSoul } from '@/components/providers/create-soul-provider'
import { MIN_SUI_BALANCE, useWalletBalances } from '@/lib/hooks/use-wallet-balances'
import { formatWal } from '@/components/upload/upload-cost-review'
import { soulAuthoringCostReview } from '@/lib/soulidity/soul-authoring-cost-review'
import type { SoulAuthoringPacketRecord } from '@/lib/soulidity/soul-authoring-packet'

const royaltyLabels: Record<number, string> = {
  0: 'Off · 0% (locked on-chain)', 250: 'Low · 2.5% (locked on-chain)',
  500: 'Standard · 5% (locked on-chain)', 1000: 'High · 10% (locked on-chain)',
}
const MIME_MAP: Record<string, string> = {
  '.md': 'text/markdown', '.txt': 'text/plain', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.json': 'application/json', '.zip': 'application/zip',
}
function withMime(file: File): File {
  const ext = file.name.includes('.') ? '.' + file.name.split('.').pop()!.toLowerCase() : ''
  const expected = MIME_MAP[ext]
  return !expected || file.type === expected ? file : new File([file], file.name, { type: expected })
}
type Approval = { review: ReturnType<typeof soulAuthoringCostReview>; finish: (accepted: boolean) => void }

export default function CreateGasPage() {
  const router = useRouter(), ctx = useCreateSoul(), { user } = useAuth()
  const openWalletLogin = useLogin(), walletConnection = useCurrentWallet(), autoConnectStatus = useAutoConnectWallet()
  const [approval, setApproval] = useState<Approval | null>(null)
  const approvalRef = useRef<Approval | null>(null)
  const approve = (record: SoulAuthoringPacketRecord, signal: AbortSignal) => {
    const review = soulAuthoringCostReview(record)
    approvalRef.current?.finish(false)
    if (signal.aborted) return Promise.resolve(false)
    return new Promise<boolean>(resolve => {
      const close = () => entry.finish(false)
      const entry: Approval = { review, finish: accepted => {
        if (approvalRef.current !== entry) return
        signal.removeEventListener('abort', close); approvalRef.current = null
        setApproval(null); resolve(accepted && !signal.aborted)
      } }
      approvalRef.current = entry; setApproval(entry)
      signal.addEventListener('abort', close, { once: true })
    })
  }
  useEffect(() => () => { approvalRef.current?.finish(false) }, [])
  const { status, error, txDigest, publishData, publish, resume, query, retryFailed, retryPacket, retireExpired,
    suiWallet, recovery, loadingRecovery, exportRecovery, exportingRecovery, storageConfirmed, savedPacketPhase, savedExpirationEpoch } = usePublish(approve)
  const completedDigestRef = useRef<string | null>(null)
  const balances = useWalletBalances(suiWallet?.address ?? null)
  const suiInsufficient = balances.sui !== null && balances.sui < MIN_SUI_BALANCE
  const inRecovery = Boolean(recovery) && status !== 'done'
  const missingStep1 = !ctx.name || !ctx.description || !ctx.coverImageFile
  const missingStep2 = !ctx.charFile || !ctx.memoryFile
  useEffect(() => {
    if (!suiWallet || loadingRecovery || recovery || status !== 'idle') return
    if (missingStep1) router.replace(ctx.collectionBindTarget ? `/create?collectionId=${encodeURIComponent(ctx.collectionBindTarget.collectionOnChainId)}` : '/create')
    else if (missingStep2) router.replace('/create/content')
  }, [suiWallet?.address, loadingRecovery, recovery, status, missingStep1, missingStep2, router, ctx.collectionBindTarget?.collectionOnChainId])
  useEffect(() => {
    if (status !== 'done' || !publishData || completedDigestRef.current === publishData.txDigest) return
    completedDigestRef.current = publishData.txDigest
    ctx.setPublishResult(publishData)
    try {
      const token = sessionStorage.getItem('soulidity-desktop-handoff-token')
      if (token) {
        sessionStorage.removeItem('soulidity-desktop-handoff-token')
        window.location.href = `soulidity://mint-completed?token=${encodeURIComponent(token)}`
      }
    } catch { /* The browser may not support the desktop scheme. */ }
    router.replace('/create/success')
  }, [status, publishData, ctx.setPublishResult, router])
  const handleDeploy = async () => {
    if (!ctx.coverImageFile || !ctx.charFile || !ctx.memoryFile) return
    await publish({ name: ctx.name, description: ctx.description, tags: ctx.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      creatorRoyaltyBps: ctx.royalty, cover: withMime(ctx.coverImageFile), character: withMime(ctx.charFile),
      memory: withMime(ctx.memoryFile), skills: ctx.skillsFile ? withMime(ctx.skillsFile) : null,
      collectionBindTarget: ctx.collectionBindTarget, listOnPublish: ctx.listOnPublish, listingPriceAtomic: ctx.listingPriceAtomic })
  }
  const isBusy = loadingRecovery || exportingRecovery || ['building', 'signing', 'syncing'].includes(status)
  const awaitingOriginal = inRecovery && !approval && !retryPacket && (savedPacketPhase === 'SIGNING' || savedPacketPhase === 'SIGNED')
  const review = approval?.review
  const reviewDigest = review?.digest ?? txDigest
  const mintStage = review ? review.stage === 'MINT' : storageConfirmed
  const stageLabel = mintStage ? 'Create Soul' : 'Walrus storage'
  const target = recovery?.manifest?.request.mints[0]?.name || ctx.name
  const owner = review?.sender ?? suiWallet?.address
  const operationId = recovery?.manifest?.request.operationId
  const walletRestoring = !suiWallet && (walletConnection.isConnecting || autoConnectStatus === 'idle')
  const busyLabel = loadingRecovery ? 'Reading saved creation…' : status === 'syncing' ? 'Checking original transaction…'
    : status === 'signing' ? 'Waiting for wallet…' : exportingRecovery ? 'Exporting recovery…' : 'Preparing transaction…'
  const walletActionState = getWalletActionState({
    hasActiveWallet: !!suiWallet, hasSessionWallet: !!user?.primarySuiAddress, walletRestoring,
    busy: isBusy, busyLabel, balanceBlocked: !inRecovery && suiInsufficient, recovery: false, txDigest,
    readyLabel: retryPacket ? retryPacket.retired ? 'Retry Retired Transaction' : 'Retry Failed Transaction'
      : inRecovery ? storageConfirmed ? 'Continue to Soul Creation' : 'Resume Saved Creation' : 'Review Storage Fee',
  })
  function handleWalletAction(action: () => void | Promise<void>) {
    if (walletActionState.needsWalletReconnect) { openWalletLogin(); return }
    void action()
  }
  const sui = (value: bigint) => formatAtomicAmountForDisplay(value, { decimals: 9, symbol: 'SUI' })
  const balance = balances.sui === null ? balances.loading ? 'Reading balance…' : 'Balance unavailable' : sui(balances.sui)
  const errorCopy = error?.includes('strictly later executed checkpoint epoch')
    ? `The original transaction is still valid through epoch ${savedExpirationEpoch}. Check again after the next epoch begins.`
    : error

  return <CreationRequestFrame backHref={inRecovery ? '/create' : '/create/preview'}
    backLabel={inRecovery ? 'Return to Create Soul' : 'Back to preview'}
    caption={<>{operationId && <>Request {operationId.slice(0, 12)} · </>}Sui Mainnet{owner && <> · <code title={owner}>{owner.slice(0, 8)}…{owner.slice(-4)}</code></>}</>}>
    <div className="flex flex-wrap items-center gap-2 text-sm" role="status">
      <Tag color={status === 'done' ? 'success' : awaitingOriginal ? 'gold' : 'purple'}>
        {status === 'done' ? 'Confirmed' : awaitingOriginal ? 'Result unknown' : review ? mintStage ? 'Review Soul Creation' : 'Review Storage Fee' : stageLabel}
      </Tag>
      <span className="text-muted">{status === 'done' ? 2 : storageConfirmed ? 1 : 0} of 2 confirmed</span>
    </div>

    {awaitingOriginal ? <p className="rounded-lg border border-gold/35 bg-[var(--ui-soft-value)] px-3 py-2.5 text-sm">
      The original wallet result is unknown. Check the same transaction. A replacement is available after its expiry is confirmed.
    </p> : <p className="text-sm text-muted">{mintStage
      ? 'Confirm this mint to create the Soul for your wallet.'
      : 'Storage is the first confirmation. Your Soul appears in My Souls after the second transaction is confirmed.'}</p>}

    <CreationRequestRows rows={[
      ['Current phase', stageLabel],
      ['WAL payment', review ? formatWal(review.wal) : mintStage ? 'Included in the exact mint review' : 'Quoted for the exact transaction'],
      ['Maximum gas', review ? sui(review.gasBudgetMist) : 'Shown before wallet signing'],
      ['Wallet balance', balance],
      ['Target', target || 'Saved Soul creation'],
    ]} />

    {awaitingOriginal && txDigest && <div className="rounded-lg border border-border bg-surface-muted px-3 py-2.5">
      <p className="text-xs text-muted">Original transaction{savedExpirationEpoch && <> · valid through epoch {savedExpirationEpoch}</>}</p>
      <code className="mt-1 block break-all text-xs">{txDigest}</code>
    </div>}
    {!balances.loading && suiInsufficient && !inRecovery && <p role="alert" className="text-sm text-danger">
      Wallet balance {balance}. Add SUI for gas before starting creation.
      <Button className="ml-2" size="sm" variant="outline" onClick={balances.refresh}>Refresh balance</Button>
    </p>}
    {errorCopy && <p role="alert" className="break-words rounded-lg border border-danger/30 bg-danger/10 px-3 py-2.5 text-sm text-danger">{errorCopy}</p>}
    {isBusy && !approval && <p role="status" className="text-sm text-muted">{busyLabel}</p>}

    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
      {approval ? <>
        <Button variant="outline" onClick={() => approval.finish(false)}>Cancel review</Button>
        <Button variant="primary" onClick={() => approval.finish(true)}>Continue to Wallet</Button>
      </> : <>
        {inRecovery ? <div className="flex flex-wrap gap-2">
          <Button variant={awaitingOriginal ? 'primary' : 'outline'} disabled={isBusy} onClick={() => void query()}>Check Transaction</Button>
          {txDigest && !retryPacket && <Button variant="outline" disabled={walletActionState.disabled}
            onClick={() => handleWalletAction(retireExpired)}>Check Expiry &amp; Retire</Button>}
        </div> : <Link href="/create/preview" className={buttonStyles({ variant: 'outline' })}>Back</Link>}
        {status === 'done' ? <Link href="/create/success" className={buttonStyles({ variant: 'primary' })}>View result</Link>
          : !awaitingOriginal && <Button variant="primary" disabled={walletActionState.disabled}
            onClick={() => handleWalletAction(inRecovery ? retryPacket ? retryFailed : resume : handleDeploy)}>{walletActionState.label}</Button>}
      </>}
    </div>

    <CreationDisclosure title="Review phases and receipts">
      <CreationRequestRows rows={[
        ['1. Walrus storage', storageConfirmed ? 'Confirmed' : 'Awaiting confirmation'],
        ['2. Create Soul', status === 'done' ? 'Confirmed' : storageConfirmed ? 'Awaiting mint confirmation' : 'After storage confirmation'],
        ...(owner ? [['Creating wallet', <code className="break-all text-xs">{owner}</code>] as const] : []),
        ...(reviewDigest ? [['Transaction digest', <code className="break-all text-xs">{reviewDigest}</code>] as const] : []),
        ...(review ? [['Valid through epoch', review.expirationEpoch] as const] : []),
      ]} />
      {!inRecovery && <CreationRequestRows rows={[
        ['Character', ctx.charFile?.name ?? 'Required'], ['Memory', ctx.memoryFile?.name ?? 'Required'],
        ...(ctx.skillsFile ? [['Skills & docs', ctx.skillsFile.name] as const] : []),
        ['Creator royalty', royaltyLabels[ctx.royalty] ?? `${ctx.royalty / 100}% (locked on-chain)`],
        ['Content policy', 'Character locked after mint · Grant-gated memory writes · Skills private by default'],
      ]} />}
    </CreationDisclosure>
    {inRecovery && <CreationDisclosure title="Encrypted backup and recovery" panel>
      <AuthoringRecoveryExport disabled={isBusy || !suiWallet} onExport={exportRecovery} />
    </CreationDisclosure>}
  </CreationRequestFrame>
}
