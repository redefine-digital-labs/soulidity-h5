'use client'

import { use } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { PageContainer } from '@/components/layout/page-container'
import { Button, buttonStyles } from '@/components/ui/button'
import { SoulPackTargetSelector } from '@/components/souls/soul-pack-target-selector'
import { useSoulPackPurchase } from '@/lib/hooks/use-soul-pack-purchase'
import { formatChainTimestamp } from '@/lib/soulidity/soul-detail-model'

export default function PackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params), search = useSearchParams(), router = useRouter()
  const soulId = search.get('soul'), pack = useSoulPackPurchase(id, soulId)
  const snapshot = pack.pack.data, record = pack.record
  function selectSoul(value: string | null) {
    const query = new URLSearchParams(search)
    if (value) query.set('soul', value)
    else query.delete('soul')
    router.replace(`/packs/${encodeURIComponent(id)}${query.size ? `?${query}` : ''}`, { scroll: false })
  }
  return <PageContainer size="request" className="space-y-5">
    <Link className="text-sm text-muted hover:text-foreground" href="/market?view=packs">← Expansion Packs</Link>
    <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
      <div><p className="text-xs font-semibold uppercase tracking-wider text-tech-text">Expansion Pack</p>
        <h1 className="mt-2 text-2xl font-bold">{snapshot?.release.semantic_pack_id ?? 'Pack'}</h1></div>
      {pack.pack.isPending && <p role="status" className="text-sm text-muted">Reading the verified Pack release…</p>}
      {pack.pack.isError && <p role="alert" className="text-sm text-danger">{pack.pack.error.message}</p>}
      {snapshot && <>
        <p className="break-all font-mono text-xs text-muted">Release {snapshot.release.id}</p>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-muted">Maker</dt><dd className="break-all font-mono text-xs">{snapshot.root.id}</dd></div>
          <div><dt className="text-muted">Maker version</dt><dd>{snapshot.release.root_version}</dd></div>
          <div><dt className="text-muted">Pack price · atomic units</dt><dd className="font-mono">{snapshot.release.access_price_atomic}</dd></div>
          <div><dt className="text-muted">Payment type</dt><dd className="break-all font-mono text-xs">{snapshot.paymentCoinType}</dd></div>
        </dl>
        {snapshot.gift && <p className="break-all text-sm">Includes a transferable Item · {snapshot.gift.style_key}. Product {snapshot.gift.product}. It arrives in the selected Soul’s wardrobe.</p>}
        {snapshot.policy === 'legacy' && <p className="text-sm text-muted">This release uses its existing Pack access policy. A Soul-bound purchase requires the producer’s verified new release.</p>}
        {snapshot.policy === 'soul-bound' && !snapshot.active && <p className="text-sm text-muted">This Pack is currently unavailable for new purchases.</p>}
      </>}
    </section>
    {snapshot && <SoulPackTargetSelector wallet={pack.wallet} options={pack.options} selectedSoulId={soulId}
      loading={pack.portfolio.isLoading || pack.target.isFetching} complete={pack.portfolio.data?.coverage.owned === 'COMPLETE'}
      error={pack.target.error?.message ?? pack.portfolio.error?.message ?? null} busy={pack.busy}
      onSelect={selectSoul} onRefresh={pack.refresh} />}
    {pack.target.data && !pack.target.data.equipmentId && <p className="text-sm text-muted">Open this Soul’s wardrobe and create its persistent equipment before buying a Pack.</p>}
    {pack.target.data?.listed && <p className="text-sm text-muted">Cancel this Soul’s listing before changing its Pack or wardrobe.</p>}
    {snapshot?.policy === 'soul-bound' && snapshot.target.soulPackWritesEnabled !== true && <p className="text-sm text-muted">Soul-bound Pack purchases await the verified production release.</p>}
    {pack.error && <p role="alert" className="text-sm text-danger">{pack.error}</p>}
    {pack.notice && <p role="status" className="text-sm text-muted">{pack.notice}</p>}
    <Button variant="primary" disabled={!pack.canPrepare} onClick={() => void pack.prepare()}>{pack.busy ? 'Checking…' : 'Review Pack purchase'}</Button>
    {record && <section aria-label="Pack transaction review" className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-lg font-semibold">Pack purchase · {record.phase}</h2>
      <dl className="grid gap-3 text-xs">
        {[
          ['Sender', record.plan.wallet], ['Soul', record.plan.soulId], ['Pack release', record.plan.releaseId],
          ['Exact payment · atomic units', record.plan.priceAtomic], ['Payment type', record.plan.paymentCoinType],
          ['Maximum SUI Gas · MIST', record.gasBudgetMist], ['Simulated net SUI Gas · MIST', record.simulatedNetGasMist],
          ['Quote expires · UTC', formatChainTimestamp(record.plan.expiresAtMs) ?? record.plan.expiresAtMs],
          ['Transaction valid through epoch', record.expirationEpoch], ['Transaction digest', record.digest],
        ].map(([label, value]) => <div key={label}><dt className="text-muted">{label}</dt><dd className="break-all font-mono">{value}</dd></div>)}
      </dl>
      <div className="flex flex-wrap gap-2">
        <Button disabled={pack.busy} onClick={() => void pack.check()}>Check original transaction</Button>
        {record.phase === 'PREPARED' && <Button variant="primary" disabled={pack.busy} onClick={() => void pack.sign()}>Sign reviewed purchase</Button>}
        {record.phase === 'SIGNED' && <Button variant="primary" disabled={pack.busy} onClick={() => void pack.submit()}>Submit signed purchase</Button>}
        {['PREPARED', 'SIGNING', 'SIGNED'].includes(record.phase) && <Button disabled={pack.busy} onClick={() => void pack.retire()}>Check expiry and retire</Button>}
        {record.phase === 'SUCCEEDED' && <Link className={buttonStyles({ variant: 'primary' })}
          href={`/souls/${encodeURIComponent(record.plan.soulId)}?tab=wardrobe`}>Open Soul wardrobe</Link>}
      </div>
      {record.plan.gift && <p className="break-all text-sm">Included Item · {record.plan.gift.style_key} · Product {record.plan.gift.product}</p>}
      {record.giftReceipt && <p className="break-all text-sm">Originally issued Item {record.giftReceipt.item} · {record.giftReceipt.style_key}</p>}
      {record.passId && <p className="break-all font-mono text-xs">Pass {record.passId}</p>}
      <details className="text-xs text-muted"><summary className="cursor-pointer">Exact unsigned transaction bytes</summary><p className="mt-2 break-all font-mono">{record.bytes}</p></details>
    </section>}
  </PageContainer>
}
