'use client'

import { useId } from 'react'
import Link from 'next/link'
import { Select } from '@/components/ui/input'

export interface SoulPackTargetOption {
  soulId: string
  name: string
  owner: string
  ownershipEpoch: string
  compatible: boolean
  verification?: 'unverified' | 'verified'
  compatibilityReason: string | null
  passId: string | null
}

/** Choices are verified Soul reads. The purchase controller must re-read the
 * selected Soul and its unique Pass field immediately before preparation. */
export function SoulPackTargetSelector({ wallet, options, selectedSoulId, loading, complete, error, busy, onSelect, onRefresh }: {
  wallet: string | null
  options: readonly SoulPackTargetOption[]
  selectedSoulId: string | null
  loading: boolean
  complete: boolean
  error: string | null
  busy: boolean
  onSelect: (soulId: string | null) => void
  onRefresh: () => void
}) {
  const selectId = useId()
  const owned = wallet ? options.filter(option => option.owner === wallet) : []
  const eligible = owned.filter(option => option.compatible || option.verification === 'unverified')
  const selected = eligible.find(option => option.soulId === selectedSoulId)
  return <section aria-label="Pack target Soul" className="space-y-3 rounded-xl border border-border bg-card2 p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <label htmlFor={selectId} className="text-sm font-semibold">Choose your Soul</label>
      <button type="button" className="text-xs text-tech-text underline disabled:opacity-50" disabled={busy || loading || !wallet} onClick={onRefresh}>Refresh Souls</button>
    </div>
    {!wallet ? <p className="text-sm text-muted">Connect the wallet that holds the Soul you want to use this Pack with.</p>
      : <>
        <Select id={selectId} value={selected?.soulId ?? ''} disabled={busy || loading || eligible.length === 0}
          onChange={event => onSelect(event.target.value || null)}>
          <option value="">Select a compatible Soul</option>
          {eligible.map(option => <option key={option.soulId} value={option.soulId}>{option.name || 'Soul'} · {option.soulId.slice(0, 8)}…{option.soulId.slice(-6)}{option.verification === 'unverified' ? ' · Check compatibility' : option.passId ? ' · Pack available' : ''}</option>)}
        </Select>
        {loading && <p role="status" className="text-xs text-muted">Checking current ownership and compatibility…</p>}
        {error && <p role="alert" className="text-xs text-danger">{error}</p>}
        {!loading && !error && eligible.length === 0 && <p className="text-sm text-muted">{complete
          ? 'Create or obtain a compatible Soul before buying this Pack.'
          : 'No compatible Soul has been verified in the current results. Continue discovery or refresh.'}</p>}
        {!complete && !loading && <p className="text-xs text-muted">Soul discovery is incomplete.</p>}
        {selected && <div className="space-y-1 text-xs">
          <p className="break-all font-mono">Soul {selected.soulId}</p>
          {selected.verification === 'unverified' ? <p className="text-muted">Choose this Soul to verify its current Maker, Release and Pack entitlement.</p> : selected.passId ? <>
            <p className="font-semibold text-success">Available for this Soul</p>
            <p className="break-all font-mono text-muted">Pass {selected.passId}</p>
            <Link className="inline-flex py-2 text-tech-text underline" href={`/souls/${encodeURIComponent(selected.soulId)}?tab=wardrobe`}>Open Soul wardrobe</Link>
          </> : <p className="text-muted">This purchase applies to the selected Soul. Another Soul requires its own Pass.</p>}
        </div>}
        {owned.some(option => !option.compatible && option.verification !== 'unverified') && <details className="text-xs text-muted">
          <summary className="cursor-pointer">Other Souls in this wallet</summary>
          <ul className="mt-2 space-y-2">{owned.filter(option => !option.compatible && option.verification !== 'unverified').map(option => <li key={option.soulId}>
            <p>{option.name || option.soulId}</p><p>{option.compatibilityReason ?? 'This Soul is incompatible with the Pack’s Maker or Release.'}</p>
          </li>)}</ul>
        </details>}
      </>}
  </section>
}
