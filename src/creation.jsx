import React, { useState } from 'react'
import { ArrowRight, Check, FileJson, Files, Image, Plus } from 'lucide-react'
import { activeRequest, ART, creationPhases, currency, originalNft, ownerAsset, pathNames, roles } from './model'
import { download, getFile, loadSample, storeFile } from './files'
import { FlowBar } from './vendor/flow-bar'
import { Art, Back, Badge, Button, CheckField, CoverPicker, Field, FileField, FormActions, Link, Meta, Notice, PageTitle, Row, SoulPortrait, TextContent, Tile, useApp } from './ui'
import { TradeActions } from './trade'
import { LayerSetup, layeredReady } from './equipment-ui'
import { isSlot, starterSelection } from './equipment'
import { Composition } from './ui'

export const stages = {
  create: ['Basic Info','Living Content','Preview & Confirm','Pay Fee','Result'],
  import: ['Source','Upload','Field Mapping','Preview & Confirm','Pay Fee','Result'],
  join: ['Choose NFT','Living Content','Preview & Confirm','Pay Fee','Result'],
  collection: ['Collection Info','Add Souls','Preview & Launch','Pay Fee','Result'],
  member: ['Basic Info','Living Content','Preview & Confirm','Pay Fee','Result'],
}
const defaults = { name: '', description: '', tags: 'oc, archive', cover: '', persona: '', memory: '', royalty: 5, skills: null, list: false, listPrice: 10, capacity: 8, floor: 4, tradable: true, members: [], batchMode: 'later', sourceType: 'JSON file', mapping: {}, appearance:'cover', uploadedWardrobe:null }
const emptyImportSource = {
  source:null, sourceName:'', mapping:{}, name:'', description:'', cover:'', persona:'', memory:'',
  skills:null, appearance:'cover', uploadedWardrobe:null, list:false,
}
const memberDescription = ['An archive courier who preserves stories in the Neon Archive.','A route-finding companion who guides couriers through the Neon Archive.']
async function exampleMember(i) {
  return { ...await loadSample(i), name: 'TINY ' + (i === 1 ? 'Starfarer' : 'Wayfinder'), description: memberDescription[i - 1], world: 'Neon Archive', tags: 'oc, archive', royalty: 5, origin: 'Collection member' }
}
function parseCSV(raw) {
  const rows = []
  let row = [], cell = '', quoted = false
  for (let i = 0; i <= raw.length; i++) {
    const ch = raw[i]
    if (ch === '"') {
      if (quoted && raw[i + 1] === '"') { cell += '"'; i++ } else quoted = !quoted
    } else if (!quoted && (ch === ',' || ch === '\n' || ch === undefined)) {
      row.push(cell.trim()); cell = ''
      if (ch !== ',') { if (row.some(Boolean)) rows.push(row); row = [] }
    } else if (ch !== '\r' && ch !== undefined) cell += ch
  }
  if (quoted) throw new Error('The CSV contains an unclosed quoted field.')
  return rows
}
async function parseMembers(files) {
  const path = f => f.webkitRelativePath || f.name
  const table = files.find(f => /\.csv$/i.test(f.name))
  if (!table) throw new Error('Include template.csv at the top of the folder.')
  const [header, ...rows] = parseCSV(await table.text())
  if (!header || header[0] !== 'Soul Name' || !rows.length || rows.length > 30) throw new Error('Use the template columns and include 1 to 30 member rows.')
  return Promise.all(rows.map(async ([name, description, tags, royalty], i) => {
    const find = re => files.find(f => re.test(f.name) && path(f).split('/').at(-2) === String(i + 1))
    const image = find(/^image\.(png|webp|jpe?g)$/i), persona = find(/^soul\.md$/i), memory = find(/^memory\.md$/i)
    if (!name || !image || !persona || !memory) throw new Error('Row ' + (i + 1) + ' requires a name and a numbered folder with image, soul.md and memory.md.')
    const rate = Number(royalty || 0)
    if (!Number.isFinite(rate) || rate < 0 || rate > 25) throw new Error('Row ' + (i + 1) + ' needs a royalty between 0 and 25%.')
    return { name, description, tags, royalty: rate, cover: await storeFile(image), persona: await persona.text(), memory: await memory.text(), origin: 'Collection member' }
  }))
}
export function Creation({ kind, target }) {
  const app = useApp()
  const key = 'creation/' + kind + (target ? '/' + target : '')
  const draftKey = app.state.role + '/' + key
  const d = app.state.drafts[draftKey] || { ...defaults, step: 0 }
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [working, setWorking] = useState(false)
  const pending = activeRequest(app.state,key)
  const last = app.state.requests.find(r => r.actor === app.state.role && r.key === key && r.status === 'complete')
  const c = target && ownerAsset(app.state,'collection',target)
  const set = patch => app.act(s => {
    if (!s.connected || s.role !== app.state.role) throw new Error('Connect the draft wallet.')
    s.drafts[draftKey] = { ...d, ...s.drafts[draftKey], ...patch }
  })
  function jump(step) { setError(''); set({ step }); window.scrollTo(0,0) }
  function validate(condition, message) {
    if (!condition) { setError(message); return false }
    return true
  }
  const eligible = app.state.connected && (kind !== 'join' || app.state.role === originalNft.owner) && (kind !== 'member' || (c && c.creator === app.state.role && c.members.length < c.capacity))
  const name = pathNames[kind]
  const steps = stages[kind]
  if (!steps) return <main className="wrap"><Notice>Choose a creation path.</Notice><Button to="/so/home">Soulidity home</Button></main>
  const previewStep = kind === 'import' ? 3 : 2
  const current = Math.min(d.step, previewStep)
  const isCollection = kind === 'collection'
  const canLayer = ['create','import','member','join'].includes(kind)
  const layered = canLayer && d.appearance === 'layers'
  const validAppearance = !layered || layeredReady(d.uploadedWardrobe)
  const joinedAlready = kind === 'join' && app.state.souls.some(s => s.nftId === originalNft.id)
  const setField = (key, value) => set({ [key]: value })
  const field = (label, key, props = {}) => <Field label={label} value={d[key]} onChange={v => setField(key,props.type === 'number' ? +v : v)} {...props} />
  const useExample = async (contentOnly = false) => {
    setWorking(true); setError('')
    try {
      if (isCollection) {
        set({ name: 'TINY Archive Couriers', description: 'Couriers who preserve stories and map routes through the Neon Archive.', cover: ART.way, capacity: 8, floor: 4, royalty: 5 })
      } else {
        const sample = await exampleMember(kind === 'member' ? 2 : 1)
        const content = { persona:sample.persona, memory:sample.memory, skills:'./assets/oc/skills.zip' }
        if (contentOnly) set({ ...content, ...(kind === 'import' && !d.cover ? { cover:sample.cover } : {}) })
        else set({ ...sample,...content, ...(kind === 'import' && d.source ? mapped(d.source,d.mapping) : {}) })
      }
    } catch (e) { setError(e.message) } finally { setWorking(false) }
  }
  function mapped(source, mapping) {
    const values = {}
    for (const [from,to] of Object.entries(mapping)) if (to) values[to] = String(source[from] || '')
    return values
  }
  async function parseImport(file) {
    setWorking(true)
    set(emptyImportSource)
    try {
      await readImport(file)
    } catch (error) {
      setError('Could not parse ' + file.name + '. Select a valid source before continuing.')
      throw error
    } finally {
      setWorking(false)
    }
  }
  async function readImport(file) {
    if (file.size > 1024 * 1024) throw new Error('Select a source file under 1 MB.')
    const raw = await file.text()
    let parsed
    if (d.sourceType === 'CSV row') {
      const [cols, row] = parseCSV(raw)
      if (!cols || !row) throw new Error('A CSV header and character row are required.')
      parsed = Object.fromEntries(cols.map((k,i) => [k,row[i] || '']))
    } else {
      try { parsed = JSON.parse(raw) } catch { throw new Error('Invalid JSON. Fix the source file and select it again.') }
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !Object.keys(parsed).length) throw new Error('The source must contain one character object.')
    const keys = Object.keys(parsed).filter(k => typeof parsed[k] === 'string')
    if (!keys.length) throw new Error('No text fields are available to map.')
    const mapping = Object.fromEntries(keys.map(k => [k, k === 'name' || k === 'description' ? k : '']))
    set({ source: parsed, sourceName: file.name, mapping, ...mapped(parsed,mapping) })
    setError('')
  }
  function next(e) {
    e.preventDefault()
    if (working) return
    if (current === previewStep) return begin()
    const appearanceStep = kind === 'import' ? 2 : 1
    if (current === appearanceStep && !validate(validAppearance,'Enable the wardrobe and complete at least one Slot with an uploaded PNG.')) return
    if (kind === 'import') {
      if (current === 1 && !validate(d.source, 'Select and parse a valid source file.')) return
      if (current === 2 && !validate(d.name.trim() && d.cover && d.persona.trim() && d.memory.trim(), 'Complete the name, cover, persona, and founding memory.')) return
    } else if (kind === 'join') {
      if (current === 0 && !validate(d.nftId === originalNft.id, 'Select an NFT to continue.')) return
      if (current === 1 && !validate(d.persona.trim() && d.memory.trim(), 'Add the persona and founding memory.')) return
    } else {
      if (current === 0 && !validate(d.name.trim() && d.cover, 'Add a name and choose a cover image.')) return
      if (current === 1 && !isCollection && !validate(d.persona.trim() && d.memory.trim(), 'Add the persona and founding memory.')) return
      if (current === 1 && isCollection && !validate(d.batchMode !== 'bulk' || (d.members.length && d.members.length <= d.capacity), 'Load members that fit the Collection capacity.')) return
    }
    jump(current + 1)
  }
  function begin() {
    if (!eligible) return app.wallet()
    if (!validate(validAppearance,'Return to Living Content and complete the wardrobe setup.')) return
    if (d.list && !layered && !validate(Number.isFinite(d.listPrice) && d.listPrice > 0 && d.listPrice <= 100, 'Enter a listing price between 0 and 100 demo USDC.')) return
    const origin = { create: 'Direct create', import: 'Import', join: 'Personal Join', member: 'Collection member', collection: 'Collection' }[kind]
    const common = { name: d.name.trim(), description: d.description, tags: d.tags, cover: d.cover, persona: d.persona, memory: d.memory, skills: d.skills, royalty: d.royalty, origin,
      listPrice: d.list && !layered ? +d.listPrice : null, ...(layered ? { uploadedWardrobe:d.uploadedWardrobe } : {}) }
    const payload = isCollection ? {
      ...common, capacity: d.capacity, floor: d.floor, tradable: d.tradable, members: d.batchMode === 'bulk' ? d.members : [], listPrice: d.tradable ? common.listPrice : null,
    } : { ...common, ...(kind === 'import' ? { sourceName: d.sourceName, mapping: d.mapping } : {}),
      ...(kind === 'join' ? { nftId: d.nftId, name: 'TINY Starfarer', cover: originalNft.cover } : {}),
      ...(kind === 'member' ? { collectionId: target } : {}),
    }
    app.request({ key, kind, title: name, payload, phases: creationPhases(kind,payload) })
  }
  const title = kind === 'import'
    ? ['Select an import source','Upload source data','Map fields and add content','Ready to Import'][current]
    : kind === 'join' ? ['Select your NFT','Add a Soul layer','Ready to Join'][current]
      : isCollection ? ['Collection Info','Add Souls','Ready to Launch'][current]
        : ['Step 1 · Basic Info','Step 2 · Living Content','Ready to Mint'][current]
  return <>
    <FlowBar steps={steps.map(label => ({ label }))} currentStep={current} className="product-flow" />
    <main className="wrap narrow creation-page">
      <Back to={target ? '/so/collection/' + target : '/so/home'}>{target ? 'Back to Collection' : 'Soulidity home'}</Back>
      <PageTitle label={name.toUpperCase()} title={title} subtitle={target ? 'Collection target · ' + (c?.name || target) : undefined}
        action={<Button size="sm" variant="outline" to={pending ? '/request/' + pending.id : '/requests'}>Choose Creation Recovery</Button>} />
      {['create','import','collection'].includes(kind) && app.state.role !== 'player' && !pending && <Notice>Use the OC Owner wallet for the prepared Starfarer and Collection examples. <button className="text-button" onClick={app.wallet}>Switch demo wallet</button></Notice>}
      {pending && <Notice>Saved request {pending.id} has {pending.cursor} confirmed phase(s). <Link to={'/request/' + pending.id}>Resume original request</Link></Notice>}
      {last && !d.newDraft && !pending && <section className="panel stack">
        <h3>Last completed {name}</h3><p className="muted">Your result remains in My Souls and Saved requests.</p>
        <Row><Button to={'/request/' + last.id}>Open latest result</Button>{!joinedAlready && <Button variant="outline" onClick={() => { set({ ...defaults, step: 0, nftId: null, source: null, newDraft: true }); }}>Start another {isCollection ? 'Collection' : 'Soul'}</Button>}</Row>
      </section>}
      {!eligible && <Notice variant="warning">{kind === 'join' ? 'Personal Join uses the demo NFT Holder wallet.' : kind === 'member' ? 'Only the Collection creator can add members while there is capacity.' : 'Connect a demo wallet to begin.'} <button className="text-button" onClick={app.wallet}>Switch demo wallet</button></Notice>}
      {eligible && (!last || d.newDraft || pending) && !joinedAlready && <form className="stack" onSubmit={next}>
        {current === 0 && kind === 'import' && <section className="panel stack"><p className="muted">Import an existing character file into a new Soul. You can map text fields and upload separate content files.</p>
          <Field label="Source format" options={['JSON file','CSV row']} value={d.sourceType} onChange={v => set({ ...emptyImportSource, sourceType:v })} /></section>}
        {current === 1 && kind === 'import' && <section className="panel stack">
          <p className="muted">Choosing a different source starts a new identity and content draft.</p>
          <FileField label="Source file" accept={d.sourceType === 'CSV row' ? '.csv' : '.json'} onFile={parseImport} current={d.sourceName} disabled={working} />
          {d.sourceType === 'JSON file' && <Button variant="outline" disabled={working} onClick={async () => {
            try { await parseImport(new File([await getFile('./assets/oc/starfarer-import.json')], 'starfarer-import.json')) } catch(e) { setError(e.message) }
          }}><FileJson size={16}/> Use Starfarer JSON sample</Button>}
          {d.source && <Notice variant="success">Parsed {Object.keys(d.source).length} fields from {d.sourceName}.</Notice>}
        </section>}
        {current === 0 && kind === 'join' && <section className="panel stack">
          <p className="muted">Add new Living Content while retaining the original NFT in its current wallet.</p>
          <Field label="Search NFTs" value={search} onChange={setSearch} placeholder="Name or object ID" />
          {(!search || (originalNft.name + ' ' + originalNft.id).toLowerCase().includes(search.toLowerCase())) && <button type="button" className={'select-asset ' + (d.nftId === originalNft.id ? 'active' : '')} onClick={() => set({ nftId: originalNft.id, name: 'TINY Starfarer', description: memberDescription[0], cover: originalNft.cover })}><Art src={originalNft.cover} alt="" /><span><strong>{originalNft.name}</strong><small>{originalNft.id}</small></span>{d.nftId === originalNft.id && <Check size={20}/>}</button>}
        </section>}
        {(current === 0 && !['import','join'].includes(kind) || current === 2 && kind === 'import') && <section className="panel stack">
          {kind === 'import' && <><Row><h3>Field mapping</h3><Button size="sm" variant="outline" onClick={() => jump(1)}>Change source</Button></Row>
            {Object.entries(d.mapping).map(([k,v]) => <div key={k} className="mapping"><span><strong>{k}</strong><small>{String(d.source?.[k])}</small></span><Field aria-label={'Map ' + k} label="Destination" options={[['','Skip'],['name','Name'],['description','Description']]} value={v} onChange={target => {
              const mapping = Object.fromEntries(Object.entries(d.mapping).map(([from,to]) => [from,from === k ? target : to === target ? '' : to]))
              set({ mapping, name: '', description: '', ...mapped(d.source,mapping) })
            }} /></div>)}
            <Notice>Skipped source fields stay in the source file. Upload persona and memory separately below.</Notice></>}
          <Row><span className="eyebrow">BASIC INFO</span><Button size="sm" variant="outline" disabled={working} onClick={() => useExample()}>Use {isCollection ? 'Collection' : kind === 'member' ? 'Wayfinder' : 'Starfarer'} sample</Button></Row>
          {field(isCollection ? 'Collection name' : 'Soul Name','name',{ maxLength: 80 })}{field('Description','description',{area:true,maxLength: 1200})}{!isCollection && field('Tags','tags')}
          <CoverPicker cover={d.cover} onChange={v => setField('cover',v)} />
          {isCollection && <div className="fields two">{field('Capacity','capacity',{type:'number',min:1,max:30,required:true})}{field('Member floor price (demo USDC)','floor',{type:'number',min:0,max:100,step:.01,required:true})}</div>}
          {field(isCollection ? 'Collection royalty (%)' : 'Creator royalty (%)','royalty',{type:'number',min:0,max:25,step:.1,required:true})}
          {isCollection && <><CheckField label="Collection rights are tradable" checked={d.tradable} onChange={v => setField('tradable',v)}/>{!d.tradable && <Notice>The Collection Right will remain permanently bound to the creator wallet.</Notice>}</>}
        </section>}
        {((kind === 'import' && current === 2) || (current === 1 && ['create','join','member'].includes(kind))) && <section className="panel stack">
          <Row><h3>Living Content</h3><Button size="sm" variant="outline" disabled={working} onClick={() => useExample(true)}>Load sample content</Button></Row>
          <TextContent label="Soul Character" name="soul.md" value={d.persona} onChange={v => setField('persona',v)} />
          <TextContent label="Founding Memory" name="memory.md" value={d.memory} onChange={v => setField('memory',v)} />
          <FileField label="Skill package (optional)" accept=".zip" current={d.skills && 'Skill package ready'} onFile={async f => {
            if (!/\.zip$/i.test(f.name)) throw new Error('Choose a ZIP package.')
            setField('skills',await storeFile(f))
          }} />
          {d.skills && <Button size="sm" variant="outline" onClick={() => setField('skills',null)}>Remove skills</Button>}
        </section>}
        {canLayer && current === (kind === 'import' ? 2 : 1) && <section className="panel stack">
          <Row><h3>Appearance &amp; wardrobe</h3></Row>
          <Field label="Appearance mode" value={d.appearance || 'cover'} options={[[ 'cover','Use the uploaded cover' ],['layers','Set up wardrobe from PNG layers']]} onChange={appearance => set({appearance,list:false})}/>
          {layered ? <LayerSetup value={d.uploadedWardrobe} allowSample={kind === 'member'} onChange={uploadedWardrobe => set({uploadedWardrobe})} />
            : <p className="muted">Create with a cover now, or open equipment slots from aligned PNG layers. As owner, you can also open them later from Manage. Confirming permanently enables this Soul’s wardrobe.</p>}
        </section>}
        {current === 1 && isCollection && <section className="panel stack">
          <Field label="Add members" value={d.batchMode} onChange={v => setField('batchMode',v)} options={[[ 'later','Launch empty · add members later' ],['bulk','Bulk create from a folder']]} />
          {d.batchMode === 'bulk' && <>
            <Notice>Each CSV row is paired to a numbered folder containing its cover, soul.md and memory.md.</Notice>
            <Row><a className="external" href="./assets/members/template.csv" download>Download CSV template</a><Button variant="outline" disabled={working} onClick={async () => {
              setWorking(true)
              try { setField('members',await Promise.all([exampleMember(1),exampleMember(2)])); setError('') } catch(e) { setError(e.message) } finally { setWorking(false) }
            }}><Files size={15}/> Load Starfarer and Wayfinder batch</Button></Row>
            <label className="field"><span>Choose member folder</span><input type="file" webkitdirectory="" multiple disabled={working} onChange={async e => {
              const files = Array.from(e.target.files)
              if (!files.length) return
              e.target.value = ''
              setWorking(true); setError('')
              setField('members',[])
              try { setField('members',await parseMembers(files)) } catch(e) { setError(e.message) } finally { setWorking(false) }
            }} /></label>
            {d.members.map((m,i) => <div className="select-asset" key={i}><Art src={m.cover} alt="" /><span><strong>{i+1}. {m.name}</strong><small>Cover · Persona · Founding memory</small></span><Badge color="success">Ready</Badge></div>)}
            {!!d.members.length && <Button size="sm" variant="outline" onClick={() => setField('members',[])}>Replace batch</Button>}
          </>}
        </section>}
        {current === previewStep && <section className="panel stack">
          <div className="select-asset"><Art src={d.cover} alt="" /><span><strong>{d.name}</strong><small>{d.description}</small></span><Badge color="success">Ready</Badge></div>
          <Meta rows={[[ 'Path',name ],['Owner',roles[app.state.role].name],['Royalty',d.royalty + '%'], ...(kind === 'join' ? [['Original NFT',d.nftId]] : []), ...(kind === 'import' ? [['Source file',d.sourceName]] : []),
            ...(isCollection ? [['Capacity',d.capacity],['Member floor',currency(d.floor)],['Collection Right',d.tradable ? 'Tradable' : 'Permanently bound'],['Members',d.batchMode === 'bulk' ? d.members.length : 0]] : [])]} />
          {isCollection ? d.batchMode === 'bulk' && d.members.map((m,i) => <details className="preview-detail" key={i}><summary>{i + 1} · {m.name} <Badge color="success">Ready</Badge></summary><div className="split"><Art src={m.cover} alt={m.name}/><div><pre>{m.persona}</pre><pre>{m.memory}</pre></div></div></details>)
            : <div className="fields two"><details className="preview-detail"><summary>Soul Character</summary><pre>{d.persona}</pre></details><details className="preview-detail"><summary>Founding Memory</summary><pre>{d.memory}</pre></details></div>}
          {layered && <div className="stack">
            <Notice variant="success">Wardrobe stays enabled after creation. The uploaded cover stays separate from the equipment preview.</Notice>
            <Meta rows={[[ 'Equipment Parts',d.uploadedWardrobe.parts.filter(part => isSlot(part,d.uploadedWardrobe)).map(part => part.name).join(', ') ],['Source','Versioned private uploaded layers']]}/>
            <div className="layer-preview"><Composition look={starterSelection(d.uploadedWardrobe.parts)} parts={d.uploadedWardrobe.parts} width={d.uploadedWardrobe.width} height={d.uploadedWardrobe.height} label="Initial equipment preview" /></div>
          </div>}
          {!layered && kind !== 'join' && (!isCollection || d.tradable) && <><CheckField label={isCollection ? 'List Collection Right at launch' : 'List this Soul at launch'} checked={d.list} onChange={v => setField('list',v)} />{d.list && field('Listing price (demo USDC)','listPrice',{type:'number',min:.01,max:100,step:.01,required:true})}</>}
          <Notice>Review storage and issuance as separate phases. Completed phases remain available if you pause or cancel a later review.</Notice>
        </section>}
        {error && <Notice variant="warning">{error}</Notice>}
        <FormActions onBack={() => current > 0 ? jump(current - 1) : app.nav(target ? '/so/collection/' + target : '/so/home')} back={current ? 'Back' : 'Cancel'}>
          {pending ? <Button to={'/request/' + pending.id}>Resume saved request</Button> : <Button type="submit" disabled={working}>{current === previewStep ? 'Review fees & continue' : 'Continue'} <ArrowRight size={15} /></Button>}
        </FormActions>
      </form>}
    </main>
  </>
}
export function CollectionDetail({ id }) {
  const app = useApp()
  const c = ownerAsset(app.state,'collection',id)
  if (!c) return <main className="wrap"><Notice>Collection unavailable.</Notice><Button to="/so/market/collections">Collections</Button></main>
  const canAdd = app.state.connected && c.creator === app.state.role && c.members.length < c.capacity
  return <main className="wrap">
    <Back to="/so/market/collections">Collections market</Back>
    <section className="panel collection-head">
      <Art src={c.cover} alt={c.name} />
      <div className="stack"><Row><Badge color="gold">Collection Right</Badge><Badge>{c.tradable ? 'Tradable' : 'Permanently bound'}</Badge></Row><h1>{c.name}</h1><p>{c.description}</p><code>{c.id}</code></div>
      <div className="stack"><TradeActions asset={c} type="collection" />{app.state.connected && c.owner === app.state.role && <Button variant="outline" to="/so/mine/activity">View royalty activity</Button>}{canAdd && <Button variant="outline" to={'/so/create/member/' + id}><Plus size={15}/> Add member</Button>}</div>
    </section>
    <section className="panel stack"><h2>Collection details</h2>
      <Meta rows={[[ 'Right holder',roles[c.owner].name ],['Creator',roles[c.creator].name],['Members',c.members.length + ' / ' + c.capacity],['Member floor',currency(c.floor)],['Collection royalty',c.royalty + '%']]} />
      <Notice>A Collection Right receives the Collection royalty. Member Souls keep their own holders. Adding members requires the Collection creator wallet.</Notice></section>
    <section className="stack"><PageTitle title="Souls in this Collection" subtitle={c.members.length + ' issued members'} />
      <div className="tiles">{c.members.map(id => ownerAsset(app.state,'soul',id)).filter(Boolean).map(soul => <Tile key={soul.id} to={'/so/soul/' + soul.id} artwork={<SoulPortrait soul={soul}/>} title={soul.name} subtitle={soul.id} badge="Member Soul" />)}</div>
      {!c.members.length && <Notice>This Collection is empty. Its creator can add members later.</Notice>}</section>
  </main>
}
