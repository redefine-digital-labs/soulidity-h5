import { hasDeclaredSlots } from './equipment'
import { MakerManage } from './maker-manage'
import { releaseStatus } from './maker-lifecycle'
import { mintOffer } from './mint-offer.js'
import React, { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDown, ArrowRight, ArrowUp, Boxes, Check, ChevronRight, Download, Layers, Plus, RotateCcw, Sparkles } from 'lucide-react'
import { ART, activeRequest, basicLook, currency, defaultParts, idFor, MAKER_FEE_RANGE, MAX_MAKER_FEE, makerDraft, names, phase, roles, validMakerFee } from './model'
import { Art, Badge, Back, Button, CheckField, Composition, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, TextContent, Tile, exportPNG, paint, useApp } from './ui'
import { download, getFile, loadSample, readLayer, storeFile } from './files'
import { completionLabels, CompositionPolicy, PackOffer, requestMakerAccess, requestPackAccess } from './equipment-ui'
import { definitionErrors, isPaidPack, isSlot, makerAccess, makerWardrobeLocked, packCompletionQuote, packDraftErrors, packIdFor, packItemKey, packOwned, packPlayerPath, soulPackPass, packStyles, publicStyle, selectionExcluded, starterSelection, wardrobeDefinition } from './equipment'
import { packGiftIssue, packGiftDetail } from './pack-contents'
import { MakerGift } from './maker-gift'
import { MakerParts, ThumbnailChoice, itemThumbnail, partThumbnail } from './maker-parts'
import { canAuthorSlot, slotPath } from './slot-spec'
import { renderMakerEditorShell } from './vendor/maker-editor-shell'

