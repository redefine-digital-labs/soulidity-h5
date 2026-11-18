'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, buttonStyles } from '@/components/ui/button'
import { CreationRequestFrame } from '@/app/create/_request-ui'
import { Tag } from '@/components/ui/tag'
import { useCollectionPublish } from '@/lib/hooks/use-collection-publish'
import { useCreateCollection, collectionSteps } from '@/components/providers/create-collection-provider'

function formatRoyalty(bps: number) {
  const pct = bps / 100
  return pct % 1 === 0 ? `${pct}%` : `${pct.toFixed(1)}%`
}

function formatAddress(value: string) {
  if (value.length <= 12) return value
  return `${value.slice(0, 6)}…${value.slice(-4)}`
}

function ConfirmRow({
  label,
  value,
  color,
  bold,
}: {
  label: string
  value: string
  color?: 'teal' | 'gold'
  bold?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[13px] text-muted">{label}</span>
      <span
        className={`text-right text-[13px] ${
          color === 'teal'
            ? 'text-teal'
            : color === 'gold'
              ? 'text-gold'
              : bold
                ? 'font-semibold text-foreground'
                : 'text-foreground'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default function LaunchedPage() {
  const router = useRouter()
  const ctx = useCreateCollection()
  const completion = useCollectionPublish(async () => false)
  const result = ctx.publishResult

  useEffect(() => {
    if (ctx.isHydrated && !ctx.publishResult) {
      router.replace('/collections/create/preview')
    }
  }, [ctx.isHydrated, ctx.publishResult, router])

  if (!result) {
    return null
  }

  const snapshot = ctx.successSnapshot
  const floor = snapshot?.floorPrice ?? (ctx.floorPrice || '0')
  const royaltyDisplay = formatRoyalty(snapshot?.extraRoyaltyBps ?? ctx.extraRoyaltyBps)
  const soulNamesArr = snapshot?.soulNames ?? ctx.batchSouls.map((s) => s.name)
  const soulNames = soulNamesArr.join(' & ')
  const collectionName = snapshot?.name || ctx.name || 'Collection'
  const tradeable = snapshot?.tradeable ?? ctx.tradeable
  const soulCount = soulNamesArr.length
  const collectionId = result.collectionOnChainId
  const maxSoulSupply = snapshot?.maxSoulSupply ?? result.maxSoulSupply ?? null
  const isEmpty = soulCount === 0
  const capacityLabel = maxSoulSupply == null ? 'Unlimited' : maxSoulSupply
  const collectionRightListed = result.listingStatus === 'listed' || snapshot?.collectionRightListed === true
  const collectionRightListingPrice = snapshot?.collectionRightListingPrice ?? null

  return <CreationRequestFrame result title="Collection Born" steps={collectionSteps}
    backHref="/collections/create" backLabel="Return to original page" caption="Sui Mainnet">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Tag color="success">Confirmed</Tag>
        <span className="text-muted">{isEmpty ? 'Collection created. Add Souls when ready.' : 'Collection and members confirmed.'}</span>
      </div>

    {/* On-chain confirmation */}
    <div className="rounded-xl border border-border bg-card2/55 p-4 text-left sm:p-5">
      <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
        On-Chain Confirmation
      </p>
      <div className="space-y-3">
        <ConfirmRow
          label="Soul Collection"
          value={`${collectionName.toUpperCase()} · ${formatAddress(collectionId)}`}
          bold
        />
        <ConfirmRow
          label="Souls minted"
          value={
            isEmpty
              ? `0 now · capacity ${capacityLabel}`
              : `${soulCount}${maxSoulSupply == null ? '' : ' / ' + maxSoulSupply} · ${soulNames}`
          }
          bold
        />
        <ConfirmRow
          label="Soul floor price"
          value={`${floor} USDC`}
          bold
        />
        <ConfirmRow
          label="Soul Collection"
          value={tradeable ? (collectionRightListed ? 'Tradeable · Listed' : 'Tradeable · Not listed yet') : 'Non-tradeable'}
          color="teal"
        />
        {collectionRightListed && (
          <ConfirmRow
            label="Listing"
            value={
              collectionRightListingPrice
                ? `Collection-right listed in launch PTB · ${collectionRightListingPrice} USDC`
                : 'Collection-right listed in launch PTB'
            }
            color="gold"
          />
        )}
        <ConfirmRow
          label="Creator royalty"
          value={`${royaltyDisplay} · enforced on-chain`}
          color="teal"
        />
        <ConfirmRow
          label="Status"
          value="✓ Live on Sui"
          color="teal"
        />
        {result.txDigest && (
          <ConfirmRow
            label="TX Digest"
            value={formatAddress(result.txDigest)}
            color="teal"
          />
        )}
      </div>
    </div>

    {/* List CTA */}
    {tradeable && !collectionRightListed && (
      <div className="rounded-2xl border border-gold/25 bg-gold/5 px-5 py-5 text-center">
        <p className="text-sm font-bold text-foreground">
          🏷 List your Soul Collection for sale
        </p>
        <p className="mt-1 text-[13px] text-muted">
          Sell the royalty rights to a buyer. You set the price — you review the listing before signing.
        </p>
        <Link
          href="/my-souls?tab=collections"
          className={buttonStyles({
            variant: 'outline',
            size: 'sm',
            className: 'mt-3 rounded-lg border-gold/40 text-gold hover:border-gold hover:text-gold',
          })}
        >
          List Now →
        </Link>
      </div>
    )}

    {/* Action buttons */}
    {completion.error && <p role="alert" className="text-danger">{completion.error}</p>}
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled={completion.loadingRecovery || completion.status === 'building' || completion.status === 'syncing'}
        onClick={async () => {
          if (await completion.startAnother(result.txDigest, result.authoringCompletionKey)) {
            try { await ctx.reset(); router.push('/collections/create') }
            catch { /* Provider displays the local persistence error; retain this result. */ }
          }
        }}>Create Another Collection</Button>
      <Link
        href={`/collections/${encodeURIComponent(result.collectionOnChainId)}`}
        className={buttonStyles({
          variant: 'landing',
          size: 'lg',
          className: 'rounded-xl',
        })}
      >
        View Collection →
      </Link>
      <Link
        href="/my-souls?tab=collections"
        className={buttonStyles({
          variant: 'outline',
          size: 'lg',
          className: 'rounded-xl',
        })}
      >
        My Collections
      </Link>
    </div>
  </CreationRequestFrame>
}
