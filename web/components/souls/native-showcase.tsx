'use client'

import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { parseStructTag } from '@mysten/sui/utils'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/input'
import { browserSoulPackTargets } from '@/lib/animacraft/browser-soul-pack'
import { createNativeReceiveClient, type NativeReceiveTarget } from '@/lib/animacraft/native-receive'
import { readNativeShowcase, renderNativeShowcase, type NativeShowcaseQuery } from '@/lib/animacraft/native-showcase'

/** Anonymous rendering has no wallet, signature, decryption or mutation path. */
export function NativeShowcase({ soulId, stateId, target }: { soulId: string; stateId: string; target?: NativeReceiveTarget }) {
  const [styleKey, setStyleKey] = useState<string | null>(null), [styleStart, setStyleStart] = useState(0)
  const [sourceKey, setSourceKey] = useState('maker'), [packCursor, setPackCursor] = useState<string | undefined>()
  const [packStyleCursor, setPackStyleCursor] = useState<string | undefined>()
  const [generation, setGeneration] = useState(0)
  const [image, setImage] = useState<{ scope: string; url?: string; error?: string } | null>(null)
  useEffect(() => {
    setStyleKey(null); setStyleStart(0); setSourceKey('maker'); setPackCursor(undefined); setPackStyleCursor(undefined)
  }, [soulId, stateId])
  const itemId = sourceKey.startsWith('item:') ? sourceKey.slice(5) : undefined
  const passId = sourceKey.startsWith('pack:') ? sourceKey.slice(5) : undefined
  const browse: NativeShowcaseQuery = { styleStart, ...(itemId ? { itemId } : {}),
    pack: passId ? { passId, ...(packStyleCursor ? { styleCursor: packStyleCursor } : {}) }
      : packCursor ? { cursor: packCursor } : {} }
  const query = useQuery({ queryKey: ['native-showcase', soulId, stateId, target, browse, generation], retry: false,
    gcTime: 0, refetchInterval: 15000, refetchIntervalInBackground: false,
    queryFn: async ({ signal }) => {
      const client = createNativeReceiveClient(signal)
      let resolved = target
      if (!resolved) {
        const { response } = await client.ledgerService.getObject({ objectId: stateId, readMask: { paths: ['object_id', 'object_type'] } })
        if (response.object?.objectId !== stateId || !response.object.objectType) throw new Error('Soul state unavailable.')
        const type = parseStructTag(response.object.objectType)
        if (type.module !== 'soul' || type.name !== 'SoulState' || type.typeParams.length) throw new Error('Unsupported Soul state.')
        const matches = browserSoulPackTargets().filter(candidate => candidate.soulidityOriginalPackageId === type.address)
        if (matches.length !== 1) throw new Error('A verified public Showcase adapter is unavailable for this Soul.')
        resolved = matches[0]
      }
      return { ...await readNativeShowcase(client, resolved, { soulId, stateId, ...browse }, signal), target: resolved }
    } })
  const view = query.data
  const scope = JSON.stringify([soulId, stateId, view?.identity, styleKey, browse, generation, query.isError])
  useEffect(() => {
    setImage(null)
    if (!view?.open || query.isError) return
    const controller = new AbortController(), signal = AbortSignal.any([controller.signal, AbortSignal.timeout(120000)])
    let url: string | null = null
    void renderNativeShowcase({ client: createNativeReceiveClient(signal), target: view.target, soulId, stateId,
      styleKey, ...browse, expectedIdentity: view.identity, signal }).then(blob => {
        signal.throwIfAborted()
        url = URL.createObjectURL(blob); setImage({ scope, url })
      }).catch(cause => { if (!controller.signal.aborted) setImage({ scope, error: cause instanceof Error ? cause.message : 'Public preview unavailable.' }) })
    return () => { controller.abort(); if (url) URL.revokeObjectURL(url) }
  }, [scope, view?.open])
  const current = image?.scope === scope ? image : null
  function chooseSource(value: string) { setSourceKey(value); setStyleKey(null); setStyleStart(0); setPackStyleCursor(undefined) }
  function refresh() { chooseSource('maker'); setPackCursor(undefined); setGeneration(value => value + 1) }
  const styles = view?.styles.filter(style => passId ? style.kind === 'pack' : itemId ? style.kind === 'base' || style.kind === 'external' : style.kind === 'maker') ?? []
  return <section aria-label="Public Soul Showcase" className="min-w-0 space-y-4 p-3 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="text-lg font-bold">Public Showcase</h3>
        {view?.open && <p className="mt-1 text-xs text-muted">Try public Styles from this Soul’s wardrobe and Pack rights.</p>}</div>
      <Button disabled={query.isFetching} onClick={refresh}>Refresh Showcase</Button>
    </div>
    {query.isPending && <p role="status" className="text-sm text-muted">Checking the current owner’s Showcase and listing…</p>}
    {query.isError && <p role="alert" className="text-sm text-danger">{query.error.message}</p>}
    {view && !view.open && <p className="text-sm text-muted">The owner has closed public try-on for this Soul.</p>}
    {view?.open && !query.isError && <>
      <div className="relative flex aspect-square max-h-[500px] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card2 p-4">
        {current?.url ? <img src={current.url} alt={styleKey === null ? 'Current publicly equipped Soul appearance' : 'Local public try-on preview'} className="h-full w-full object-contain" />
          : <p role={current?.error ? 'alert' : 'status'} className="max-w-sm text-center text-sm text-muted">{current?.error ?? 'Rendering verified public layers…'}</p>}
        <span className="absolute bottom-3 left-3 rounded-lg border border-border bg-card px-2 py-1 text-xs">{styleKey === null ? 'Current equipment' : 'Try-on preview'}</span>
      </div>
      <label className="block text-sm font-semibold">Preview source
        <Select className="mt-2 min-w-0" value={sourceKey} onChange={event => chooseSource(event.target.value)}>
          <option value="maker">Public Maker Styles</option>
          {view.items.length > 0 && <optgroup label="Soul wardrobe">
            {view.items.map(item => <option key={item.id} value={`item:${item.id}`}>{item.kind === 'base' ? 'Base' : 'External'} · {item.id} · {item.equipped ? 'Currently worn' : 'Stored'}</option>)}
          </optgroup>}
          {view.packs.length > 0 && <optgroup label="Soul Packs">
            {view.packs.map(pack => <option key={pack.id} value={`pack:${pack.id}`}>Pack · {pack.releaseId}</option>)}
          </optgroup>}
        </Select>
      </label>
      <label className="block text-sm font-semibold">Public Styles
        <Select className="mt-2 min-w-0" value={styleKey ?? ''} onChange={event => setStyleKey(event.target.value || null)}>
          <option value="">Current equipment</option>
          {styles.map(style => <option key={style.key} value={style.key}>{style.temporaryPart ? `New Part · ${style.label}` : style.label}</option>)}
        </Select>
      </label>
      {styles.some(style => style.temporaryPart) && <p className="text-xs text-muted">New Pack Parts are added locally for this try-on preview.</p>}
      {!query.isFetching && styles.length === 0 && <p className="text-xs text-muted">This source has no currently eligible public Styles on this page.</p>}
      <div className="flex flex-wrap gap-2">
        <Button disabled={styleKey === null} onClick={() => setStyleKey(null)}>Reset preview</Button>
        {styleStart > 0 && <Button onClick={() => { setStyleKey(null); setStyleStart(0) }}>First Style page</Button>}
        {!passId && view.nextStyleStart !== null && <Button onClick={() => { setStyleKey(null); setStyleStart(view.nextStyleStart!) }}>More public Styles</Button>}
        {passId && packStyleCursor && <Button onClick={() => { setStyleKey(null); setPackStyleCursor(undefined) }}>First Pack Style page</Button>}
        {passId && view.nextPackStyleCursor !== null && <Button onClick={() => { setStyleKey(null); setPackStyleCursor(view.nextPackStyleCursor!) }}>More Pack Styles</Button>}
        {(passId || packCursor) && <Button onClick={() => { chooseSource('maker'); setPackCursor(undefined) }}>First Pack page</Button>}
        {!passId && view.nextPackCursor !== null && <Button onClick={() => { chooseSource('maker'); setPackCursor(view.nextPackCursor!) }}>More Soul Packs</Button>}
      </div>
      <p className="text-xs text-muted">Public preview choices reset when this page is reopened.</p>
    </>}
  </section>
}
