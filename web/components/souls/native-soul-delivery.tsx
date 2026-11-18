'use client'

import type { AnimacraftSoulDeliveryManifestV1 } from '@soulidity/sdk'
import Link from 'next/link'

type Admission = { itemId: string; state: 'active' | 'revoked' | 'unavailable' }

/** Both confirmation pages consume the same verified chain manifest. Wallet
 * inventory and preview choices never contribute to this delivery list. */
export function NativeSoulDelivery({ manifest, soulId, stateId, admissions = [],historical=false }: {
  historical?:boolean
  manifest: AnimacraftSoulDeliveryManifestV1 | null
  soulId: string
  stateId: string
  admissions?: readonly Admission[]
}) {
  if (!manifest || manifest.soulId !== soulId || manifest.stateId !== stateId) {
    return <section aria-label="Soul delivery" className="rounded-xl border border-border bg-card2 p-4 text-sm">
      <h3 className="font-semibold">{historical?'Original sale delivery':'Delivery with this Soul'}</h3>
      <p className="mt-2 text-muted" role="status">Refresh to verify this Soul’s wardrobe, Pack passes and current equipment before continuing.</p>
    </section>
  }

  const equipped = manifest.items.filter(item => item.state === 'equipped')
  const stored = manifest.items.filter(item => item.state === 'stored')
  return <section aria-label="Soul delivery" className="space-y-4 rounded-xl border border-border bg-card2 p-4 text-sm">
    <div>
      <h3 className="font-semibold">Delivery with this Soul</h3>
      <p className="mt-1 text-xs text-muted">The permanent wardrobe, purchased Pack passes, stored items and current equipment travel with this Soul.</p>
    </div>
    <dl className="grid min-w-0 gap-2 text-xs">
      <div><dt className="text-muted">Soul</dt><dd className="break-all font-mono">{manifest.soulId}</dd></div>
      <div><dt className="text-muted">Wardrobe</dt><dd className="break-all font-mono">{manifest.wardrobeId}</dd></div>
      <div><dt className="text-muted">Wardrobe revision</dt><dd className="font-mono">{manifest.wardrobeRevision}</dd></div>
    </dl>
    <div>
      <h4 className="font-semibold">Purchased Packs · {manifest.passes.length}</h4>
      {manifest.passes.length === 0 ? <p className="mt-1 text-xs text-muted">No purchased Pack passes in this delivery.</p>
        : <ul className="mt-2 space-y-2">{manifest.passes.map(pass => <li key={pass.passId} className="min-w-0 text-xs">
          <Link className="break-all text-tech-text underline" href={`/packs/${encodeURIComponent(pass.releaseId)}?soul=${encodeURIComponent(soulId)}`}>Pack {pass.releaseId}</Link>
          <p className="break-all font-mono text-muted">Pass {pass.passId}</p>
          {pass.gift && <p className="mt-1 break-all">Original gift · {pass.gift.styleKey} · {pass.gift.itemId}<br/>{(() => {
            const item=manifest.items.find(i=>i.itemId===pass.gift!.itemId)
            return item ? item.state==='stored'?'Included in wardrobe storage':'Included in the worn outfit'
              :'Outside this wardrobe · excluded from this delivery'
          })()}</p>}
        </li>)}</ul>}
    </div>
    <div>
      <h4 className="font-semibold">Current selections · {manifest.selections.length}</h4>
      {manifest.selections.length === 0 ? <p className="mt-1 text-xs text-muted">None</p>
        : <ul className="mt-2 space-y-2">{manifest.selections.map(selection => <li key={selection.selectionIndex} className="min-w-0 text-xs">
          <p>Slot {selection.selectionIndex} · {selection.sourceClass === 1 ? 'Pack' : selection.sourceClass === 2 ? 'External item' : 'Maker content'}</p>
          <p className="break-all font-mono text-muted">{selection.accessSubject}</p>
        </li>)}</ul>}
    </div>
    {([{ label: 'Currently equipped', rows: equipped }, { label: 'Stored in wardrobe', rows: stored }] as const).map(group => <div key={group.label}>
      <h4 className="font-semibold">{group.label} · {group.rows.length}</h4>
      {group.rows.length === 0 ? <p className="mt-1 text-xs text-muted">None</p> : <ul className="mt-2 space-y-2">{group.rows.map(item => {
        const admission = admissions.find(row => row.itemId === item.itemId)
        return <li key={item.itemId} className="min-w-0 rounded-lg border border-border p-2 text-xs">
          <p className="break-all font-mono">{item.itemId}</p>
          <p className="mt-1 text-muted">{item.kind === 'base' ? 'Maker item' : 'External item'}{item.selectionIndex !== null ? ` · Slot ${item.selectionIndex}` : ''}</p>
          {admission?.state === 'revoked' && <p className="mt-1 text-warning">{item.state === 'equipped'
            ? 'Existing wear is preserved. After removal, current admission prevents re-equipping.'
            : 'This item is delivered in storage. Current admission prevents equipping it.'}</p>}
          {admission?.state === 'unavailable' && <p className="mt-1 text-muted">Current admission could not be verified.</p>}
        </li>
      })}</ul>}
    </div>)}
    <details className="text-xs"><summary className="cursor-pointer text-muted">Delivery commitment</summary>
      <p className="mt-2 break-all font-mono">{manifest.deliveryCommitment}</p>
    </details>
    {!historical && <p className="text-xs text-muted">To keep a returnable item, take it back to your wallet before listing. Cancel an existing listing before changing its wardrobe.</p>}
  </section>
}
