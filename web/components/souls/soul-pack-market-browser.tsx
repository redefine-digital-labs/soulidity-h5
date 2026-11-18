'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Button, buttonStyles } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { browserSoulPackTargets } from '@/lib/animacraft/browser-soul-pack'
import { createNativeReceiveClient } from '@/lib/animacraft/native-receive'
import { createSoulPackCatalog } from '@/lib/animacraft/soul-pack-catalog'

type Page = Awaited<ReturnType<ReturnType<typeof createSoulPackCatalog>['next']>>
type Scan = { abort: AbortController; read: ReturnType<typeof createSoulPackCatalog>; busy: boolean }

export function SoulPackMarketBrowser() {
  const [page, setPage] = useState<Page | null>(null), [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false), [generation, setGeneration] = useState(0)
  const [releaseId, setReleaseId] = useState('')
  const active = useRef<Scan | null>(null)
  async function next(scan: Scan) {
    if (active.current !== scan || scan.busy || scan.abort.signal.aborted) return
    scan.busy = true; setBusy(true); setError(null)
    try {
      const value = await scan.read.next()
      if (active.current === scan && !scan.abort.signal.aborted) setPage(value)
    } catch (cause) {
      if (active.current === scan && !scan.abort.signal.aborted) setError(cause instanceof Error ? cause.message : 'Pack discovery interrupted.')
    } finally {
      scan.busy = false
      if (active.current === scan && !scan.abort.signal.aborted) setBusy(false)
    }
  }
  useEffect(() => {
    const abort = new AbortController()
    setPage(null); setError(null)
    try {
      const endpoint = process.env.NEXT_PUBLIC_SUI_GRAPHQL_URL
      if (!endpoint) throw new Error('Public Pack discovery is unavailable for this release.')
      const scan: Scan = { abort, busy: false, read: createSoulPackCatalog({ targets: browserSoulPackTargets(), endpoint,
        client: createNativeReceiveClient(abort.signal), signal: abort.signal }) }
      active.current = scan
      void next(scan)
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Pack configuration unavailable.') }
    return () => { abort.abort(); if (active.current?.abort === abort) active.current = null }
  }, [generation])
  const validId = /^0x[0-9a-f]{64}$/.test(releaseId) && !/^0x0+$/.test(releaseId)
  return <section aria-label="Expansion Pack Market" className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-lg font-semibold">Expansion Packs</h2>
        <p className="mt-1 text-sm text-muted">Choose an existing compatible Soul when you open a Pack.</p></div>
      <Button disabled={busy} onClick={() => setGeneration(value => value + 1)}>Refresh Packs</Button>
    </div>
    <form className="flex min-w-0 flex-wrap items-end gap-2 rounded-xl border border-border bg-card2 p-3"
      onSubmit={event => { event.preventDefault(); if (validId) window.location.assign(`/packs/${encodeURIComponent(releaseId)}`) }}>
      <label className="min-w-0 flex-1 text-xs text-muted">Open a Pack by its release ID
        <Input className="mt-1 font-mono text-xs" value={releaseId} onChange={event => setReleaseId(event.target.value.trim())} placeholder="0x…" />
      </label>
      <Button type="submit" disabled={!validId}>Open Pack</Button>
    </form>
    {busy && <p role="status" className="text-sm text-muted">Reading Pack releases from the verified producer adapters…</p>}
    {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    {page && <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">{page.rows.map(pack => <article key={pack.release.id} className="min-w-0 rounded-xl border border-border bg-card p-4">
      <h3 className="break-words font-semibold">{pack.release.semantic_pack_id}</h3>
      <p className="mt-2 break-all font-mono text-xs text-muted">{pack.release.id}</p>
      <p className="mt-3 text-xs text-muted">Maker version {pack.release.root_version} · {pack.policy === 'soul-bound' ? 'Soul-bound Pass' : 'Existing Pack policy'}</p>
      <p className="mt-2 break-all text-sm">{pack.release.access_price_atomic} atomic units</p>
      <p className="mt-1 break-all font-mono text-[11px] text-muted">{pack.paymentCoinType}</p>
      <Link className={buttonStyles({ variant: 'outline', className: 'mt-4' })} href={`/packs/${encodeURIComponent(pack.release.id)}`}>View Pack</Link>
    </article>)}</div>}
    {page?.rows.length === 0 && <p className="text-sm text-muted">{page.complete ? 'No Pack releases are published under the configured producer adapters.' : 'No Pack release has been verified in the current results.'}</p>}
    {page?.limited && <p className="text-xs text-muted">The bounded discovery limit was reached. You can open an exact release ID above.</p>}
    {page && <p className="text-xs text-muted">{page.rows.length} verified Pack releases · {page.complete ? 'Discovery complete' : 'Discovery incomplete'}</p>}
    {(error || page?.hasNext) && <Button disabled={busy || !active.current} onClick={() => { if (active.current) void next(active.current) }}>{error ? 'Retry Pack discovery' : 'Continue Pack discovery'}</Button>}
  </section>
}
