'use client'

import { Suspense, useLayoutEffect, useCallback, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useLogin } from '@/lib/hooks/use-login'
import { useMySouls, useSoulDetail } from '@/lib/hooks/use-souls'
import { usePrivateBookmarks } from '@/lib/hooks/use-private-bookmarks'
import { useBookmarkRows } from '@/lib/hooks/use-bookmark-rows'
import { PrivateBookmarkControls } from '@/components/bookmarks/private-bookmark-controls'
import { Tag } from '@/components/ui/tag'
import { EmptyState } from '@/components/ui/empty-state'
import { PageContainer } from '@/components/layout/page-container'
import { SectionHeader } from '@/components/layout/section-header'
import { buttonStyles } from '@/components/ui/button'
import { GrantModal } from '@/components/souls/grant-modal'
import { SoulCoverImage } from '@/components/souls/soul-cover-image'
import { NativeBatchListingPanel, batchSelectionId, type NativeBatchSelection } from '@/components/souls/native-batch-listing-panel'
import { OwnedEquipmentSelection } from '@/components/souls/owned-equipment-selection'
import { MAX_MARKET_BATCH_LIST_ROWS } from '@/lib/animacraft/market-batch-list-types'
import { formatAtomicAmountForDisplay } from '@soulidity/sdk'
import { CollectionSection } from '@/components/collections/collection-section'
import { ListCollectionModal, EditCollectionPriceModal, DelistCollectionModal } from '@/components/collections/collection-listing-modals'
import type { CollectionAction } from '@/components/collections/collection-row-card'
import type { CollectionPublicSnapshot, SoulGrantStatus } from '@soulidity/sdk'
import type { PortfolioSoul } from '@/lib/soulidity/soul-portfolio-model'
import { formatChainTimestamp } from '@/lib/soulidity/soul-detail-model'
import { soulActivityGrantsCsv, type ChainSoulGrantActivity, type ChainSoulPurchaseActivity } from '@/lib/soulidity/soul-activity-model'
import { LEGACY_SOUL_PACKAGE } from '@/lib/soulidity/browser-legacy-soul-read'
import type { MySoulsSection, MySoulsProgress } from '@/lib/soulidity/browser-my-souls'

const tabs = [
  { id: 'owned', label: 'Owned' },
  { id: 'collections', label: 'Collections' },
  { id: 'components', label: 'Components' },
  { id: 'listings', label: 'Listings' },
  { id: 'activity', label: 'Activity' },
  { id: 'bookmarks', label: 'Bookmarks' },
] as const

type TabId = typeof tabs[number]['id']

function formatAddress(value: string | null | undefined) {
  if (!value) return '\u2014'
  return `${value.slice(0, 6)}\u2026${value.slice(-4)}`
}

const fallbackSoulEmojis = ['🤖', '🦊', '👾', '🛰️', '📡', '⚙️', '🌸', '🧿']

function readObjectId(value: string | null) {
  const id = value?.trim().toLowerCase() ?? ''
  return /^0x[0-9a-f]{64}$/.test(id) && !/^0x0+$/.test(id) ? id : null
}

function getFallbackSoulEmoji(soul: PortfolioSoul) {
  const name = soul.name.toLowerCase()
  if (name.includes('akira') || name.includes('kaze') || name.includes('fox') || name.includes('kitsune')) return '🦊'
  if (name.includes('alpha') || name.includes('scout') || name.includes('agent') || name.includes('cyber')) return '🤖'
  if (name.includes('beast') || name.includes('dragon')) return '👾'
  const hash = Array.from(soul.name).reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return fallbackSoulEmojis[hash % fallbackSoulEmojis.length]
}

function OpenSoulById() {
  const [value, setValue] = useState('')
  const id = readObjectId(value)
  return <div className="my-4 flex flex-wrap items-center gap-3">
    <label className="text-sm font-semibold">
      Soul object ID
      <input className="ml-2 rounded border border-border bg-card px-2 py-1 font-mono text-xs"
        value={value} onChange={event => setValue(event.currentTarget.value)} placeholder="0x…" spellCheck={false} />
    </label>
    {id ? <Link href={'/souls/' + id} className={buttonStyles({ variant: 'outline', size: 'sm' })}>Open by Soul ID</Link>
      : <span className="text-xs text-muted">Enter the full object ID from the original Soul or transaction.</span>}
  </div>
}

/* ------------------------------------------------------------------ */
/*  Soul Card — unified for Owned + Listings tabs                      */
/* ------------------------------------------------------------------ */

