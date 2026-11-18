'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCreateSoul } from '@/components/providers/create-soul-provider'
import { formatAtomicAmountForDisplay } from '@soulidity/sdk'
import { usePublish } from '@/lib/hooks/use-publish'
import { Button, buttonStyles } from '@/components/ui/button'
import { Tag } from '@/components/ui/tag'
import { AuthoringRecoveryExport } from '@/components/souls/authoring-recovery-export'
import { CreationDisclosure, CreationRequestFrame, CreationRequestRows } from '../_request-ui'

export default function CreateSuccessPage() {
  const router = useRouter()
  const ctx = useCreateSoul()
  const completion = usePublish(async () => false)
  const result = ctx.publishResult

  useEffect(() => {
    if (ctx.isHydrated && !result) router.replace('/create/gas')
  }, [ctx.isHydrated, result, router])

  if (!result) return null

  const { txDigest, soulOnChainId, ownerAddress, collectionOnChainId, listingObjectOnChainId, listedPriceAtomic } = result
  const soulHref = `/souls/${encodeURIComponent(soulOnChainId)}`
  const query = new URLSearchParams({ soul: soulOnChainId })
  if (ownerAddress) query.set('wallet', ownerAddress)
  const collectionHref = collectionOnChainId ? `/collections/${encodeURIComponent(collectionOnChainId)}` : null
  const isListed = result.listingStatus === 'listed'
  const canExport = !!completion.recovery && !!completion.suiWallet
  const busy = completion.loadingRecovery || completion.status === 'building' || completion.exportingRecovery

  return <CreationRequestFrame result backHref="/create" backLabel="Return to original page"
    caption={<>Sui Mainnet{ownerAddress && <> · <code title={ownerAddress}>{ownerAddress.slice(0, 8)}…{ownerAddress.slice(-4)}</code></>}</>}>
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <Tag color="success">Confirmed</Tag>
      <span className="text-muted">2 of 2 confirmed</span>
    </div>
    <CreationRequestRows rows={[
      ['Soul ID', <code className="break-all text-xs">{soulOnChainId}</code>],
      ...(ownerAddress ? [['Creating wallet', <code className="break-all text-xs">{ownerAddress}</code>] as const] : []),
    ]} />
    <div className="flex flex-wrap gap-2">
      <Link href={soulHref} className={buttonStyles({ variant: 'primary' })}>View Soul <span aria-hidden="true">→</span></Link>
      <Link href={'/my-souls?' + query.toString()} className={buttonStyles({ variant: 'outline' })}>Manage in My Souls <span aria-hidden="true">→</span></Link>
      {collectionHref && <Link href={collectionHref} className={buttonStyles({ variant: 'outline' })}>View Collection</Link>}
    </div>
    <CreationDisclosure title="Review phases and receipts">
      <CreationRequestRows rows={[
        ['Walrus storage', 'Confirmed'],
        ['Soul mint', 'Confirmed'],
        ['Mint transaction digest', <code className="break-all text-xs">{txDigest}</code>],
        ...(isListed && listingObjectOnChainId ? [['Market listing ID', <code className="break-all text-xs">{listingObjectOnChainId}</code>] as const] : []),
        ...(isListed && listedPriceAtomic ? [['Listed price', formatAtomicAmountForDisplay(listedPriceAtomic)] as const] : []),
      ]} />
    </CreationDisclosure>
    <CreationDisclosure title="Encrypted backup and recovery" panel>
      {canExport && <AuthoringRecoveryExport disabled={busy} onExport={completion.exportRecovery} />}
      <Button variant="outline" disabled={busy || !completion.suiWallet} onClick={async () => {
        if (await completion.startAnother(txDigest, result.authoringCompletionKey)) {
          ctx.reset(); router.replace('/create')
        }
      }}>{completion.status === 'building' ? 'Retaining completion proof…' : 'Create Another Soul'}</Button>
      {completion.error && <p role="alert" className="text-sm text-danger">{completion.error}</p>}
    </CreationDisclosure>
  </CreationRequestFrame>
}