function ReleaseWardrobeSummary({data,version}) {
  const slots=hasDeclaredSlots(data) ? data.parts.filter(part=>part.wardrobeMode==='SLOT') : []
  const fixed=data.parts.filter(part=>!slots.includes(part))
  const rows=[['Fixed artwork',fixed.map(part=>part.name).join(', ') || 'None'],
    ['Equipment slots',slots.map(part=>part.name+(part.capacity>1 ? ' × '+part.capacity : '')).join(', ') || 'None']]
  return <section className="stack compact" aria-label="Release wardrobe declaration">
    <h3>Wardrobe · V{version}</h3><Meta rows={rows}/>
    <p className="muted">{slots.length ? 'Souls minted from this version can change equipment in the listed slots.' :
      'This version issues fixed-appearance Souls. Their holders cannot enable slots later.'}</p>
  </section>
}
export function MakerLibrary() {
  const app = useApp()
  const [dialog, setDialog] = useState('')
  const [name, setName] = useState('')
  const [canvas, setCanvas] = useState('800 × 800')
  const [starter, setStarter] = useState('Character starter')
  const makers = app.state.connected ? app.state.makers.filter(m => m.owner === app.state.role) : []
  function create(e) {
    e.preventDefault()
    const id = app.act(s => {
      const id = idFor(s, 'maker')
      const [width,height] = canvas.split(' × ').map(Number)
      s.makers.unshift({ id, owner: s.role, status: 'Draft', draft: makerDraft(id, name.trim(), width, height, starter), versions: [], history: [] })
      return id
    })
    if (id) app.nav('/ac/maker/' + id)
  }
  return <main className="wrap ac-library">
    <PageTitle label="CREATOR WORKSPACE" title="Creator Studio" subtitle="Create character Makers and equipment Items for published slots."
      action={<Row><Button variant="outline" onClick={() => app.state.connected ? setDialog('recovery') : app.wallet()}>Draft Recovery</Button><Button onClick={() => app.state.connected ? setDialog('new') : app.wallet()}><Plus size={16}/> New Maker</Button><Button to="/ac/items"><Plus size={16}/> New Item</Button></Row>} />
    <section className="panel stack library"><div><span className="eyebrow">LIBRARY</span><h2>OC Maker Library</h2></div>
      <div className="tiles">{makers.map(m => <Tile key={m.id} title={m.draft.name} subtitle={m.draft.description} src={m.draft.cover || (m.id === 'MAKER-TINY' ? ART.a : undefined)} badge={m.status}>
        <Button size="sm" variant="outline" to={m.versions.length ? '/ac/player/' + m.id : '/ac/maker/' + m.id}>Preview</Button>
        <Button size="sm" variant="outline" to={'/ac/maker/' + m.id + '/manage'}>Manage</Button>
        <Button size="sm" variant="teal" to={'/ac/maker/' + m.id}>Edit</Button></Tile>)}</div>
      {!makers.length && <Notice>There are no Makers in this wallet. Start a Maker or switch to Maker Creator to open the TINY source.</Notice>}
    </section>
    {dialog === 'new' && <Modal title="OC Maker Registration" onClose={() => setDialog('')}>
      <form className="stack" onSubmit={create}><Field label="OC Maker Name" value={name} onChange={setName} required maxLength={72} placeholder="Example: Starlit Daily OC"/>
        <Field label="Canvas size" value={canvas} onChange={setCanvas} options={['800 × 800','1024 × 1024','800 × 1000']} />
        <Field label="Maker template" hint={starter === 'Blank canvas' ? 'Start with no parts and add your own artwork.' : 'Eight editable character parts in layer order. Add your own artwork, then choose which parts accept equipment.'} value={starter} onChange={setStarter} options={['Character starter','Blank canvas']} />
        <FormActions onBack={() => setDialog('')} back="Cancel"><Button type="submit" disabled={!name.trim()}>Create OC Maker</Button></FormActions></form>
    </Modal>}
    {dialog === 'recovery' && <Modal title="Draft Recovery" label="THIS BROWSER" onClose={() => setDialog('')}>
      <div className="list">{makers.length ? makers.map(m => <Link className="request-row" key={m.id} to={'/ac/maker/' + m.id}><strong>{m.draft.name}</strong><span>{m.draft.draftAt ? 'Saved locally' : m.status} <ChevronRight size={14}/></span></Link>) : <Notice>No Maker drafts for this wallet.</Notice>}</div>
      <FormActions onBack={() => setDialog('')} back="Close"><Button variant="outline" to="/requests">Saved publication requests</Button></FormActions>
    </Modal>}
  </main>
}
const tabs = [['components','Components'],['info','Maker Info'],['layers','Layers'],['colors','Colors'],['rules','Rules'],['composable','Composable Items'],['pack','Pack'],['commerce','Commerce'],['persona','Soul Defaults']]
const toolTabMap = Object.fromEntries(tabs)
const staticShell = renderMakerEditorShell({
  instanceId: 'makerJourney', title: { eyebrow: 'CREATOR STUDIO', contentHtml: '<span data-slot="title"></span>' },
  save: { phase: 'saved', label: 'Saved locally' }, actionsHtml: '<div class="row" data-slot="actions"></div>',
  tabs: tabs.map(([id,label]) => ({id,label})), activeTab: 'components', tabDataKey: 'tool',
  leftHtml: '<div data-slot="left"></div>', centerHtml: '<div data-slot="center"></div>', rightHtml: '<div data-slot="right"></div>',
})
const shellMarkup = { __html: staticShell }
const packTools = [['artwork','Artwork'],['economics','Access & completion']]
const packShellMarkup = { __html: renderMakerEditorShell({
  instanceId:'expansion-pack', idPrefix:'expansionPack', workspaceId:'expansionPackToolPanel',
  className:'expansion-pack-workspace', shellAttributes:'data-expansion-pack-workspace',
  title:{eyebrow:'EXPANSION PACK STUDIO',contentHtml:'<span data-slot="title"></span>'},
  save:{phase:'saved',label:'Saved locally'}, actionsHtml:'<div class="row" data-slot="actions"></div>',
  tabs:packTools.map(([id,label]) => ({id,label})),activeTab:'artwork',tabDataKey:'tool',tabsLabel:'Pack tools',
  leftLabel:'Parent Parts',leftHtml:'<div data-slot="left"></div>',centerHtml:'<div data-slot="center"></div>',
  rightLabel:'Pack inspector',rightHtml:'<div data-slot="right"></div>',
}) }
function StudioShell({ tab, change, title, actions, left, center, right, pack = false }) {
  const host = useRef(null)
  const [nodes, setNodes] = useState(null)
  useLayoutEffect(() => {
    setNodes(Object.fromEntries([...host.current.querySelectorAll('[data-slot]')].map(n => [n.dataset.slot,n])))
  }, [])
  useLayoutEffect(() => {
    for (const node of host.current.querySelectorAll('[data-tool]')) {
      const on = node.dataset.tool === tab
      node.classList.toggle('active', on)
      node.setAttribute('aria-selected', on)
      node.setAttribute('aria-pressed', on)
      node.tabIndex = on ? 0 : -1
    }
  }, [tab])
  const values = { title, actions, left, center, right }
  return <><div ref={host} dangerouslySetInnerHTML={pack ? packShellMarkup : shellMarkup} onClick={e => {
    const btn = e.target.closest('[data-tool]')
    if (btn) change(btn.dataset.tool)
  }} onKeyDown={e => {
    const btn = e.target.closest('[data-tool]')
    if (!btn || !['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return
    e.preventDefault()
    const keys = (pack ? packTools : tabs).map(t => t[0])
    const i = keys.indexOf(btn.dataset.tool)
    const next = e.key === 'Home' ? keys[0] : e.key === 'End' ? keys.at(-1) : keys[(i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length]
    change(next)
    host.current.querySelector('[data-tool="' + next + '"]').focus()
  }} />{nodes && Object.entries(values).map(([key,value]) => createPortal(value,nodes[key],key))}</>
}
const newStyle = (id, name) => ({ id, name, x: 0, y: 0, scale: 1, opacity: 100, rotation: 0, blend: 'source-over', visible: true, condition: '' })
const addKey = (values, prefix) => {
  let i = 1
  while (values.some(x => (x.key || x.id) === prefix + '-' + i)) i++
  return prefix + '-' + i
}
function suggestedLook(parts) {
  return starterSelection(parts)
}
export function MakerEditor({ id }) {
  const app = useApp()
  const initial = app.route.endsWith('/manage') ? 'manage' : ''
  const [dialog, setDialog] = useState(initial)
  const [publishDraft,setPublishDraft] = useState(null)
  const [tab, setTab] = useState(app.route.endsWith('/composable') ? 'composable' : 'components')
  const [partKey, setPartKey] = useState('body')
  const [itemKey, setItemKey] = useState('')
  const [styleKey, setStyleKey] = useState('')
  const [previewHidden,setPreviewHidden] = useState([])
  const [pendingDelete,setPendingDelete] = useState(null)
  const [ruleLeft, setRuleLeft] = useState('')
  const [ruleRight, setRuleRight] = useState('')
  const m = app.state.makers.find(m => m.id === id)
  const editable = app.state.connected && m?.owner === app.state.role
  const d = editable ? m.draft : m?.status === 'Published' ? m.versions.at(-1)?.data : null
  if (!d) return <main className="wrap"><Notice>Maker unavailable to this wallet.</Notice><Row><Button to="/ac/studio">Creator Studio</Button><Button variant="outline" onClick={app.wallet}>Switch demo wallet</Button></Row></main>
  const wardrobeLocked = makerWardrobeLocked(m)
  const part = d.parts.find(p => p.key === partKey) || d.parts[0]
  const released = m.versions.at(-1)
  const sourceSlots = released?.data.parts.filter(p => canAuthorSlot(app.state,m,released.number,p.key)) || []
  const sourceSlot = sourceSlots.find(p => p.key === part?.key) || sourceSlots[0]
  const item = part?.items.find(x => x.id === itemKey) || part?.items[0]
  const style = item?.styles.find(x => x.id === styleKey) || item?.styles[0]
  const look = { ...suggestedLook(d.parts), ...(part && item ? { [part.key]: item.id } : {}) }
  const publishKey = 'maker/' + m.id
  const pending = activeRequest(app.state, publishKey)
  const save = (fn, label) => app.act(s => {
    const maker = s.makers.find(m => m.id === id)
    if (!s.connected || maker.owner !== s.role) throw new Error('Switch to the Maker’s creator wallet.')
    fn(maker.draft, maker, s)
    maker.draft.draftAt = new Date().toISOString()
  }, label)
  const prop = (key, val) => save(d => { d[key] = val })
  const editPart = fn => save(d => fn(d.parts.find(p => p.key === part.key), d))
  const editItem = fn => editPart(p => fn(p.items.find(x => x.id === item.id), p))
  const editStyle = fn => editItem(i => fn(i.styles.find(x => x.id === style.id), i))
  const field = (label, key, options = {}) => <Field label={label} value={d[key]} onChange={v => prop(key, options.type === 'number' ? +v : v)} {...options} />
  const addPart = () => {
    const key = addKey(d.parts,'part')
    save(d => d.parts.push({ key, name: 'New part', items: [], visible: true, required: false, wardrobeMode:'FIXED', capacity:1 }))
    setPartKey(key); setItemKey(''); setStyleKey('')
  }
  const order = (index, delta) => save(d => {
    const [p] = d.parts.splice(index, 1)
    d.parts.splice(index + delta, 0, p)
  })
  function selectPart(key) {
    setPartKey(key); setItemKey(''); setStyleKey('')
  }
  function partAction({ action,partId,direction,mode }) {
    const index = d.parts.findIndex(p => p.key === partId)
    if (index < 0) return
    if (action === 'select-part') return selectPart(partId)
    if (action === 'toggle-part-preview') return setPreviewHidden(keys => keys.includes(partId) ? keys.filter(k => k !== partId) : [...keys,partId])
    if (!editable) return
    if (action === 'open-part-slot-settings') { selectPart(partId); return setTab('composable') }
    if (action === 'move-part') return order(index,direction === 'up' ? -1 : 1)
    if (action === 'delete-part') return setPendingDelete(d.parts[index])
    if (action === 'copy-part') {
      const copy = structuredClone(d.parts[index])
      copy.key = addKey(d.parts,'part')
      copy.name += ' copy'
      for (const item of copy.items) for (const style of item.styles) {
        if (style.condition?.startsWith(partId + ':')) style.condition = copy.key + style.condition.slice(partId.length)
      }
      save(draft => draft.parts.splice(index+1,0,copy))
      return selectPart(copy.key)
    }
    if (action === 'wardrobe-part-mode') save(draft => {
      const target = draft.parts.find(p => p.key === partId)
      target.wardrobeMode = mode
      target.capacity = mode === 'FIXED' ? 1 : target.capacity || 1
    })
  }
  const ruleChoices = [['','Choose a target'], ...d.parts.flatMap(p => p.items.map(i => [p.key + ':' + i.id,p.name + ' / ' + i.name]))]
  const validParts = d.parts.filter(p => p.items.some(i => i.styles.some(s => s.asset)))
  const preflight = [
    ['Maker name and license', !!d.name.trim() && !!d.license],['Canvas bounds', d.width > 0 && d.height > 0],
    ['Usable PNG styles', validParts.length > 0 && d.parts.every(p => !p.required || validParts.includes(p))],
    ['Access fee · ' + MAKER_FEE_RANGE, validMakerFee(d.accessFee)],
    ['Player Complete fee · ' + MAKER_FEE_RANGE, validMakerFee(d.completeFee)],
    ['Royalty bounds', [d.royalty,d.sourceRoyalty,d.resaleRoyalty].every(n => n >= 0 && n <= 25) && d.royalty + d.sourceRoyalty <= 40],
    ['Default persona', !!d.persona.trim()],
    ['Composable wardrobe configuration', !definitionErrors(d).length],
    ['Default selection follows Maker rules', !selectionExcluded(d,starterSelection(d.parts))],
  ]
  const makerChanged = publishDraft && (publishDraft.data !== JSON.stringify(d) || publishDraft.priorVersion !== m.versions.length)
  function publish() {
    const latest = app.readState().makers.find(maker => maker.id === id)
    if (makerChanged || latest?.versions.length !== publishDraft?.priorVersion || JSON.stringify(latest?.draft) !== publishDraft?.data) {
      return app.flash('This Maker draft changed. Close and review the current draft.')
    }
    app.request({ key: publishKey, kind: 'publishMaker', title: 'Publish Maker', payload: { makerId: id, name: d.name, priorVersion: m.versions.length, data: d },
      phases: [phase('Approve asset storage', .04), phase('Publish Maker version', .06, 'publishMaker')] })
  }
  const tools = {
    components: <>{part ? <>
      <Field label="Part name" value={part.name} onChange={v => editPart(p => { p.name = v })} />
      <Row><CheckField label="Required" checked={part.required} onChange={v => editPart(p => { p.required = v })} /><CheckField label="Visible" checked={part.visible} onChange={v => editPart(p => { p.visible = v })} /></Row>
      <div className="divider"/>
      {item && <><Field label="Item name" value={item.name} onChange={v => editItem(i => { i.name = v })} /><section className="item-thumbnail-editor" aria-label="Item thumbnail">
        <Art src={itemThumbnail(item,style?.id)} alt={item.name+' thumbnail'}/>
        <div className="stack compact"><FileField key={part.key+'/'+item.id} label="Item thumbnail PNG" accept="image/png" onFile={async file=>{
          const upload=await readLayer(file)
          editItem(i=>{i.thumbnailAssetId=upload.asset})
        }} hint="Shown on Item cards in Maker and Player."/>
        {item.thumbnailAssetId && <Button size="sm" variant="outline" onClick={()=>editItem(i=>{delete i.thumbnailAssetId})}>Use style thumbnail</Button>}</div>
      </section><Field label="Item description" value={item.description} onChange={v => editItem(i => { i.description = v })} area rows={2} /></>}
      {style && <>
        <Field label="Style name" value={style.name} onChange={v => editStyle(s => { s.name = v })} disabled={style.locked} />
        <FileField label="Style PNG" accept="image/png" current={style.asset ? 'PNG assigned' : ''} onFile={async f => {
          if (style.locked || f.type !== 'image/png') throw new Error('Unlock the Style and select a PNG.')
          const file = await readLayer(f)
          editStyle(s => { s.asset = file.asset; s.fileName = file.name })
        }} />
        <div className="fields two">{[['X','x'],['Y','y'],['Scale','scale'],['Rotation','rotation'],['Opacity','opacity']].map(([label,key]) => <Field key={key} label={label} type="number" step={key === 'scale' ? .1 : 1} value={style[key]} min={key === 'scale' ? .1 : key === 'opacity' ? 0 : undefined} max={key === 'opacity' ? 100 : undefined} onChange={v => editStyle(s => { s[key] = key === 'opacity' ? Math.min(100, Math.max(0, +v)) : +v })} disabled={style.locked || (style.positionLocked && ['x','y','scale','rotation'].includes(key))} />)}</div>
        <Field label="Blend mode" options={['source-over','multiply','screen','overlay']} value={style.blend} onChange={v => editStyle(s => { s.blend = v })} disabled={style.locked} />
        <Field label="Show only with" options={[['','Always'],...ruleChoices.slice(1)]} value={style.condition} onChange={v => editStyle(s => { s.condition = v })} disabled={style.locked} />
        <CheckField label="Show style" checked={style.visible} onChange={v => editStyle(s => { s.visible = v })} disabled={style.locked} />
        <CheckField label="Lock position" checked={style.positionLocked} onChange={v => editStyle(s => { s.positionLocked = v })} disabled={style.locked} />
        <CheckField label="Lock style" checked={style.locked} onChange={v => editStyle(s => { s.locked = v })} />
      </>}
    </> : <Notice>Add your first Part to begin.</Notice>}</>,
    info: <>{field('Maker name','name')}{field('Public description','description',{ area: true })}{field('World','world')}{field('Tags','tags')}
      {field('Usage license','license',{ options: ['Personal use','Commercial use','Attribution required'] })}
      <FileField label="Maker cover" accept="image/png,image/jpeg,image/webp" onFile={async f => prop('cover',await storeFile(f))} current={d.cover && 'Cover set'} /></>,
    layers: <><p className="muted">Bottom to top. Reordering updates the live canvas.</p>{d.parts.map((p,i) => <div className="inline-item" key={p.key}><span>{i + 1}. {p.name}</span><Row><Button size="sm" variant="outline" aria-label={'Move ' + p.name + ' down'} disabled={!i} onClick={() => order(i,-1)}><ArrowDown size={14}/></Button><Button size="sm" variant="outline" aria-label={'Move ' + p.name + ' up'} disabled={i === d.parts.length - 1} onClick={() => order(i,1)}><ArrowUp size={14}/></Button></Row></div>)}</>,
    colors: <><p className="muted">Smart Colors are selectable in Player.</p>{d.colors.map((c,i) => <Row key={c.id}><Field label="Swatch name" value={c.name} onChange={v => save(d => { d.colors[i].name = v })} /><Field label="Color" value={c.value} type="color" onChange={v => save(d => { d.colors[i].value = v })}/>{i > 0 && <Button size="sm" variant="outline" onClick={() => save(d => d.colors.splice(i,1))}>Remove</Button>}</Row>)}
      <Button variant="outline" onClick={() => save(d => d.colors.push({ id: addKey(d.colors,'swatch'), name: 'New swatch', value: '#8d74ff' }))}>Add Smart Color</Button></>,
    rules: <><p className="muted">Prevent conflicting items from being selected together.</p>
      <Field label="First target" options={ruleChoices} value={ruleLeft} onChange={setRuleLeft} /><Field label="Incompatible target" options={ruleChoices} value={ruleRight} onChange={setRuleRight} />
      <Button variant="outline" disabled={!ruleLeft || !ruleRight || ruleLeft === ruleRight || d.rules.some(([a,b]) => [a,b].includes(ruleLeft) && [a,b].includes(ruleRight))} onClick={() => save(d => d.rules.push([ruleLeft,ruleRight]))}>Add exclusion</Button>
      {d.rules.map(([a,b],i) => <Row key={a + b}><small>{ruleChoices.find(t => t[0] === a)?.[1] || a} × {ruleChoices.find(t => t[0] === b)?.[1] || b}</small><Button size="sm" variant="outline" onClick={() => save(d => d.rules.splice(i,1))}>Remove</Button></Row>)}
      <Button variant="outline" onClick={() => setTab('composable')}>Configure Composable Items</Button></>,
    composable: <><CompositionPolicy data={d} enablementLocked={wardrobeLocked} locked={d.composable && !d.explicitEquipment} onChange={patch => save(d => Object.assign(d,patch))} />
      {d.composable && !d.explicitEquipment && <Notice>The supplied template has legacy wardrobe settings. Configure explicit Part behavior for the next release.</Notice>}
      {d.composable && !d.explicitEquipment && <Button variant="outline" onClick={() => save(d => {
        d.explicitEquipment = true
        d.parts = d.parts.map(p => ({ ...p,wardrobeMode:['body','gear'].includes(p.key) ? 'SLOT' : 'FIXED',capacity:1,
          defaultItem:p.defaultItem || p.items.find(i => i.styles.some(publicStyle))?.id || '' }))
      })}>Configure fixed Parts and Slots</Button>}
      <Button variant="outline" to={'/ac/items/' + id} disabled={m.status !== 'Published'}>Open Item Studio</Button>
      {m.status !== 'Published' && <p className="muted">Publish a compatible Maker release to create Item Products for it.</p>}
      </>,
    pack: <>{d.composable && <fieldset className="stack" disabled={!editable}>
      <h3>Reserved Pack slots</h3>
      <p className="muted">Reserve a slot and its aligned reference for this release. A Pack can unlock it on one Soul.</p>
      {(d.packSlotReservations || []).map(reserved => <div className="inline-item" key={reserved.key}>
        <strong>{reserved.name}</strong><small>{reserved.key}</small><Button size="sm" variant="outline" onClick={() => prop('packSlotReservations',d.packSlotReservations.filter(p => p.key !== reserved.key))}>Remove reservation</Button></div>)}
      <FileField label="Reserve a Pack slot with a reference PNG" accept="image/png" onFile={async file => {
        const image = await readLayer(file)
        if (image.width !== d.width || image.height !== d.height) throw new Error('Use a reference PNG matching the Maker canvas.')
        const name = file.name.replace(/\.png$/i,'').trim() || 'Expansion slot'
        const reserved = {key:'extension-'+crypto.randomUUID().slice(0,8),name,capacity:1,visible:true,required:false,wardrobeMode:'SLOT',
          items:[{id:'reference',name,styles:[{id:'reference',name,asset:image.asset,visible:true}]}]}
        prop('packSlotReservations',[...(d.packSlotReservations || []),reserved])
      }}/>
    </fieldset>}<Notice>Packs are independent projects bound to a published parent Maker release.</Notice><Button to={'/ac/packs/' + id} disabled={!m.versions.length}>Open Pack Studio</Button>{!m.versions.length && <p className="muted">Publish this Maker to establish an eligible version.</p>}</>,
    commerce: <>{[['Access fee','accessFee'],['Player Complete fee','completeFee'],['Soul creator royalty (%)','royalty'],['Source Maker royalty (%)','sourceRoyalty'],['Maker resale royalty (%)','resaleRoyalty']].map(([label,key]) => <React.Fragment key={key}>{field(label,key,{ type: 'number', min: 0, step: .01, max: key.toLowerCase().includes('royalty') ? 25 : MAX_MAKER_FEE })}</React.Fragment>)}</>,
    persona: <><TextContent label="Default persona" value={d.persona} onChange={v => prop('persona',v)} name="soul.md" /><TextContent label="Default initial memory" value={d.memory} onChange={v => prop('memory',v)} name="memory.md" /></>,
  }
  return <main className="wrap wide studio-page">
    <Row><Back to="/ac/studio">Creator Studio</Back>{sourceSlot &&
      <Button variant="outline" to={slotPath(id,released.number,sourceSlot.key)}>Equipment slots</Button>}
      {editable && m.status === 'Published' && m.versions.some(v => v.data.composable) && <Button variant="outline" onClick={() => setDialog('mintGift')}>Mint bonus</Button>}</Row>
    {m.status === 'Private source' && <Notice>This Soul uses an exact private source. Publish the bound version from its Wardrobe before publishing later drafts.</Notice>}
    {!editable && <Notice><button className="text-button" onClick={app.wallet}>Switch to the Maker Creator</button> to edit. Published releases remain available in Player.</Notice>}
    <StudioShell tab={tab} change={setTab} title={<><h2>{d.name}</h2><Badge color={m.versions.length ? 'teal' : 'muted'}>{m.status} · V{m.versions.length}</Badge></>}
      actions={<><Button size="sm" variant="outline" onClick={() => setDialog('history')}>History</Button><Button size="sm" variant="outline" onClick={() => setDialog('manage')}>Manage</Button>
        <Button size="sm" variant="outline" disabled={!editable} onClick={() => save((d,m) => m.history.unshift({ at: new Date().toISOString(), data: structuredClone(d) }), 'Saved Maker checkpoint')}>Save</Button>
        <Button size="sm" variant="primary" className="primary" disabled={!editable || m.status === 'Private source'} onClick={() => {
          if (pending) return app.nav('/request/' + pending.id)
          if(released && (releaseStatus(m,released.number)!=='Archived' || m.successorOf!==released.number))return setDialog('manage')
          setPublishDraft({ data:JSON.stringify(d), priorVersion:m.versions.length })
          setDialog('preflight')
        }}>{pending ? 'Resume publish' : 'Publish'}</Button></>}
      left={<><div className="v4-panel-head"><div><span>Parts</span><strong>Player menu order</strong><small>Part order follows the linked Layer Tracks.</small></div>
        <button type="button" disabled={!editable} aria-label="Add Part" onClick={addPart}>＋</button></div>
        <MakerParts parts={d.parts} selected={part?.key} previewHidden={previewHidden} editable={editable} composable={d.composable}
          explicitEquipment={d.explicitEquipment} onAction={partAction} onMove={(from,to) => {
            const a = d.parts.findIndex(p => p.key === from), b = d.parts.findIndex(p => p.key === to)
            if (editable && a >= 0 && b >= 0 && a !== b) order(a,b-a)
          }}/></>}
      center={<div className="stack studio-center"><Row><Badge color="teal">Canvas</Badge><small>{d.width} × {d.height} px</small></Row>
        <Composition look={look} parts={d.parts.map(p => previewHidden.includes(p.key) ? {...p,visible:false} : p)} styles={style ? { [part.key]: style.id } : {}} width={d.width} height={d.height} label="Maker canvas" />
        {part && <fieldset className="studio-fieldset stack" disabled={!editable}><Row><strong>{part.name} Items</strong><Button size="sm" variant="outline" onClick={() => {
          const id = addKey(part.items,'item')
          editPart(p => p.items.push({ id, name: 'New item', styles: [newStyle('default','Default')] }))
          setItemKey(id); setStyleKey('')
        }}><Plus size={13}/> Add Item</Button></Row><div className="item-grid picker-tiles" aria-label="Items">{part.items.map(i=><ThumbnailChoice key={i.id} name={i.name} src={itemThumbnail(i,i.id===item?.id?style?.id:undefined)} active={i.id===item?.id} onClick={()=>{setItemKey(i.id);setStyleKey('')}}/>)}</div>
        {item && <><Row><strong>Styles</strong><Button size="sm" variant="outline" onClick={() => {
          const id = addKey(item.styles,'style')
          editItem(i => i.styles.push({ ...newStyle(id,'New style'), asset: style?.asset }))
          setStyleKey(id)
        }}><Plus size={13}/> Add Style</Button></Row><div className="item-grid picker-tiles" aria-label="Styles">{item.styles.map(s=><ThumbnailChoice key={s.id} name={s.name} src={s.asset} active={s.id===style?.id} onClick={()=>setStyleKey(s.id)}/>)}</div></>}</fieldset>}
      </div>}
      right={<fieldset className="stack studio-fieldset" disabled={!editable && tab !== 'pack'}><span className="eyebrow">{toolTabMap[tab]}</span>{tools[tab]}</fieldset>} />
    {dialog === 'mintGift' && editable && <Modal title="Mint bonus" onClose={() => setDialog('')}><MakerGift maker={m}/></Modal>}
    {pendingDelete && <Modal title="Delete Part" onClose={() => setPendingDelete(null)}>
      <p>Remove {pendingDelete.name} and its Items from this draft?</p>
      <FormActions onBack={() => setPendingDelete(null)} back="Cancel"><Button variant="danger" onClick={() => {
        const key = pendingDelete.key
        save(draft => {
          draft.parts = draft.parts.filter(p => p.key !== key)
          draft.rules = draft.rules.filter(rule => !rule.some(target => target.startsWith(key + ':')))
          for (const part of draft.parts) for (const item of part.items) for (const style of item.styles) {
            if (style.condition?.startsWith(key + ':')) style.condition = ''
          }
        })
        if (partKey === key) selectPart('')
        setPendingDelete(null)
      }}>Delete Part</Button></FormActions>
    </Modal>}
    {dialog === 'preflight' && <Modal title="Publish preflight" label="CREATOR STUDIO" onClose={() => setDialog('')}>
      <ReleaseWardrobeSummary data={d} version={m.versions.length+1}/>
      {d.composable && !wardrobeLocked && <Notice variant="warning">Publishing this composable version permanently enables Wardrobe for the Maker. Later releases can change the configuration for new Souls.</Notice>}
      <div className="list">{preflight.map(([label,ok]) => <div className="inline-item" key={label}><span>{label}</span><Badge color={ok ? 'success' : 'danger'}>{ok ? 'Ready' : 'Needs attention'}</Badge></div>)}</div>
      {makerChanged && <Notice variant="warning">The Maker draft changed in another tab. Close and review the current draft.</Notice>}
      <FormActions onBack={() => setDialog('')}><Button onClick={publish} disabled={!editable || makerChanged || preflight.some(([,ok]) => !ok)}>Continue to publish</Button></FormActions>
    </Modal>}
    {dialog === 'history' && <Modal title="Version History" label="LOCAL CHECKPOINTS" onClose={() => setDialog('')}>
      <div className="list">{!m.history.length && !m.versions.length && <Notice>Save a checkpoint to restore it later.</Notice>}
        {[...(editable ? m.history : []).map((h,i) => ({...h, label: 'Checkpoint ' + (m.history.length - i)})),...m.versions.slice().reverse().map(v => ({...v, label: 'Published V' + v.number}))].map((h,i) => <div className="inline-item" key={i}><span><strong>{h.label}</strong><small>{h.at.slice(0,10)}</small></span>
          {wardrobeLocked && !h.data.composable ? <Badge>Fixed checkpoint · view only</Badge> : <Button size="sm" variant="outline" disabled={!editable} onClick={() => { save((d,m) => { m.history.unshift({ at: new Date().toISOString(), data: structuredClone(d) }); m.draft = structuredClone(h.data) }, 'Version restored to draft'); setDialog('') }}>Restore as draft</Button>}</div>)}</div>
    </Modal>}
    {dialog === 'manage' && <MakerManage maker={m} onClose={()=>{setDialog(''); if(app.route.endsWith('/manage'))app.nav('/ac/maker/'+id)}}/>}
  </main>
}
const defaultCompletion = { mode:'UNLIMITED_FREE',price:0,freeQuota:0,totalCap:0 }
export function PackStudio({ id, pinned }) {
  const app = useApp()
  const [review,setReview] = useState(null)
  const [tab,setTab] = useState('artwork')
  const [styleLabel,setStyleLabel] = useState('')
  const [part,setPart] = useState('')
  const [styleId,setStyleId] = useState('')
  const [hidden,setHidden] = useState([])
  const maker = app.state.makers.find(m => m.id === id)
  const requested = /^v\d+$/.test(pinned || '') ? Number(pinned.slice(1)) : 0
  const prefix = 'pack-draft/' + app.state.role + '/' + id
  const legacy = app.state.drafts[prefix]
  const selectionKey = 'pack-selection/' + app.state.role + '/' + id
  const preferences = app.state.drafts[selectionKey] || {}
  const [chosenVersion,setChosenVersion] = useState(requested || preferences.version || legacy?.version || maker?.versions.at(-1)?.number)
  const project = preferences.projects?.[chosenVersion] || ''
  if (!maker || maker.status !== 'Published' && (!app.state.connected || maker.owner !== app.state.role)) return <main className="wrap"><Notice>Source Maker unavailable.</Notice><Button to="/ac/studio">Creator Studio</Button></main>
  const release = maker.versions.find(v => v.number === chosenVersion)
  const latestRelease = maker.versions.at(-1)
  if (!release) return <main className="wrap">
    <PageTitle title="Maker release unavailable" subtitle={id + (chosenVersion ? ' · V' + chosenVersion : '')} />
    {latestRelease && maker.status === 'Published' && <Button to={'/ac/packs/' + id + '/v' + latestRelease.number}>Open V{latestRelease.number} Pack Studio</Button>}
  </main>
  const version = release.number
  const draftKey = prefix + '/' + chosenVersion + (project ? '/' + project : '')
  const fresh = { name:'Neon Archive Add-on',description:'',price:4,accessKind:'PAID',completion:defaultCompletion,version:chosenVersion,styles:[] }
  const saved = app.state.drafts[draftKey] || (!project && legacy?.version === chosenVersion ? legacy : null)
  const d = { ...fresh,...saved }
  const parent = release?.data
  const reservations = parent?.packSlotReservations || []
  const reservation = reservations.find(part => part.key === d.reservationKey)
  const parts = [...(parent?.parts || [])]
  if (reservation) parts.splice(1,0,reservation)
  const eligibleParts = parent?.composable ? parts.filter(p => isSlot(p,parent)) : []
  const selectedPart = parts.find(p => p.key === part) || eligibleParts.find(p => p.key === 'gear') || eligibleParts[0] || parts[0]
  const slot = selectedPart?.key
  const compatible = eligibleParts.some(p => p.key === slot)
  const errors = packDraftErrors(d,eligibleParts.map(p => p.key))
  const giftProducts = app.state.products.filter(p => p.controller === app.state.role && p.status === 'Active' &&
    p.makerId === id && p.makerVersion === version && eligibleParts.some(part => part.key === p.slot))
  const giftProduct = giftProducts.find(p => p.id === d.gift?.productId)
  const giftError = packGiftIssue(app.state,d.gift,id,version,eligibleParts.map(p => p.key),app.state.role)
  if (giftError) errors.push(giftError)
  const editable = app.state.connected && maker.status === 'Published' && parent?.composable
  const packChanged = review && (!editable || review.key !== draftKey || JSON.stringify(review.draft) !== JSON.stringify(d))
  function publishPack() {
    const latest = app.readState()
    const legacy = latest.drafts[prefix]
    const saved = latest.drafts[review.key] || (!project && legacy?.version === chosenVersion ? legacy : null)
    if (packChanged || JSON.stringify({ ...fresh,...saved }) !== JSON.stringify(review.draft)) {
      return app.flash('This Pack draft changed. Close and review the current draft.')
    }
    const draft = review.draft
    app.request({ key:review.publishKey,kind:'publishPack',title:'Publish Pack',
      payload:{ ...draft,makerId:id,makerVersion:review.version,slots:[...new Set(draft.styles.map(s => s.slot))],
        completion:{...draft.completion,price:draft.completion.mode.includes('PAID') ? draft.completion.price : 0,freeQuota:draft.completion.mode.startsWith('FREE_QUOTA') ? draft.completion.freeQuota : 0} },
      phases:[phase('Approve Pack asset storage',.04),phase('Publish exact Pack release',.04,'publishPack')] })
  }
  const publishKey = 'publish-pack/' + id + '/' + chosenVersion + (project ? '/' + project : '')
  const pending = activeRequest(app.state,publishKey) || activeRequest(app.state,'publish-pack/' + id)
  const change = patch => app.act(s => { s.drafts[draftKey] = { ...d,...patch } })
  const complete = (k,v) => change({ completion:{ ...d.completion,[k]:v } })
  const selectedStyle = d.styles.find(style => style.id === styleId && style.slot === slot)
  const demo = eligibleParts.some(p => p.key === 'gear') && parent.width === 800 && parent.height === 800
  const projects = Object.entries(app.state.drafts).filter(([key]) => key === prefix + '/' + chosenVersion || key.startsWith(prefix + '/' + chosenVersion + '/'))
  const merged = parts.map(p => ({...p,visible:p.visible && !hidden.includes(p.key),items:[...p.items,
    ...d.styles.filter(style => style.slot === p.key).map(style => ({id:'pack-preview-' + style.id,name:style.label,
      styles:[{...newStyle('default',style.label),asset:style.asset}]}))]}))
  const look = { ...starterSelection(parts), ...(selectedStyle ? {[slot]:'pack-preview-' + selectedStyle.id} : {}) }
  const showExpedition = () => {
    const style = {id:'expedition',slot:'gear',label:'Expedition Gear C',asset:'./assets/layers/gear-c.png'}
    change({styles:[...d.styles.filter(row => row.id !== style.id),style]})
    setPart('gear');setStyleId(style.id)
  }
  const rememberProject = (s,version,id) => {
    const previous = s.drafts[selectionKey] || {}
    s.drafts[selectionKey] = {version,projects:{...previous.projects,[version]:id}}
  }
  const newProject = () => {
    const next = crypto.randomUUID().slice(0,8)
    app.act(s => {
      s.drafts[prefix + '/' + chosenVersion + '/' + next] = {...fresh,name:'New Pack'}
      rememberProject(s,chosenVersion,next)
    })
    setStyleId('');setTab('artwork')
  }
  return <main className="wrap wide studio-page">
    <Back to={'/ac/maker/' + id}>Maker workspace</Back>
    <PageTitle label="CREATOR STUDIO" title="Pack Studio" subtitle={(parent?.name || maker.id) + ' · ' + maker.id}
      action={eligibleParts.length > 0 && <Button variant="outline" to={slotPath(id,version,compatible ? slot : eligibleParts[0].key)}>Equipment slots</Button>}/>
    {!parts.length && <Notice variant="warning">Choose a published Maker release with equipment Parts.</Notice>}
    {maker.owner !== app.state.role && <Notice>Publish this Pack for the selected Maker release and compatible Slots.</Notice>}
    <StudioShell pack tab={tab} change={setTab}
      title={<><Field label="Pack name" value={d.name} disabled={!editable} onChange={name => change({name})}/>
        <Badge color="teal">Parent · V{version || '—'}</Badge></>}
      actions={<><Button size="sm" variant="outline" onClick={newProject} disabled={!editable}>New Pack draft</Button>
        <Button size="sm" variant="outline" disabled={!editable} onClick={() => change({})}>Save draft</Button>
        {pending ? <Button to={'/request/' + pending.id}>Resume Pack publication</Button>
          : <Button disabled={!editable || !!errors.length} onClick={() => setReview({ draft:structuredClone(d), version, key:draftKey, publishKey })}>Review Pack publication</Button>}</>}
      left={<><div className="v4-panel-head"><div><span>Parent Maker</span><strong>Parts &amp; Items</strong><small>Inherited definitions · read only</small></div></div>
        <MakerParts parts={parts} selected={slot} previewHidden={hidden} editable={false} composable={parent?.composable}
          explicitEquipment={parent?.explicitEquipment} onAction={({action,partId}) => {
            if (action === 'select-part') {setPart(partId);setStyleId('')}
            if (action === 'toggle-part-preview') setHidden(prev => prev.includes(partId) ? prev.filter(key => key !== partId) : [...prev,partId])
          }}/>
      </>}
      center={<div className="stack studio-center">
        <Row><strong>Merged preview</strong>{parent && <Badge>{parent.width} × {parent.height}</Badge>}
          {selectedStyle && <Badge color="teal">{selectedStyle.label}</Badge>}</Row>
        {parent && <Composition look={look} parts={merged} width={parent.width} height={parent.height} label="Merged Pack preview"/>}
        <p className="muted">Inherited Maker artwork and the selected Pack Style are composed on the same canvas.</p>
        {selectedPart && <div className="stack">
          <Row><h3>{selectedPart.name} · Pack Styles</h3><Badge>{compatible ? 'Wardrobe Slot' : 'Fixed · read only'}</Badge></Row>
          <div className="item-grid">
            {d.styles.filter(style => style.slot === slot).map(style => <button type="button" key={style.id}
              className={'item-choice ' + (style.id === selectedStyle?.id ? 'active' : '')} aria-pressed={style.id === selectedStyle?.id} onClick={() => setStyleId(style.id)}>
              <Art src={style.asset} alt=""/><span>{style.label}</span>
            </button>)}
          </div>
          {!d.styles.some(style => style.slot === slot) && <small className="muted">No Pack Styles on this Part yet.</small>}
        </div>}
      </div>}
      right={<div className="stack">
        <Field label="Compatible Maker release" disabled={!!requested} value={String(chosenVersion || '')}
          options={maker.versions.map(v => [v.number,'V' + v.number + (v.data.composable ? '' : ' · Fixed')])} onChange={v => {
            app.act(s => rememberProject(s,+v,preferences.projects?.[v] || ''))
            setChosenVersion(+v);setPart('');setStyleId('');setHidden([])
          }}/>
        {!!projects.length && <Field label="Pack draft" value={project} options={[
          ['',app.state.drafts[prefix + '/' + chosenVersion]?.name || 'Default draft'],
          ...projects.filter(([key]) => key !== prefix + '/' + chosenVersion).map(([key,row]) => [key.split('/').at(-1),row.name])
        ]} onChange={v => {app.act(s => rememberProject(s,chosenVersion,v));setStyleId('')}}/>}
        {tab === 'artwork' ? <>
          <h3>Pack contents</h3>
          <Field label="Reserved expansion slot" value={d.reservationKey || ''} options={[[ '', 'Use existing slots only' ],...reservations.map(part => [part.key,part.name])]}
            onChange={reservationKey => change({reservationKey,gift:null,styles:d.styles.filter(s => !reservations.some(p => p.key === s.slot))})}/>
          <Field label="Portable Item gift" value={d.gift?.productId || ''} options={[[ '', 'No portable gift' ],...giftProducts.map(p => [p.id,p.name+' · '+p.slot])]}
            onChange={productId => change({gift:productId ? {productId,styleId:giftProducts.find(p => p.id === productId).styles[0].id} : null})}/>
          {giftProduct && <><Field label="Gift Style" value={d.gift.styleId} options={giftProduct.styles.filter(publicStyle).map(s => [s.id,s.name || s.id])}
            onChange={styleId => change({gift:{...d.gift,styleId}})}/><p className="muted">One instance of this Style is issued into each claiming Soul’s wardrobe from the Product’s remaining supply.</p></>}
          <h3>Reusable Pack styles</h3>
          {selectedPart && <p className="muted">{selectedPart.name} · {compatible ? 'Add a Pack Style' : 'Inherited artwork'}</p>}
          {compatible && editable && <>
            <Field label="Style label" value={styleLabel} onChange={setStyleLabel}/>
            <FileField label="Upload Pack PNG" accept="image/png" onFile={async f => {
              if (d.styles.length >= 12) throw new Error('Keep at most 12 Pack Styles.')
              const image = await readLayer(f,parent)
              const style = {id:crypto.randomUUID().slice(0,8),slot,label:styleLabel.trim() || f.name.replace(/\.png$/i,''),asset:image.asset,fileName:image.name}
              change({styles:[...d.styles,style]});setStyleId(style.id);setStyleLabel('')
            }}/>
            {demo && <Button size="sm" variant="outline" onClick={showExpedition}>Use Expedition Pack sample</Button>}
          </>}
          {selectedStyle && editable && <div className="panel compact stack">
            <Field label="Selected Style name" value={selectedStyle.label} onChange={label => change({
              styles:d.styles.map(row => row.id === selectedStyle.id ? {...row,label} : row)
            })}/>
            <Button size="sm" variant="outline" onClick={() => {change({styles:d.styles.filter(x=>x.id!==selectedStyle.id)});setStyleId('')}}>Remove Style</Button>
          </div>}
          <Field label="Description" area value={d.description} onChange={description => change({description})} disabled={!editable}/>
        </> : <fieldset className="stack" disabled={!editable}>
          <h3>Pack access</h3>
          <Field label="Pack access policy" value={d.accessKind} options={[[ 'PAID','Paid once' ],['FREE','Free claim'],['INCLUDED_WITH_MAKER','Included with Maker access']]} onChange={accessKind => change({accessKind,price:accessKind === 'PAID' ? d.price || 4 : 0})}/>
          {d.accessKind === 'PAID' && <Field label="Access fee (demo USDC)" type="number" min=".01" max="100" step=".01" value={d.price} onChange={price => change({price:+price})}/>}
          {isPaidPack(d) ? <Notice>The purchase applies to one existing Soul from this Maker release. Its Pack access follows that Soul.</Notice> : <>
          <Field label="Pack completion policy" value={d.completion.mode} options={Object.entries(completionLabels)} onChange={v => complete('mode',v)}/>
          {d.completion.mode.includes('PAID') && <Field label="Per-Complete fee (demo USDC)" type="number" min=".01" max="100" step=".01" value={d.completion.price} onChange={v => complete('price',+v)}/>}
          {d.completion.mode.startsWith('FREE_QUOTA') && <Field label="Free completions per wallet" type="number" min="1" max="100" value={d.completion.freeQuota} onChange={v => complete('freeQuota',+v)}/>}
          <Field label="Total completion cap (0 = unlimited)" type="number" min="0" max="1000" value={d.completion.totalCap} onChange={v => complete('totalCap',+v)}/>
          </>}
        </fieldset>}
        {!!errors.length && <Notice variant="warning">{errors.join(' ')}</Notice>}
      </div>}/>
    <section className="panel stack"><Row><h2>Published Packs</h2><Button variant="outline" to={'/ac/player/' + id + (version ? '/v' + version : '')}>Open parent in Player</Button></Row>
      <div className="tiles">{app.state.packs.filter(p => p.makerId === id && (p.status === 'Published' || [p.creator,maker.owner].includes(app.state.role))).map(p =>
        <Tile key={p.id} title={p.name} badge={p.offerPaused ? 'Offer paused' : p.status} subtitle={p.id + ' · V' + (p.makerVersion || 1)} to={'/ac/pack/' + p.id} />)}</div>
    </section>
    {review && <Modal title="Review Pack" onClose={() => setReview(null)}>
      <Meta rows={[[ 'Pack',review.draft.name ],['Maker',id + ' · V' + review.version],['Styles',review.draft.styles.map(s => s.label + ' (' + s.slot + ')').join(', ')],
        ['Expansion slot',reservation?.name || 'Existing slots'],['Portable gift',giftProduct ? giftProduct.name+' · '+packGiftDetail(app.state,review.draft)?.styleName : 'None'],
        ['Access price',currency(review.draft.price)],...(isPaidPack(review.draft) ? [['Purchase target','One existing compatible Soul']]
          : [['Completion policy',completionLabels[review.draft.completion.mode]],['Completion fee',currency(review.draft.completion.mode.includes('PAID') ? review.draft.completion.price : 0)]]),
        ...(!isPaidPack(review.draft) && review.draft.completion.mode.startsWith('FREE_QUOTA') ? [['Free completions per wallet',review.draft.completion.freeQuota]] : []),
        ...(!isPaidPack(review.draft) ? [['Total completion cap',review.draft.completion.totalCap || 'Unlimited']] : [])]}/>
      {packChanged && <Notice variant="warning">The Pack draft changed in another tab. Close and review the current draft before publishing.</Notice>}
      <FormActions onBack={() => setReview(null)}><Button disabled={packChanged} onClick={publishPack}>Publish Pack</Button></FormActions>
    </Modal>}
  </main>
}

export function PublishedReleases() {
  const app = useApp()
  const makers = app.state.makers.filter(maker => maker.status === 'Published' && maker.versions.length)
  const [makerId, selectMaker] = useState('')
  const maker = makers.find(row => row.id === makerId)
  const [versionNumber, selectVersion] = useState('')
  const release = maker?.versions.find(row => String(row.number) === versionNumber)
  return <main className="wrap narrow">
    <Back to="/ac/templates">Templates</Back>
    <PageTitle label="TEMPLATE PLAZA" title="Published Maker releases"
      subtitle="Choose the Maker ID and version the creator shared to open that exact release in Player." />
    <section className="panel stack">
      <Field label="Maker ID" value={makerId} options={[['','Choose a Maker'],...makers.map(row => [row.id,row.id + ' · ' + row.versions.at(-1).data.name])]}
        onChange={value => { selectMaker(value); selectVersion('') }}/>
      <Field label="Published version" disabled={!maker} value={versionNumber}
        options={[['','Choose a version'],...(maker?.versions || []).map(row => [String(row.number),'V' + row.number])]} onChange={selectVersion}/>
      {release && <Meta rows={[[ 'Maker',release.data.name ],['License',release.data.license],['Access',currency(release.data.accessFee)]]}/>}
      <FormActions><Button disabled={!release} to={release ? '/ac/player/' + maker.id + '/v' + release.number : undefined}>Open exact release in Player</Button></FormActions>
    </section>
  </main>
}
export function PlayerBrowser() {
  const app = useApp()
  const [search, setSearch] = useState('')
  const [category,setCategory] = useState('All')
  const all = app.state.makers.filter(m => m.status === 'Published')
  const published = all.filter(m => {
    const data = m.versions.at(-1).data
    const query = search.trim().toLowerCase()
    const haystack = [data.name,data.tags,data.description,data.license,roles[m.owner].name].join(' ').toLowerCase()
    return haystack.includes(query) && (category === 'All' || haystack.includes(category.toLowerCase()))
  })
  return <main className="wrap wide template-page">
    <section className="plaza-heading">
      <div><div className="eyebrow">TEMPLATE PLAZA</div><h1>Choose an artist-made template, then make your OC</h1>
        <p className="muted">Choose a Maker, combine Parts and save the character with its recipe, license, provenance and Soul ID.</p></div>
      <div className="plaza-stats"><div><strong>{all.length}</strong><span>Published Makers</span></div><div><strong>{app.state.packs.length}</strong><span>Packs</span></div><div><strong>Demo</strong><span>Local wallet</span></div></div>
    </section>
    <section className="plaza-search">
      <Field label="Search" value={search} onChange={setSearch} placeholder="Search style, creator, license…" />
      <Row>{['All','TINY','Archive','Fantasy','Chibi'].map(cat => <Button size="sm" variant="outline" className={category === cat ? 'plaza-active' : ''} key={cat} onClick={() => setCategory(cat)}>{cat}</Button>)}</Row>
    </section>
    <section className="panel stack"><PageTitle title="OC Maker Library" label="TEMPLATES" subtitle="Browse the published Makers and check their licenses in Player." action={<Button to="/ac/studio">Creator Studio <ArrowRight size={15}/></Button>} />
      <div className="tiles">{published.map(m => {
        const data = m.versions.at(-1).data
        return <Tile key={m.id} title={data.name} subtitle={data.description} src={data.cover || (m.id === 'MAKER-TINY' ? ART.a : undefined)} badge={'Published · V' + m.versions.length}
          to={'/ac/player/' + m.id}><span className="muted">{data.license}</span><Button size="sm" to={'/ac/player/' + m.id}>Open Player <ArrowRight size={14}/></Button></Tile>
      })}</div>{!published.length && <Notice>No published Makers match this search.</Notice>}</section>
    <section className="panel stack"><Row><div><span className="eyebrow">DEMO RUNTIME</span><h3>Animacraft and Soulidity</h3></div><span className="spacer"/><Button variant="outline" to="/so/home">Explore Soulidity <ArrowRight size={15}/></Button></Row>
      <p className="muted">The preview shares Maker, OC and Soul records between both products in this browser.</p></section>
  </main>
}
function packAllowed(s,p) { return s.connected && packOwned(s,s.role,p) }
function playerParts(parts,packs) {
  return parts.map(p => ({
    ...p,items:[...p.items,...packs.flatMap(pack => packStyles(pack).filter(style => style.slot === p.key).map(style => ({
      id:packItemKey(pack,style),name:style.label,styles:[{...newStyle('default','Pack Style'),asset:style.asset}],
    })))],
  }))
}
function PlayerPacks({ packs, parts, look, version, makerId, view, setView, canEdit, onSelect, targetId, onCreateSoul, trial, onTrial }) {
  const app = useApp()
  const pack = packs.find(p => p.id === view?.id)
  const open = (id, choosing = false) => setView({ id, choosing })
  if (!pack) return <>
    <h2>Packs</h2>
    <p className="muted">Choose a Pack for a compatible V{version} Soul you own.</p>
    {packs.map(p => {
      const paid=isPaidPack(p)
      const held=paid && app.state.connected && app.state.souls.find(s=>s.owner===app.state.role && (!targetId || s.id===targetId) && soulPackPass(s,p.id))
      const owned = paid ? !!held : packAllowed(app.state,p)
      const styles = packStyles(p)
      const gift = packGiftDetail(app.state,p)
      return <section className="panel stack compact" key={p.id}>
        <div className="player-pack-summary">
          {paid && !p.cover ? <Boxes size={28} aria-hidden="true"/> : <Art className="player-pack-cover" src={p.cover || styles[0]?.asset || gift?.asset} alt="" />}
          <div className="stack compact"><Row><strong>{p.name}</strong>{owned && <Badge color="success">Owned</Badge>}
            {Object.values(look).some(item => packIdFor(item) === p.id) && <Badge color="teal">In use</Badge>}</Row>
            <p className="muted">{[styles.length ? styles.length+' reusable styles' : '',p.gift ? '1 portable gift' : '',p.extensionPart?.name].filter(Boolean).join(' · ')} · {p.accessKind === 'INCLUDED_WITH_MAKER' ? 'Included with Maker' : p.price ? currency(p.price) + ' once' : 'Free'}</p>
          </div>
        </div>
        <p>{p.description}</p>
        {paid && <details><summary>Pack info</summary><p>{p.extensionPart ? 'Unlocks '+p.extensionPart.name+'. ' : ''}{gift ? 'Includes one portable Item. ' : ''}For one Soul from {makerId} V{version}.</p></details>}
        <Row>{paid && !held && styles[0]?.asset && <Button size="sm" variant="outline" onClick={()=>onTrial(trial?.pack.id===p.id?null:{pack:p,style:styles[0]})}>{trial?.pack.id===p.id?'End free trial':'Free trial'}</Button>}
          {paid ? <Button size="sm" to={packPlayerPath(p,held?.id || targetId)}>{held?'Load Pack':'Buy Pack · '+currency(p.price)}</Button>
          : <Button size="sm" variant="outline" onClick={() => open(p.id,owned)}>{owned?'Load Pack':'Get free Pack'}</Button>}
          {!paid && owned && styles.some(s=>parts.some(part=>part.key===s.slot)) && <Button size="sm" variant="outline" onClick={() => open(p.id,true)}>Show Pack Styles</Button>}</Row>
      </section>
    })}
    {!packs.length && <Notice>No Packs match this Maker version.</Notice>}
  </>

  const owned = packAllowed(app.state,pack)
  const paid = isPaidPack(pack)
  if (paid) return <><Row><Button size="sm" variant="outline" to={'/ac/player/'+makerId+'/v'+version+'/packs'+(targetId?'/'+targetId:'')}>All Packs</Button></Row>
    <PackOffer id={pack.id} playerPath={'/ac/player/'+makerId+'/v'+version+'/'+pack.id} targetId={targetId} onCreateSoul={onCreateSoul} onPreviewStyle={style=>onTrial({pack,style,owned:true})}/></>
  const choosing = owned && view.choosing
  const styles = packStyles(pack)
  const gift = packGiftDetail(app.state,pack)
  const hasMintStyles = styles.some(s=>parts.some(part=>part.key===s.slot))
  const pending = activeRequest(app.state,'pack-access/' + pack.id)
  const included = pack.accessKind === 'INCLUDED_WITH_MAKER'
  const policy = pack.completion || { mode:'UNLIMITED_FREE' }
  const returnTo = '/ac/player/' + makerId + '/v' + version + '/' + pack.id
  return <>
    <Row><Button size="sm" variant="outline" onClick={() => choosing ? open(pack.id) : setView(null)}>{choosing ? 'Back to Pack details' : 'All Packs'}</Button></Row>
    <div className="stack compact"><Row><h2>{pack.name}</h2>{owned && <Badge color="success">Owned</Badge>}</Row><p>{pack.description}</p></div>
    {!choosing && <>
      <Meta rows={[[ 'Maker release', 'V' + version ],['One-time access',included ? 'Included with Maker' : currency(pack.price)],
        ['Player Complete',completionLabels[policy.mode]],...(policy.price ? [['Applicable per-Complete fee',currency(policy.price)]] : []),
        ...(policy.freeQuota ? [['Free completions per wallet',policy.freeQuota]] : []),...(policy.totalCap ? [['Total completion cap',policy.totalCap]] : [])]} />
      <p className="muted">Player access lets this wallet use reusable styles during creation. Claim the wardrobe Pack on the completed Soul to receive its slot and portable gift.</p>
    </>}
    <h3>{choosing ? 'Pack styles' : 'Pack contents'}</h3>
    {!choosing && gift && <div className="inline-item"><Art className="pack-gift-art" src={gift.asset} alt=""/><span><strong>{gift.name} · {gift.styleName}</strong><small>Portable Item gift · delivered to the wardrobe after claiming for an existing Soul</small></span></div>}
    {choosing && <p className="muted">Choosing a style replaces the item in its listed part. All other selections stay in place.</p>}
    <div className="item-grid">{styles.map(style => {
      const item = packItemKey(pack,style)
      const part = parts.find(p => p.key === style.slot)
      const active = look[style.slot] === item
      const content = <><Art src={style.asset} alt={choosing ? '' : style.label}/><span>{style.label}</span><small>{part?.name || style.slot}</small></>
      return choosing
        ? <button key={style.id} type="button" className={'item-choice' + (active ? ' active' : '')} aria-label={style.label} aria-pressed={active}
            disabled={!canEdit || !part} onClick={() => onSelect(style.slot,item,pack)}>{content}</button>
        : <div key={style.id} className="item-choice player-pack-preview">{content}</div>
    })}</div>
    {!choosing && <Row>
      <Button variant="outline" to={'/so/pack/' + pack.id}>Claim for an existing Soul</Button>{!hasMintStyles ? null : owned ? <Button onClick={() => open(pack.id,true)}>Show Pack Styles</Button>
        : pending ? <Button to={'/request/' + pending.id}>Open Pack access request</Button>
        : pack.offerPaused ? <Badge color="gold">New claims paused</Badge>
        : included ? <Badge>Requires Maker access</Badge>
        : <Button onClick={() => requestPackAccess(app,pack,returnTo)}>{pack.price ? 'Review Pack purchase' : 'Claim free Pack'}</Button>}
    </Row>}
  </>
}
export function Player({ id, pinned, initialPack, targetId }) {
  const app = useApp()
  const m = app.state.makers.find(m => m.id === id)
  const latest = m?.versions.at(-1)
  const baseKey = app.state.role + '/' + id
  const pinnedNumber = /^v\d+$/.test(pinned || '') ? Number(pinned.slice(1)) : 0
  const baseSaved = app.state.players[baseKey]
  const key = pinnedNumber && pinnedNumber !== (baseSaved?.version || latest?.number) ? baseKey + '/' + pinnedNumber : baseKey
  const saved = app.state.players[key]
  const version = pinnedNumber ? m?.versions.find(v => v.number === pinnedNumber) : m?.versions.find(v => v.number === saved?.version) || latest
  const d = version?.data
  const inactive=d && releaseStatus(m,version.number)!=='Active'
  const heldPasses=app.state.connected ? app.state.souls.filter(s=>s.owner===app.state.role && (!targetId || s.id===targetId) && s.makerId===id && s.makerVersion===version?.number).flatMap(s=>Object.keys(s.packPasses || {})) : []
  const [tab, setTab] = useState(initialPack || inactive ? 'packs' : 'components')
  const [packTrial,setPackTrial]=useState(null)
  const [partKey, setPart] = useState('body')
  const [packView,setPackView] = useState(initialPack ? { id:initialPack } : null)
  const [modal, setModal] = useState('')
  const [busy, setBusy] = useState(false)
  if (!d || inactive && (!heldPasses.length || !!initialPack && initialPack!=='packs' && !heldPasses.includes(initialPack))) return <main className="wrap narrow"><Notice>This Maker is unavailable in Player. Open a published Maker.</Notice><Button to="/ac/templates">Templates</Button></main>
  const offer = mintOffer(app.state,id,version.number)
  const empty = { version: version.number, licensed: false, run: 1, look: suggestedLook(d.parts), styles: {}, swatch: 'default', profile: { name: id === 'MAKER-TINY' ? 'TINY Starfarer' : d.name, description: d.description, world: d.world, tags: d.tags }, persona: d.persona, memory: d.memory, history: [], transparent: false, exportSize: 'Original size' }
  const session = saved || empty
  const completeKey = 'player-complete/' + id + (key === baseKey ? '' : '/v' + session.version) + '/' + session.run
  const pending = activeRequest(app.state,completeKey)
  const done = app.state.requests.find(r => r.actor === app.state.role && r.key === completeKey && r.status === 'complete')
  const packs = app.state.packs.filter(p => (!inactive || heldPasses.includes(p.id)) && (p.status==='Published' || app.state.connected && app.state.souls.some(s=>s.owner===app.state.role && soulPackPass(s,p.id))) && p.makerId===id && (!p.makerVersion || p.makerVersion===session.version))
  const tracks = playerParts(d.parts,packs.filter(p => packAllowed(app.state,p)))
  const blockedPaidSelections = Object.values(session.look).some(value => isPaidPack(packs.find(pack => pack.id === packIdFor(value))))
  const look = blockedPaidSelections ? Object.fromEntries(Object.entries(session.look).map(([part,value]) =>
    [part,isPaidPack(packs.find(pack => pack.id === packIdFor(value))) ? empty.look[part] : value])) : session.look
  const excluded = selectionExcluded(d,look)
  const defaultExcluded = selectionExcluded(d,starterSelection(d.parts))
  const usedPacks = Object.values(look).map(packIdFor).filter(Boolean)
  let packQuote = [], packIssue = ''
  try { packQuote = packCompletionQuote(app.state,app.state.role,usedPacks) } catch(e) { packIssue = e.message }
  const packFee = Math.round(packQuote.reduce((sum,row) => sum + row.amount,0) * 10000) / 10000
  const track = d.parts.find(p => p.key === partKey) || d.parts[0]
  const selected = track?.items.find(i => i.id === look[track.key])
  const equippedPack = track && packs.find(p => p.id === packIdFor(look[track.key]))
  const equippedStyle = equippedPack && packStyles(equippedPack).find(s => s.slot === track.key && packItemKey(equippedPack,s) === look[track.key])
  const tint = session.swatch === 'default' ? undefined : d.colors.find(c => c.id === session.swatch)?.value
  const currentDetails = { ...session.profile, persona:session.persona, memory:session.memory, tint, exportMode:session.exportSize }
  const changedSinceReview = pending && (JSON.stringify(pending.payload.selections || pending.payload.look) !== JSON.stringify(look)
    || JSON.stringify(pending.payload.styleRefs) !== JSON.stringify(session.styles)
    || Object.entries(currentDetails).some(([field,value]) => pending.payload[field] !== value))
  const access = makerAccess(app.state,app.state.role,id,session.version)
  const set = fn => app.act(s => {
    if (!s.connected) throw new Error('Connect a demo wallet to continue.')
    s.players[key] ||= structuredClone(empty)
    fn(s.players[key])
  })
  const profile = (key,value) => set(s => { s.profile[key] = value })
  const itemSelect = (part,item,pack) => {
    if (pack && !packAllowed(app.state,pack)) return app.flash('Connect a wallet with access to this Pack.')
    set(s => {
      const next = { ...s.look, [part]:item }
      if (selectionExcluded(d,next)) throw new Error('This combination is excluded by the Maker rule.')
      s.history.push({ look:s.look, styles:s.styles })
      s.look = next
      s.styles = { ...s.styles }
      delete s.styles[part]
    })
  }
  const setStyle = id => set(s => { s.history.push({ look: { ...s.look }, styles: { ...s.styles } }); s.styles[track.key] = id })
  const renderOpts = { parts: tracks, styles: session.styles, width: d.width, height: d.height, tint, transparent: session.transparent }
  const trial=tab==='packs' && (!packTrial?.owned || heldPasses.includes(packTrial.pack.id)) ? packTrial : null
  const trialParts=trial ? [...tracks] : []
  if(trial && !trialParts.some(p=>p.key===trial.style.slot) && trial.pack.extensionPart?.key===trial.style.slot)
    trialParts.splice(1,0,trial.pack.extensionPart)
  const previewTracks=trial ? trialParts.map(p=>p.key===trial.style.slot ? {...p,items:[{id:'pack-try-on',styles:[{id:'preview',asset:trial.style.asset,visible:true}]}]} : p) : tracks
  const exportOpts = session.exportSize === 'Standard size' ? { ...renderOpts, width: Math.min(d.width,800), height: Math.round(d.height * Math.min(d.width,800) / d.width) } : renderOpts
  async function complete() {
    if (!app.state.connected) { app.wallet(); return }
    if (excluded || packIssue || offer.issue) return
    setBusy(true)
    try {
      const canvas = document.createElement('canvas')
      await paint(canvas,look,renderOpts)
      const art = await new Promise(resolve => canvas.toBlob(resolve,'image/png'))
      if (!art) throw new Error('Preview is unavailable. Try exporting again.')
      const cover = await storeFile(art)
      const draft = {
        ...session.profile, mintOfferRev:offer.revision, mintGift:offer.gift, origin: 'Animacraft', makerId: id, makerVersion: session.version, cover,
        creator: app.state.role, sourceCreator: m.owner, royalty: d.royalty, sourceRoyalty: d.sourceRoyalty,
        look: hasDeclaredSlots(d) ? look : null, selections:look, styleRefs: session.styles, tint, tracks:d.parts, wardrobeDefinition:wardrobeDefinition(d), attachedPacks:[...new Set(usedPacks)], packQuote, packFee, persona: session.persona, memory: session.memory,
        completeFee: +d.completeFee, exportMode: session.exportSize,
      }
      app.request({ key: completeKey, kind: 'complete', title: 'Player Complete', payload: draft,
        phases: [phase('Store the selected OC artwork and content',.04),phase('Complete OC and create Soul',.06 + Number(d.completeFee) + packFee,'createSoul')] })
    } catch (e) { app.flash(e.message) } finally { setBusy(false) }
  }
  return <main className="wrap wide">
    <Back to="/ac/templates">Templates</Back>
    <section className="v4-player-shell">
      <header className="v4-player-header"><div><span className="v4-eyebrow">PLAYER</span><h1>{d.name}</h1><Badge color="teal">V{session.version}</Badge><p>{d.description}</p>{latest.number > session.version && <Link to={'/ac/player/' + id + '/v' + latest.number}>Open V{latest.number} Player</Link>}</div>
        <Row><Button size="sm" variant="outline" onClick={() => setModal('license')}>Maker license</Button><Button size="sm" variant="outline" to={'/ac/maker/' + id}>Return to Maker</Button></Row></header>
      <nav className="player-tabs" aria-label="Player tools">{[['components','Components'],['identity','Identity'],['soul','Soul Content'],['packs','Packs']].map(([key,label]) => <Button size="sm" className={tab === key ? 'active' : ''} variant="outline" key={key} disabled={inactive && key!=='packs'} onClick={() => {setPackTrial(null);setTab(key)}}>{label}</Button>)}</nav>
      <div className="player-grid">
        <div className="player-canvas stack"><Row><Badge color="teal">Live OC preview</Badge><small>{d.width} × {d.height}</small></Row>
          <Composition {...renderOpts} parts={previewTracks} look={trial ? {...look,[trial.style.slot]:'pack-try-on'} : look} label="Player character preview" />
          {trial && <Row><Badge color="teal">{trial.owned?'Pack preview':'Free trial'}</Badge><span>{trial.style.label}</span><Button size="sm" variant="outline" onClick={()=>setPackTrial(null)}>Restore character</Button></Row>}
          {track && canAuthorSlot(app.state,m,version.number,track.key) && <Button variant="outline" to={'/ac/items/'+id+'/v'+version.number+'/'+track.key}>Create Item for this slot</Button>}
          {excluded && <Notice variant="warning">The selection conflicts with a Maker rule. Change one of the selected items before completing.</Notice>}
          <Row><Button size="sm" variant="outline" disabled={!session.history.length} onClick={() => set(s => Object.assign(s,s.history.pop()))}><RotateCcw size={14}/> Undo</Button>
            <Button size="sm" variant="outline" disabled={!app.state.connected || !session.licensed || defaultExcluded} onClick={() => set(s => Object.assign(s, { look: suggestedLook(d.parts), styles: {}, history: [] }))}>Reset selection</Button>
            <span className="spacer"/><Button className="primary" disabled={inactive || !session.licensed || !access} onClick={() => app.state.connected ? setModal('export') : app.wallet()}>Export &amp; Complete <ArrowRight size={15}/></Button></Row>
        </div>
        <div className="player-inspector stack">
          {tab === 'components' && <><div><span className="eyebrow">PLAYER PICKER</span><h2>Parts &amp; Styles</h2></div>
            <h3>Parts</h3><div className="item-grid picker-tiles" role="group" aria-label="Parts">{d.parts.map(p=><ThumbnailChoice key={p.key} name={p.name} active={p.key===track?.key} src={partThumbnail(p,look[p.key],session.styles[p.key])} onClick={()=>setPart(p.key)}/>)}</div>
            {equippedStyle && <Notice><strong>{equippedStyle.label}</strong> is equipped from {equippedPack.name}. <Button size="sm" variant="outline" onClick={() => {
              setPackView({ id:equippedPack.id, choosing:true }); setTab('packs')
            }}>View equipped Pack</Button></Notice>}
            {track && <><h3>{track.name} Items</h3><div className="item-grid picker-tiles" role="group" aria-label="Items">{[...track.items,...(track.required ? [] : [{id:'none',name:'None',styles:[]}])].map(i=>
              <ThumbnailChoice key={i.id} name={i.name} active={look[track.key]===i.id} src={itemThumbnail(i,look[track.key]===i.id?session.styles[track.key]:undefined)} disabled={!session.licensed || !access} onClick={()=>itemSelect(track.key,i.id)}/>)}</div></>}
            {selected?.styles.length>0 && <><h3>Styles</h3><div className="item-grid picker-tiles" role="group" aria-label="Styles">{selected.styles.map(s=>
              <ThumbnailChoice key={s.id} name={s.name} src={s.asset} active={s.id===(session.styles[track.key]||selected.styles[0].id)} disabled={!session.licensed || !access} onClick={()=>setStyle(s.id)}/>)}</div></>}
            <Field label="Smart Color" value={session.swatch} options={d.colors.map(c => [c.id,c.name])} disabled={!session.licensed || !access} onChange={v => set(s => { s.swatch = v })} />
          </>}
          {tab === 'identity' && <><h2>OC Identity</h2>{[['OC Name','name'],['Description','description'],['World','world'],['Tags','tags']].map(([label,key]) => <Field key={key} label={label} area={key === 'description'} value={session.profile[key]} onChange={v => profile(key,v)} />)}</>}
          {tab === 'soul' && <><h2>Living Content</h2><TextContent label="Persona" name="soul.md" value={session.persona} onChange={v => set(s => { s.persona = v })} /><TextContent label="Initial memory" name="memory.md" value={session.memory} onChange={v => set(s => { s.memory = v })} />
            <Button variant="outline" onClick={async () => { const sample = await loadSample(1); set(s => { s.persona = sample.persona; s.memory = sample.memory }) }}>Use TINY source documents</Button></>}
          {tab === 'packs' && <PlayerPacks packs={packs} parts={d.parts} look={look} version={session.version} makerId={id}
            trial={trial} onTrial={setPackTrial} targetId={targetId} onCreateSoul={()=>{setPackView(null);setTab('components')}} view={packView} setView={setPackView} canEdit={session.licensed && access} onSelect={itemSelect} />}
          {done && <Notice variant="success">This OC was completed. <Link to={'/request/' + done.id}>Open result</Link></Notice>}
          {pending && <Button variant="outline" to={'/request/' + pending.id}>Resume Player Complete</Button>}
        </div>
      </div>
    </section>
    {((!session.licensed && tab!=='packs') || modal === 'license') && modal !== 'export' && <Modal title={d.name} label="ORIGINAL CHARACTER MAKER" onClose={() => session.licensed ? setModal('') : app.nav('/ac/templates')}>
      <Meta rows={[[ 'Creator',roles[m.owner].name ],['Maker',id],['Style','Original Character'],['License',d.license],['Version',session.version],['Access',currency(d.accessFee)],...(app.state.connected ? [['Demo wallet',roles[app.state.role].name]] : [])]} />
      <Notice variant="warning">Follow the creator policy when using this Maker.</Notice>
      <FormActions onBack={() => app.nav('/ac/templates')} back="Back to Templates">
        {packs.length>0 && <Button variant="outline" onClick={()=>{setModal('');setTab('packs')}}>Browse Packs</Button>}
        {app.state.connected && <Button variant="outline" onClick={app.wallet}>Switch demo wallet</Button>}
        {!app.state.connected ? <Button onClick={app.wallet}>Connect demo wallet</Button> : !access
          ? <Button onClick={() => requestMakerAccess(app,id,session.version,d.accessFee)}>Get Maker access</Button>
          : <Button onClick={() => { set(s => { s.licensed = true }); setModal('') }}>Start making</Button>}
      </FormActions>
    </Modal>}
    {modal === 'export' && app.state.connected && <Modal title="Final OC preview" label="PLAYER EXPORT" wide onClose={() => setModal('')}>
      <div className="split export-preview"><Composition look={look} {...renderOpts} /><div className="stack">
        <h3>{session.profile.name || 'Untitled OC'}</h3><Meta rows={[[ 'Maker',id ],['License',d.license],['Maker completion fee',currency(d.completeFee)],...(packQuote.length ? [['Pack completion fees',currency(packFee)]] : []),['Format','PNG + recipe JSON']]} />
        <ReleaseWardrobeSummary data={d} version={version.number}/>
        {offer.gift && <Notice>Mint includes one transferable Item with Style: {offer.product?.name} · {offer.style?.name}. It starts in this Soul’s wardrobe and can be returned to your wallet.</Notice>}
        {offer.issue && <Notice variant="warning">{offer.issue}</Notice>}
        <Field label="Export size" value={session.exportSize} options={['Standard size','Original size']} onChange={v => set(s => { s.exportSize = v })} />
        <CheckField label="Transparent background" checked={session.transparent} onChange={v => set(s => { s.transparent = v })} />
        {changedSinceReview && <Notice>The editing preview differs from the saved request. Resume to see and sign the original OC, or stop that request to review these edits.</Notice>}
        {packIssue && <Notice variant="warning">{packIssue} Edit the selection or check this wallet's Pack access.</Notice>}
        {packQuote.length > 0 && <Meta rows={packQuote.map(row => [row.name,currency(row.amount) + (row.remaining == null ? '' : ' · ' + row.remaining + ' free left')])} />}
        <Notice>Downloads save a file. Player Complete issues this OC as a Soul in the connected demo wallet.</Notice>
      </div></div>
      <FormActions onBack={() => setModal('')} back="Continue editing">
        <Button variant="outline" onClick={() => download('oc-recipe.json',{ schema:'animacraft.demo-recipe.v1', makerId: id, version: session.version, selections: look, styles: session.styles, profile: session.profile, swatch: session.swatch })}><Download size={14}/> Recipe JSON</Button>
        <Button variant="outline" onClick={async () => { try { await exportPNG(session.profile.name || 'OC',look,exportOpts) } catch(e) { app.flash(e.message) } }}>Download PNG</Button>
        {done ? <><Button to={'/request/' + done.id}>Open completed Soul</Button><Button variant="outline" onClick={() => { set(s => { s.run++ }); setModal('') }}>Start another OC</Button></>
          : pending ? <Button to={'/request/' + pending.id}>Resume Player Complete</Button>
          : <Button disabled={busy || excluded || !!offer.issue || !!packIssue || !session.profile.name.trim() || !session.persona.trim()} onClick={complete}>{busy ? 'Preparing…' : 'Player Complete'}</Button>}
      </FormActions>
    </Modal>}
  </main>
}