function SoulCard({ soul, batch, fromCreation }: { soul: PortfolioSoul; fromCreation?: boolean
  batch?: { selected: boolean; disabled: boolean; toggle: () => void } }) {
  const listed = soul.listingStatus === 'listed' || soul.listingStatus === 'floor-violation'
  const belowFloor = soul.listingStatus === 'floor-violation'
  const href = `/souls/${encodeURIComponent(soul.onChainId)}`
  const source = { native: 'Direct create', imported: 'Imported', 'personal-join': 'Personal Join', animacraft: 'Animacraft' }[soul.provenanceKind]
  const action = buttonStyles({ variant: 'outline', size: 'sm' })
  return <article className={'flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3 lg:flex-row lg:items-center lg:justify-between' +
    (fromCreation ? ' ring-1 ring-[var(--ui-action)]' : '')}>
    <Link href={href} className="flex min-w-0 items-center gap-3">
      <SoulCoverImage compact soul={soul} imageUrl={soul.imageUrl} className="h-11 w-11 shrink-0 rounded-lg text-xl"
        fallback={<span aria-hidden="true">{getFallbackSoulEmoji(soul)}</span>} />
      <div className="min-w-0">
        <h3 className="break-words text-[15px] font-bold">{soul.name}</h3>
        <p className="text-xs text-muted">{source} · <code title={soul.onChainId}>{formatAddress(soul.onChainId)}</code></p>
        {fromCreation && <p className="mt-1 break-all font-mono text-xs text-muted">Soul ID {soul.onChainId}</p>}
      </div>
    </Link>
    <div className="flex min-w-0 flex-col gap-x-2.5 gap-y-2 lg:max-w-[55%] lg:flex-row lg:flex-wrap lg:items-center lg:justify-end">
      <div className="flex flex-wrap items-center gap-2">
        {soul.marketUnavailable ? <Tag color="muted">Market unavailable</Tag> : listed ? <>
          <Tag color={belowFloor ? 'danger' : 'gold'}>{belowFloor ? 'Below collection floor' : 'Listed'}</Tag>
          {soul.listedPriceAtomic && <strong className="text-sm">{formatAtomicAmountForDisplay(soul.listedPriceAtomic)}</strong>}
        </> : <Tag color="muted">Held</Tag>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link href={href} className={action}>Manage</Link>
        {!soul.marketUnavailable && <Link href={listed ? href + '#soul-listing' : href + '/sell'} className={action}>
          {listed ? 'Manage listing' : 'Sell'}
        </Link>}
      </div>
      {batch && <label className="flex basis-full items-center gap-2 text-xs text-muted lg:justify-end">
        <input type="checkbox" aria-label={`Select Soul ${soul.name}`} checked={batch.selected}
          disabled={batch.disabled} onChange={batch.toggle} />
        Select for batch listing
      </label>}
    </div>
  </article>
}

function ListedCollectionCard({ collection, onAction }: { collection: CollectionPublicSnapshot; onAction: (type: CollectionAction) => void }) {
  const detailHref = `/collections/${encodeURIComponent(collection.collectionId)}`

  return (
    <div className="overflow-hidden rounded-xl">
      <div className="flex flex-col gap-4 rounded-t-xl border border-b-0 border-border bg-card2 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <Link href={detailHref} className="flex min-w-0 items-center gap-3 cursor-pointer">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-[linear-gradient(135deg,var(--card2),var(--purple-deep))] text-xl">
            {collection.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={collection.imageUrl} alt="" className="h-full w-full rounded-lg object-cover" />
            ) : (
              <span aria-hidden="true">{'\uD83D\uDCE6'}</span>
            )}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-foreground">{collection.name}</div>
            <div className="mt-0.5 text-xs text-muted">
              Soul Collection &middot; listing date not recorded on chain
            </div>
            <div className="mt-0.5 text-[11px] text-teal">
              Royalty rights &middot; {collection.extraRoyaltyBps / 100}% on all Soul resales
            </div>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Tag color="success">Listed</Tag>
          <span className="text-sm font-semibold text-gold">
            {collection.priceAtomic !== null ? formatAtomicAmountForDisplay(collection.priceAtomic) : '\u2014'}
          </span>
          <button onClick={() => onAction('delist')} className={buttonStyles({ variant: 'outline', size: 'sm' })}>
            Delist
          </button>
          <button onClick={() => onAction('edit-price')} className={buttonStyles({ variant: 'outline', size: 'sm' })}>Edit Price</button>
        </div>
      </div>

      <div className="flex flex-col gap-1 rounded-b-xl border border-t-0 border-success/25 bg-success/[0.06] px-4 py-2 text-[11px] sm:flex-row sm:items-center sm:justify-between">
        <span className="font-semibold text-success">{'\uD83D\uDDA5'} Active listing</span>
        <span className="text-muted">Soul Collection &middot; royalty rights on {collection.currentSupply} Souls &middot; delist anytime</span>
      </div>
    </div>
  )
}


/* ------------------------------------------------------------------ */
/*  Grant Row                                                          */
/* ------------------------------------------------------------------ */

function GrantRow({ grant }: { grant: ChainSoulGrantActivity }) {
  return (
    <div className="card rounded-xl p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Tag color={grant.status === 'active' ? 'success' : grant.status === 'revoked' ? 'danger' : grant.status === 'expired' ? 'gold' : 'muted'}>
              {grant.status ?? 'unavailable'}
            </Tag>
            {grant.scopes.map((scope) => (
              <Tag key={`${grant.id}:${scope}`} color="teal">{scope}</Tag>
            ))}
          </div>
          <div className="text-xs text-muted mt-1">
            {formatAddress(grant.issuedByAddress)} {'\u2192'} {formatAddress(grant.granteeAddress)}
          </div>
          <Link href={`/souls/${encodeURIComponent(grant.soulOnChainId)}`} className="mt-1 block text-xs text-action-label">Open Soul {formatAddress(grant.soulOnChainId)}</Link>
          {grant.status === null && <p className="mt-1 text-xs text-muted">Status unknown until the required history scan is complete.</p>}
        </div>
        <div className="text-xs text-muted">
          {grant.endedAtMs !== null
            ? `Ended ${formatChainTimestamp(grant.endedAtMs)}`
            : grant.expiresAtMs !== null
              ? `Expires ${formatChainTimestamp(grant.expiresAtMs)}`
              : 'No expiry'}
        </div>
      </div>
    </div>
  )
}

function PurchaseActivityRow({ purchase }: { purchase: ChainSoulPurchaseActivity }) {
  return (
    <div className="card rounded-xl p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Tag color="success">purchase</Tag>
            <Tag color="gold">{purchase.totalAtomic ? formatAtomicAmountForDisplay(purchase.totalAtomic) : 'Paid'}</Tag>
          </div>
          <div className="mt-1 text-sm font-semibold text-foreground">
            {purchase.soulName ?? formatAddress(purchase.soulOnChainId)}
          </div>
          <div className="mt-1 text-xs text-muted">
            TX {formatAddress(purchase.txDigest)}
            {purchase.paidAtomic && <> · List price {formatAtomicAmountForDisplay(purchase.paidAtomic)}</>}
          </div>
        </div>
        <div className="text-xs text-muted">
          {formatChainTimestamp(purchase.createdAtMs)}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

const GRANT_STATUS_FILTERS = ['all', 'active', 'expired', 'revoked', 'superseded', 'invalidated', 'unavailable'] as const satisfies readonly ('all' | 'unavailable' | SoulGrantStatus)[]
type GrantStatusFilter = (typeof GRANT_STATUS_FILTERS)[number]

function PortfolioStrip({ data }: { data: NonNullable<ReturnType<typeof useMySouls>['data']> }) {
  // Must track the same active sale set as the Listings tab (listed + floor-violation Souls,
  // plus listed collection caps). Otherwise a seller with only a listed collection cap sees
  // "0 listed / —" while the Listings tab shows an active sale.
  const { listedValueAtomic, listedCount, listedComplete, effectiveGrantCount, ownedComplete, belowFloorCount } = data.totals

  const items = [
    {
      label: 'Souls',
      value: data.coverage.owned === 'UNSCANNED' ? '—' : `${data.owned.length}${ownedComplete ? '' : '+'}`,
      hint: 'Current holdings',
    },
    {
      label: 'Collection rights',
      value: data.coverage.collections === 'UNSCANNED' ? '—' : `${data.collections.filter(row => row.currentHolderAddress === data.owner).length}${data.coverage.collections === 'COMPLETE' ? '' : '+'}`,
      hint: 'Held by this wallet',
    },
    {
      label: 'Listed value',
      value: listedValueAtomic !== null ? formatAtomicAmountForDisplay(listedValueAtomic) : '—',
      hint: `${listedCount}${listedComplete ? '' : '+'} listed${listedComplete ? '' : ' · partial'}`,
    },
    {
      label: 'Active grants',
      value: `${effectiveGrantCount}${ownedComplete ? '' : '+'}`,
      hint: `${data.owned.length}${ownedComplete ? '' : '+'} Souls · effective at read`,
    },
    {
      label: 'Below-floor listings',
      value: `${belowFloorCount}${ownedComplete ? '' : '+'}`,
      hint: belowFloorCount > 0 ? 'price review needed' : ownedComplete ? 'none observed' : 'scan incomplete',
    },
  ]

  return (
    <div className="mb-5 grid grid-cols-2 gap-2.5 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          data-portfolio-stat={item.label}
          className="min-w-0 rounded-xl border border-border bg-card p-3"
        >
          <div className="break-words text-xl font-bold leading-tight text-[var(--ui-brand-text)] sm:text-2xl">
            {item.value}
          </div>
          <p className="mt-1 text-xs text-muted">{item.label}</p>
          <p className="mt-1 text-[11px] text-muted">{item.hint}</p>
        </div>
      ))}
    </div>
  )
}

function downloadGrantsCsv(grants: readonly ChainSoulGrantActivity[]) {
  if (typeof window === 'undefined') return
  const csv = soulActivityGrantsCsv(grants)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `soulidity-grants-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function PortfolioScanStatus({ portfolio }: { portfolio: ReturnType<typeof useMySouls> }) {
  const labels: Record<MySoulsSection, string> = { owned: 'Owned Souls', collections: 'Collection rights', activity: 'Activity history' }
  return <section aria-label="Portfolio scan" className="mb-5 space-y-3 rounded-xl border border-border bg-card2 p-4 text-xs">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="font-semibold">Wallet portfolio · verified reads</p>
      <button type="button" className={buttonStyles({ variant: 'outline', size: 'sm' })}
        onClick={() => void portfolio.refresh().catch(() => {})}>Refresh portfolio</button>
    </div>
    <p className="text-muted">Ownership, Collection rights and history are read independently and may change during the scan. Partial counts are marked +.</p>
    {portfolio.error && <p role="alert" className="break-words text-danger">{portfolio.error.message}</p>}
    {portfolio.isLoading && <p role="status">Starting wallet portfolio readers…</p>}
    {portfolio.progress && <div className="grid gap-3 md:grid-cols-3">
      {(Object.keys(labels) as MySoulsSection[]).map(section => {
        const progress: MySoulsProgress = portfolio.progress![section]
        const complete = progress.status === 'COMPLETE', limited = progress.status === 'LIMIT_REACHED'
        return <div key={section} className="space-y-2 rounded-lg border border-border p-3" data-portfolio-source={section}>
          <p className="font-semibold">{labels[section]}</p>
          <p role="status" className="text-muted">{progress.busy ? 'Scanning' : complete ? 'Scan complete' : limited ? 'Read limit reached · incomplete' : progress.error ? 'Scan unavailable · retained results' : 'Paused · incomplete'} · {progress.pages} pages</p>
          {progress.stage && <p className="break-words text-muted">{progress.stage}</p>}
          {progress.checkpoint && <p className="text-muted">Index checkpoint {progress.checkpoint}</p>}
          {progress.error && <p role="alert" className="break-words text-danger">{progress.error}</p>}
          {limited && <p className="text-muted">The bounded reader stopped before full coverage. These results are not a complete portfolio.</p>}
          {progress.busy ? <button type="button" className={buttonStyles({ variant: 'outline', size: 'sm' })}
            onClick={() => portfolio.pause(section)}>Pause {labels[section]}</button>
            : !complete && !limited && <button type="button" className={buttonStyles({ variant: 'outline', size: 'sm' })}
              onClick={() => void portfolio.resume(section).catch(() => {})}>{progress.error ? 'Retry' : 'Continue'} {labels[section]}</button>}
        </div>
      })}
    </div>}
  </section>
}

function HistoricalSoulHoldings() {
  const portfolio = useMySouls('legacy')
  const progress = portfolio.progress?.owned
  return <section aria-label="Historical Souls" className="mb-6 rounded-xl border border-border p-4">
    <h2 className="text-sm font-semibold">Historical Souls</h2>
    <p className="my-2 text-sm text-muted">Souls held under the original release. Open them with their original IDs.</p>
    {portfolio.isLoading && <p role="status" className="text-sm text-muted">Reading historical holdings…</p>}
    {(portfolio.error || progress?.error) && <p role="alert" className="text-sm text-danger">
      {portfolio.error?.message ?? progress?.error}
    </p>}
    {progress?.status === 'LIMIT_REACHED' && <p className="text-sm text-muted">Historical scan reached its limit. More holdings may exist.</p>}
    {progress?.status === 'COMPLETE' && portfolio.data?.owned.length === 0 &&
      <p className="text-sm text-muted">No historical Souls are currently held by this wallet.</p>}
    <ul className="space-y-2">{portfolio.data?.owned.map(soul => <li key={soul.onChainId}>
      <Link href={`/souls/${encodeURIComponent(soul.onChainId)}`} className="text-sm text-action-label">{soul.name}</Link>
      <span className="ml-2 font-mono text-xs text-muted">{formatAddress(soul.onChainId)}</span>
    </li>)}</ul>
    <button type="button" disabled={portfolio.isFetching} className="mt-2 text-sm text-action-label"
      onClick={() => void portfolio.refresh().catch(() => {})}>Refresh historical holdings</button>
  </section>
}

function CheckSelectedSoul({ soulId, wallet, refresh }: { soulId: string; wallet: string; refresh: () => Promise<unknown> }) {
  const lookup = useSoulDetail(soulId, 'optional')
  const detail = !lookup.isError && !lookup.isFetching
    && lookup.data?.onChainId === soulId && lookup.data.viewerAddress === wallet ? lookup.data : null
  const isHeld = detail?.isOwner && detail.currentOwnerAddress === wallet
  const href = '/souls/' + soulId
  return <section aria-label="Selected Soul" className="mb-4 space-y-2 rounded-xl border border-purple/30 bg-card p-4">
    <h3 className="font-semibold">{detail?.name ?? 'Selected Soul'}</h3>
    <p className="break-all font-mono text-xs text-muted">Soul ID {soulId}</p>
    <p role="status" className="text-sm text-muted">{isHeld
      ? 'Ownership verified directly. You can manage this Soul while the portfolio catches up.'
      : detail ? 'The connected wallet does not currently hold this Soul.'
      : lookup.isError ? 'Could not verify this Soul yet. Check the original ID again.'
      : 'Checking this exact Soul on Sui…'}</p>
    <div className="flex flex-wrap gap-2">
      <Link href={href} className={buttonStyles({ variant: isHeld ? 'primary' : 'outline', size: 'sm' })}>
        {isHeld ? 'Manage' : 'View Soul'}
      </Link>
      <button type="button" disabled={lookup.isFetching} onClick={() => {
        void lookup.refetch()
        void refresh().catch(() => {})
      }} className={buttonStyles({ variant: 'outline', size: 'sm' })}>Check again</button>
    </div>
  </section>
}

export default function MySoulsPage() {
  return <Suspense fallback={<PageContainer><p role="status">Loading My Souls…</p></PageContainer>}>
    <MySoulsPortfolio />
  </Suspense>
}

function MySoulsPortfolio() {
  const search = useSearchParams()
  const focusSoul = readObjectId(search?.get('soul') ?? null)
  const creatingWallet = readObjectId(search?.get('wallet') ?? null)
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    !focusSoul && search?.get('tab') === 'collections' ? 'collections' : 'owned')
  const [grantSelection, setGrantSelection] = useState<{ identity: string; soulId: string } | null>(null)
  const [collectionSelection, setCollectionSelection] = useState<{ identity: string; collectionId: string; type: CollectionAction } | null>(null)
  const [activeGrantsOnly, setActiveGrantsOnly] = useState(false)
  const [grantStatusFilter, setGrantStatusFilter] = useState<GrantStatusFilter>('all')
  const login = useLogin()
  const portfolio = useMySouls(), { data: myData, isLoading } = portfolio
  const focusedHolding = myData?.owned.find(soul => soul.onChainId === focusSoul && soul.currentOwnerAddress === portfolio.owner)
  const showHistorical = Boolean(process.env.NEXT_PUBLIC_SOULIDITY_LEGACY_READ_TARGET_JSON
    && process.env.NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID !== LEGACY_SOUL_PACKAGE)
  const identity = useRef(portfolio.identityKey)
  useLayoutEffect(() => { identity.current = portfolio.identityKey }, [portfolio.identityKey])
  const batchScope = `${portfolio.owner ?? ''}:${portfolio.identityKey}`
  const batchIdentity = useRef(batchScope)
  useLayoutEffect(() => { batchIdentity.current = batchScope }, [batchScope])
  const [batchState,setBatchState] = useState<{scope:string;rows:NativeBatchSelection[]}>({scope:batchScope,rows:[]})
  // Clear on every identity transition, including A → B → A, never on filtering
  // or progressive portfolio pages. A fresh wallet cannot inherit a draft.
  if(batchState.scope!==batchScope)setBatchState({scope:batchScope,rows:[]})
  const batchRows=batchState.scope===batchScope?batchState.rows:[]
  const changeBatch=(rows:NativeBatchSelection[])=>setBatchState(previous=>previous.scope===batchScope?{scope:batchScope,rows}:previous)
  const [equipmentVisible,setEquipmentVisible]=useState<{scope:string;ids:string[]}>({scope:batchScope,ids:[]})
  const changeEquipmentVisible=useCallback((ids:string[])=>{if(batchIdentity.current===batchScope)setEquipmentVisible(previous=>
    previous.scope===batchScope&&previous.ids.join(',')===ids.join(',')?previous:{scope:batchScope,ids})},[batchScope])
  const visibleBatchIds = [
    ...(activeTab === 'owned' ? (myData?.owned ?? []).filter(soul => soul === focusedHolding || !activeGrantsOnly || BigInt(soul.effectiveGrantCount) > 0n).map(soul => soul.onChainId) : []),
    ...((activeTab === 'components' || activeTab === 'owned') && equipmentVisible.scope === batchScope ? equipmentVisible.ids : []),
  ]
  const batchPanel=<NativeBatchListingPanel key="native-batch-listing" owner={portfolio.owner} identityKey={portfolio.identityKey}
    selection={batchRows} visibleIds={visibleBatchIds} onChange={changeBatch}/>
  const bookmarks = usePrivateBookmarks()
  const bookmarkRows = useBookmarkRows(activeTab === 'bookmarks')

  if (!portfolio.connected) {
    return (
      <PageContainer size="portfolio">
        <SectionHeader heading="h1" label="Asset Portfolio" title="My Souls" />
        <EmptyState
          icon={'\uD83E\uDEAA'}
          label="Sign in to load your Soulidity portfolio"
          sublabel={creatingWallet
            ? `Connect the wallet from your creation receipt (${formatAddress(creatingWallet)}) to check this Soul.`
            : 'Connect your wallet to read held Souls, Collection rights and verified activity from the chain.'}
          actionLabel="Sign In"
          onAction={login}
        />
        {focusSoul && <Link href={'/souls/' + focusSoul} className={buttonStyles({ variant: 'outline' })}>View Soul</Link>}
        <details key="portfolio-tools" className="mt-4 rounded-xl border border-border px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold">Portfolio tools</summary>
          <div className="mt-4"><OpenSoulById /></div>
          {batchPanel}
        </details>
      </PageContainer>
    )
  }

  const listings = myData?.owned.filter((s) => s.listingStatus === 'listed' || s.listingStatus === 'floor-violation') ?? []
  const listedCollections = myData?.collections.filter((c) => c.isViewerListing) ?? []
  const grantModalSoul = grantSelection?.identity === portfolio.identityKey
    ? myData?.owned.find(soul => soul.onChainId === grantSelection.soulId) ?? null : null
  const selectedCollection = collectionSelection?.identity === portfolio.identityKey
    ? myData?.collections.find(collection => collection.collectionId === collectionSelection.collectionId && collection.currentHolderAddress === portfolio.owner) ?? null : null
  const collectionSubject = selectedCollection ? { onChainId: selectedCollection.collectionId, name: selectedCollection.name,
    listedPriceAtomic: selectedCollection.priceAtomic, listingObjectOnChainId: selectedCollection.listingId } : null
  const selectGrant = (soul: PortfolioSoul) => setGrantSelection({ identity: portfolio.identityKey, soulId: soul.onChainId })
  const closeCollection = () => {
    if (identity.current !== portfolio.identityKey) return
    setCollectionSelection(null); void portfolio.refresh().catch(() => {})
  }
  const bookmarksCount = bookmarks.entries?.length ?? null

  const tabsWithCounts = tabs.map((tab) => {
    const count = tab.id === 'owned'
      ? myData?.coverage.owned === 'UNSCANNED' ? null : myData?.owned.length ?? null
      : tab.id === 'collections'
        ? myData?.coverage.collections === 'UNSCANNED' ? null : myData?.collections.length ?? null
        : tab.id === 'listings'
          ? myData?.totals.listedCount ?? null
          : tab.id === 'bookmarks'
            ? bookmarksCount
            : null
    const partial = tab.id === 'owned' ? myData?.coverage.owned !== 'COMPLETE'
      : tab.id === 'collections' ? myData?.coverage.collections !== 'COMPLETE'
        : tab.id === 'listings' ? !myData?.totals.listedComplete : false
    return { id: tab.id, label: count != null ? `${tab.label} (${count}${partial ? '+' : ''})` : tab.label }
  })

  return (
    <PageContainer size="portfolio">
      <SectionHeader
        heading="h1"
        label="Asset Portfolio"
        title="My Souls"
        subtitle="Manage your Souls, Collection rights, Components and private bookmarks."
        action={
          <div className="flex flex-wrap items-center gap-2">
            {portfolio.owner && <span title={portfolio.owner} className="rounded-lg border border-border px-3 py-2 font-mono text-xs text-muted">
              Wallet {formatAddress(portfolio.owner)}
            </span>}
            <Link href="/create" className={buttonStyles({ variant: 'primary' })}>
              + Create Soul
            </Link>
          </div>
        }
      />

      {myData && <PortfolioStrip data={myData} />}
      <nav aria-label="Asset categories" className="ph-no-capture hide-scrollbar mb-6 flex overflow-x-auto border-b border-border">
        {tabsWithCounts.map(tab => <button key={tab.id} type="button" aria-pressed={tab.id === activeTab}
          onClick={() => setActiveTab(tab.id)} className={'shrink-0 border-b-2 px-4 py-3 text-sm sm:px-5 ' + (tab.id === activeTab
            ? 'border-purple font-semibold text-action-label' : 'border-transparent text-muted hover:text-foreground')}>
          {tab.label}
        </button>)}
      </nav>

      {focusSoul && activeTab === 'owned' && !focusedHolding && portfolio.owner &&
        (creatingWallet && creatingWallet !== portfolio.owner
          ? <section aria-label="Selected Soul wallet" className="mb-4 space-y-2 rounded-xl border border-purple/30 bg-card p-4">
              <h3 className="font-semibold">Connect the creating wallet</h3>
              <p className="text-sm text-muted">This receipt points to wallet {formatAddress(creatingWallet)}. You are viewing {formatAddress(portfolio.owner)}.</p>
              <p className="break-all font-mono text-xs text-muted">Soul ID {focusSoul}</p>
              <Link href={'/souls/' + focusSoul} className={buttonStyles({ variant: 'outline', size: 'sm' })}>View Soul</Link>
            </section>
          : <CheckSelectedSoul key={`${portfolio.owner}:${focusSoul}`} soulId={focusSoul} wallet={portfolio.owner} refresh={portfolio.refresh} />)}

      {isLoading && (
        <div className="grid gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-[120px] rounded-xl bg-card animate-pulse" />
          ))}
        </div>
      )}

      {myData && activeTab === 'owned' && (() => {
        if (myData.owned.length === 0) {
          return myData.coverage.owned === 'COMPLETE'
            ? <EmptyState icon={'\uD83E\uDEE5'} label={showHistorical ? "No current-release Souls yet" : "No owned Souls yet"} sublabel="Purchased or freshly minted Souls will appear here." />
            : <p className="text-sm text-muted">No verified owned Souls to display yet. The owned scan is incomplete.</p>
        }
        const otherHoldings = myData.owned.filter(soul => soul !== focusedHolding)
        const filteredOwned = activeGrantsOnly
          ? otherHoldings.filter((s) => BigInt(s.effectiveGrantCount) > 0n)
          : otherHoldings
        const holdings = focusedHolding ? [focusedHolding, ...filteredOwned] : filteredOwned
        return (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold">Souls you hold</h2>
              <div className="flex flex-wrap gap-2">
              <button type="button" disabled={portfolio.isFetching} className="px-2 text-xs text-muted hover:text-foreground"
                onClick={() => void portfolio.refresh().catch(() => {})}>↻ Refresh</button>
              <button
                type="button"
                onClick={() => setActiveGrantsOnly((v) => !v)}
                className={
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ' +
                  (activeGrantsOnly
                    ? 'border-purple bg-purple/12 text-action-label'
                    : 'border-border bg-transparent text-muted hover:border-purple hover:text-action-label')
                }
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                Active grants only
                {activeGrantsOnly && (
                  <span className="ml-1 rounded-full bg-purple/20 px-1.5 py-0.5 text-[10px] font-bold">
                    {myData.owned.filter((s) => BigInt(s.effectiveGrantCount) > 0n).length}
                  </span>
                )}
              </button>
              </div>
            </div>
            {holdings.length > 0 ? (
              <div className="flex flex-col gap-3">
                {holdings.map((soul) => <SoulCard key={soul.onChainId} soul={soul} fromCreation={soul === focusedHolding}
                  batch={!soul.marketUnavailable&&soul.provenanceKind==='animacraft'&&soul.chainListingStatus==='HELD'&&soul.listingStatus==='unlisted'
                    &&soul.currentOwnerAddress===portfolio.owner?{
                      selected:batchRows.some(row=>batchSelectionId(row)===soul.onChainId),
                      disabled:batchRows.length>=MAX_MARKET_BATCH_LIST_ROWS&&!batchRows.some(row=>batchSelectionId(row)===soul.onChainId),
                      toggle:()=>changeBatch(batchRows.some(row=>batchSelectionId(row)===soul.onChainId)
                        ?batchRows.filter(row=>batchSelectionId(row)!==soul.onChainId)
                        :batchRows.length<MAX_MARKET_BATCH_LIST_ROWS?[...batchRows,{soulId:soul.onChainId,stateId:soul.stateOnChainId,name:soul.name,price:''}]:batchRows),
                    }:undefined}/>)}
              </div>
            ) : (
              <EmptyState
                icon={'\uD83D\uDD10'}
                label="No Souls match the active grants filter"
                sublabel={myData.coverage.owned === 'COMPLETE' ? 'None of your observed owned Souls have effective grants at read time.' : 'No matches in the verified pages so far. The owned scan is incomplete.'}
                actionLabel="Show all Souls"
                onAction={() => setActiveGrantsOnly(false)}
              />
            )}
          </>
        )
      })()}

      {myData && activeTab === 'collections' && (
        myData.collections.length > 0 ? (
          <CollectionSection collections={myData.collections} viewerAddress={portfolio.owner!} identityKey={portfolio.identityKey} />
        ) : (
          myData.coverage.collections === 'COMPLETE'
            ? <EmptyState icon={'\uD83D\uDCE6'} label="No collection rights yet" sublabel="Created, held and previously sold Collection rights will show here." />
            : <p className="text-sm text-muted">No verified Collection rights to display yet. The Collection scan is incomplete.</p>
        )
      )}

      {myData && activeTab === 'listings' && (
        listings.length > 0 || listedCollections.length > 0 ? (
          <div className="space-y-6">
            {listings.length > 0 && (
              <>
                <p className="text-[11px] font-bold text-muted uppercase tracking-[0.08em]">
                  Souls listed for sale
                </p>
                <div className="flex flex-col gap-3">
                  {listings.map((soul) => <SoulCard key={soul.onChainId} soul={soul} />)}
                </div>
              </>
            )}
            {listedCollections.length > 0 && (
              <>
                <p className="text-[11px] font-bold text-muted uppercase tracking-[0.08em]">
                  Soul Collections listed for sale
                </p>
                <div className="flex flex-col gap-3">
                  {listedCollections.map((c) => <ListedCollectionCard key={c.collectionId} collection={c}
                    onAction={type => setCollectionSelection({ identity: portfolio.identityKey, collectionId: c.collectionId, type })} />)}
                </div>
              </>
            )}
          </div>
        ) : (
          myData.totals.listedComplete
            ? <EmptyState icon={'\uD83C\uDFF7\uFE0F'} label="No active listings" sublabel="List a Soul or Collection right for sale and it will appear here." />
            : <p className="text-sm text-muted">No verified listings to display yet. Ownership or Collection listing coverage is incomplete.</p>
        )
      )}

      {myData && activeTab === 'activity' && (() => {
        const purchases = myData.purchases ?? []
        if (purchases.length === 0 && myData.grants.length === 0) {
          return myData.coverage.activity === 'COMPLETE'
            ? <EmptyState icon={'\uD83D\uDD10'} label="No activity yet" sublabel="Grant records and purchases will appear here." />
            : <p className="text-sm text-muted">No verified activity to display yet. The history scan is incomplete.</p>
        }
        const filteredGrants = grantStatusFilter === 'all'
          ? myData.grants
          : myData.grants.filter((g) => (g.status ?? 'unavailable') === grantStatusFilter)
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {GRANT_STATUS_FILTERS.map((status) => {
                  const count = status === 'all'
                    ? myData.grants.length
                    : myData.grants.filter((g) => (g.status ?? 'unavailable') === status).length
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setGrantStatusFilter(status)}
                      className={
                        'rounded-full border px-3 py-1 text-[11px] font-semibold capitalize transition-colors ' +
                        (grantStatusFilter === status
                          ? 'border-purple bg-purple/12 text-action-label'
                          : 'border-border bg-transparent text-muted hover:border-purple hover:text-action-label')
                      }
                    >
                      {status} <span className="ml-0.5 font-mono opacity-70">{count}</span>
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => downloadGrantsCsv(filteredGrants)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 py-1.5 text-[11px] font-semibold text-muted transition-colors hover:border-purple hover:text-action-label"
                title="Download CSV of filtered grants"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2.5v8m0 0L5 7.5m3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
                Export CSV
              </button>
            </div>
            {purchases.length > 0 && (
              <div className="flex flex-col gap-3">
                {purchases.map((purchase) => <PurchaseActivityRow key={purchase.id} purchase={purchase} />)}
              </div>
            )}
            {filteredGrants.length > 0 ? (
              <div className="flex flex-col gap-3">
                {filteredGrants.map((grant) => <GrantRow key={grant.id} grant={grant} />)}
              </div>
            ) : myData.grants.length > 0 ? (
              <EmptyState
                icon={'\uD83D\uDD10'}
                label={`No ${grantStatusFilter} grants`}
                sublabel="Try a different status filter to see more grant records."
                actionLabel="Show all grants"
                onAction={() => setGrantStatusFilter('all')}
              />
            ) : (
              <p className="text-xs text-muted">Grant records will appear here after an authorization is issued.</p>
            )}
          </div>
        )
      })()}

      {activeTab === 'bookmarks' && (
        <div className="ph-no-capture space-y-4">
          <PrivateBookmarkControls />
          {bookmarks.entries !== null && <>
            {bookmarks.entries.length === 0 ? <EmptyState icon={'\uD83D\uDD16'} label="No bookmarks yet"
              sublabel="Bookmark Souls from the marketplace to save them here." /> : <>
              <p className="text-[11px] font-bold text-muted uppercase tracking-[0.08em]">Bookmarked Souls ({bookmarks.entries.length})</p>
              {bookmarkRows.loading && <p role="status" className="text-sm text-muted">Loading public Soul information…</p>}
              {bookmarkRows.error && <div role="alert" className="space-y-2 text-sm text-warning-text">
                <p>{bookmarkRows.error} Your private bookmark entries are retained.</p>
                <button type="button" onClick={() => void bookmarkRows.refresh()} disabled={bookmarkRows.loading}
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}>Retry bookmark page</button>
              </div>}
              {bookmarkRows.page?.partial && <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <span>Some Soul details are unavailable. You can still open or remove these bookmarks.</span>
                <button type="button" onClick={() => void bookmarkRows.retryFailed()} disabled={bookmarkRows.loading}
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}>Retry unavailable Souls</button>
              </div>}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bookmarkRows.page?.rows.map(row => <div key={row.soulId}
                  className="overflow-hidden rounded-xl border border-border bg-card hover:border-purple transition">
                  {row.status === 'AVAILABLE' ? <Link href={`/souls/${encodeURIComponent(row.soulId)}`} className="block">
                    <SoulCoverImage soul={row.detail} imageUrl={row.detail.imageUrl} className="aspect-[4/5]" fallback={<span className="text-3xl">🤖</span>} />
                    <div className="p-3 space-y-1.5">
                      <div className="text-sm font-bold text-foreground truncate">{row.detail.name}</div>
                      <div className="text-xs text-muted line-clamp-2 leading-relaxed">{row.detail.description}</div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] uppercase text-muted tracking-wide">{row.detail.tags[0] ?? 'Soul'}</span>
                        <span className="text-xs font-bold text-gold">{row.detail.listedPriceAtomic
                          ? formatAtomicAmountForDisplay(row.detail.listedPriceAtomic) : 'Not listed'}</span>
                      </div>
                    </div>
                  </Link> : <div className="space-y-2 p-3 text-sm">
                    <p className="font-semibold">Soul information unavailable</p>
                    <p className="break-all font-mono text-xs text-muted">{row.soulId}</p>
                    <p className="text-xs text-muted">{row.error}</p>
                    <Link href={`/souls/${encodeURIComponent(row.soulId)}`} className="text-value-text underline">Open Soul</Link>
                  </div>}
                  <div className="border-t border-border p-3">
                    <button type="button" aria-label={`Remove bookmark ${row.soulId}`}
                      disabled={bookmarks.busy || bookmarks.loading || bookmarks.pending || !bookmarks.writesEnabled}
                      onClick={() => void bookmarks.setBookmark(row.soulId, false).catch(() => {})}
                      className={buttonStyles({ variant: 'outline', size: 'sm' })}>Remove bookmark</button>
                  </div>
                </div>)}
              </div>
              {bookmarkRows.page && <nav aria-label="Bookmark pages" className="flex flex-wrap items-center gap-3 text-sm">
                <button type="button" disabled={bookmarkRows.loading || !bookmarkRows.page.hasPrevious}
                  onClick={() => void bookmarkRows.previous()} className={buttonStyles({ variant: 'outline', size: 'sm' })}>Previous bookmarks</button>
                <span>Page {bookmarkRows.page.page + 1} of {bookmarkRows.page.pageCount}</span>
                <button type="button" disabled={bookmarkRows.loading || !bookmarkRows.page.hasNext}
                  onClick={() => void bookmarkRows.next()} className={buttonStyles({ variant: 'outline', size: 'sm' })}>Next bookmarks</button>
              </nav>}
            </>}
          </>}
        </div>
      )}

      {activeTab === 'owned' && showHistorical && <div className="mt-6"><HistoricalSoulHoldings /></div>}
      {(activeTab === 'owned' || activeTab === 'components') && portfolio.owner && <details className="mt-6 rounded-xl border border-border px-4 py-3" open={activeTab === 'components' ? true : undefined}>
        <summary className="cursor-pointer text-sm font-semibold">Wallet components</summary>
        <OwnedEquipmentSelection key={batchScope} owner={portfolio.owner} identityKey={portfolio.identityKey}
          selection={batchRows} onChange={changeBatch} onVisibleIds={changeEquipmentVisible} />
      </details>}
      <details key="portfolio-tools" className="mt-4 rounded-xl border border-border px-4 py-3" open={batchRows.length > 0 ? true : undefined}>
        <summary className="cursor-pointer text-sm font-semibold">Portfolio tools</summary>
        <div className="mt-4 space-y-3">
          <Link href="/profile" className={buttonStyles({ variant: 'outline', size: 'sm' })}>Edit Public Profile</Link>
          <OpenSoulById />
          {activeTab === 'owned' && myData && myData.owned.length > 0 && <section aria-label="Access grants" className="space-y-2 rounded-xl border border-border p-3">
            <h3 className="text-sm font-semibold">Access grants</h3>
            {myData.owned.filter(soul => !activeGrantsOnly || BigInt(soul.effectiveGrantCount) > 0n).map(soul => <div key={soul.onChainId}
              className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-xs text-muted">
              <p>{soul.name}{soul.activeGrantDetails[0] && <> · Authorized {formatChainTimestamp(soul.activeGrantDetails[0].createdAtMs)}</>}</p>
              <button type="button" className={buttonStyles({ variant: 'outline', size: 'sm' })} onClick={() => selectGrant(soul)}>
                {BigInt(soul.effectiveGrantCount) > 0n ? 'Manage Grant' : 'Grant Access'}
              </button>
            </div>)}
          </section>}
          {activeTab !== 'bookmarks' && <PortfolioScanStatus portfolio={portfolio} />}
        </div>
        {batchPanel}
      </details>

      {grantModalSoul && (
        <GrantModal
          key={`${portfolio.identityKey}:${grantModalSoul.onChainId}`}
          soul={grantModalSoul}
          open
          onClose={() => { if (identity.current === portfolio.identityKey) setGrantSelection(null) }}
        />
      )}
      {collectionSubject && collectionSelection?.type === 'list' && <ListCollectionModal key={`${portfolio.identityKey}:${collectionSubject.onChainId}`} collection={collectionSubject} open onClose={closeCollection} />}
      {collectionSubject && collectionSelection?.type === 'edit-price' && <EditCollectionPriceModal key={`${portfolio.identityKey}:${collectionSubject.onChainId}`} collection={collectionSubject} open onClose={closeCollection} />}
      {collectionSubject && collectionSelection?.type === 'delist' && <DelistCollectionModal key={`${portfolio.identityKey}:${collectionSubject.onChainId}`} collection={collectionSubject} open onClose={closeCollection} />}
    </PageContainer>
  )
}
