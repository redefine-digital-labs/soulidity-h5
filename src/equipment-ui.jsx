import React, { useState } from 'react'
import { ArrowRight, Box, Layers, Package, Plus } from 'lucide-react'
import { ART, activeRequest, currency, ownerAsset, phase, roles, splitPrice } from './model'
import { definitionErrors, heldPackPass, isPaidPack, isSlot, legacyRevocationIssue, makerRelease, packOwned, packStyles, soulPackCompatible, soulPackPass, publicStyle, starterSelection } from './equipment'
import { readLayer } from './files'
import { Art, Back, Badge, Button, CheckField, Composition, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, Tile, useApp } from './ui'

const partMode = part => part.wardrobeMode === 'SLOT' ? 'SLOT' : 'FIXED'
export function CompositionPolicy({ data, onChange, locked = false, enablementLocked = false, fixedKeys = [] }) {
  const setPart = (key,patch) => onChange({ parts:data.parts.map(p => p.key === key ? { ...p,...patch } : p) })
  const slots = data.composable ? data.parts.filter(p => isSlot(p,data)) : []
  const errors = definitionErrors(data)
  return <div className="stack" aria-label="Composable Items settings">
    <section className={'policy-toggle ' + (data.composable ? 'enabled' : '')}>
      <div><Badge color={data.composable ? 'success' : 'muted'}>{data.composable ? 'Enabled' : 'Disabled'}</Badge><h3>Enable Soul wardrobe</h3><p className="muted">Choose which Parts stay fixed and which become equipment Slots.</p></div>
      <button type="button" role="switch" className="switch-control" aria-label="Enable Soul wardrobe" aria-checked={!!data.composable} disabled={locked || enablementLocked} onClick={() => {
        const on = !data.composable
        onChange({ composable:on, explicitEquipment:true, parts:data.parts.map(p => ({ ...p, wardrobeMode:p.wardrobeMode || 'FIXED', capacity:p.capacity || 1 })) })
      }}><span />{data.composable ? 'On' : 'Off'}</button>
    </section>
    {enablementLocked && <Notice variant="success">Wardrobe is permanently enabled for this Maker. Part changes apply to later releases.</Notice>}
    {data.composable && <>
      <CheckField label="Allow independently owned Item assets" checked={data.itemAssetization} onChange={v => onChange({ itemAssetization:v })} disabled={locked} />
      <p className="muted">Fixed Parts stay in the original base. Published Slots accept compatible equipment from any author. Each required Slot needs a visible included default. Enable independent Item assets here if you plan to issue Base Items from this exact release. The preview supports up to three positions per Part.</p>
      <div className="policy-parts">{data.parts.map(p => <article className="policy-part stack" key={p.key}>
        <Row><strong>{p.name}</strong><Badge>{p.required ? 'Required' : 'Optional'}</Badge></Row>
        <div className="policy-choices" role="group" aria-label={'Behavior for ' + p.name}>
          <Button size="sm" variant="outline" aria-pressed={partMode(p) === 'FIXED'} disabled={locked} onClick={() => setPart(p.key,{ wardrobeMode:'FIXED',capacity:1 })}>Fixed in base</Button>
          <Button size="sm" variant="outline" aria-pressed={partMode(p) === 'SLOT'} disabled={locked || fixedKeys.includes(p.key)} onClick={() => setPart(p.key,{ wardrobeMode:'SLOT',capacity:p.capacity || 1 })}>Wardrobe Slot</Button></div>
        {partMode(p) === 'SLOT' && <div className="fields two">
          <Field label={p.name + ' capacity'} options={['1','2','3']} value={p.capacity || 1} onChange={v => setPart(p.key,{ capacity:+v })} disabled={locked} />
          <Field label={p.name + ' default'} options={[[ '','No default' ],...p.items.filter(i => i.styles.some(publicStyle)).map(i => [i.id,i.name])]} value={p.defaultItem || ''} onChange={v => setPart(p.key,{ defaultItem:v })} disabled={locked} />
        </div>}
      </article>)}</div>
      <Row><Badge color="teal">{slots.length} equipment Parts</Badge><Badge>{slots.reduce((n,p) => n + Number(p.capacity || 1),0)} positions</Badge></Row>
      {!!errors.length && <Notice variant="warning">{errors.join(' ')}</Notice>}
    </>}
  </div>
}
const plainStyle = file => ({ id:'default',name:'Default',asset:file.asset,visible:true,x:0,y:0,scale:1,rotation:0,opacity:100 })
const simpleItem = (id,label,file) => ({ id,name:label,styles:[plainStyle(file)],fileName:file.name })
export const emptyLayers = () => ({
  width:0,height:0,composable:false,explicitEquipment:true,itemAssetization:false,colors:[],
  parts:[{ key:'base',name:'Base artwork',visible:true,required:true,wardrobeMode:'FIXED',items:[],capacity:1 }],
})
export function layeredReady(data) {
  return data?.composable && !!data.parts[0]?.items[0]?.styles[0]?.asset && !definitionErrors(data).length
}
export function wayfinderLayers() {
  const data = emptyLayers()
  data.width = data.height = 800
  data.composable = true
  data.itemAssetization = true
  data.parts[0].items = [simpleItem('base','Wayfinder original',{asset:ART.way,name:'oc-wayfinder.png'})]
  data.parts.push({ key:'signal',name:'Signal overlay',visible:true,required:false,wardrobeMode:'SLOT',capacity:1,defaultItem:'teal',
    items:[simpleItem('teal','Teal signal',{asset:'./assets/wardrobe-demo/signal-teal.png',name:'signal-teal.png'}),simpleItem('amber','Amber signal',{asset:'./assets/wardrobe-demo/signal-amber.png',name:'signal-amber.png'})] })
  return data
}
export function LayerSetup({ value, onChange, allowSample = false }) {
  const d = value || emptyLayers()
  const [partKey,setPart] = useState('')
  const [styleName,setStyleName] = useState('')
  const base = d.parts[0]
  const part = d.parts.find(p => p.key === partKey) || d.parts[1]
  const change = patch => onChange({ ...d,...patch })
  return <div className="stack layer-setup">
    <Notice>Upload an unadorned base and separate full-canvas PNGs for the Parts you want to swap. All layers must share the same canvas size.</Notice>
    <Row><Badge color="teal">Uploaded layers</Badge>{d.width > 0 && <Badge>{d.width} × {d.height} px</Badge>}
      {allowSample && <Button size="sm" variant="outline" onClick={() => onChange(wayfinderLayers())}>Use Wayfinder layer example</Button>}</Row>
    {allowSample && <small className="muted">The example keeps the original Wayfinder artwork and adds two demo signal overlays as separate PNGs.</small>}
    <FileField label="Upload base PNG" accept="image/png" current={base.items[0]?.fileName} onFile={async f => {
      const image = await readLayer(f,d.parts.slice(1).some(p => p.items.length) ? d : undefined)
      change({ width:image.width,height:image.height,parts:[{ ...base,items:[simpleItem('base','Original base',image)] },...d.parts.slice(1)] })
    }} />
    {base.items.length > 0 && <>
      <Row><h3>Part layers</h3><Button size="sm" variant="outline" disabled={d.parts.length >= 8} onClick={() => {
        const key = 'part-' + crypto.randomUUID().slice(0,8)
        change({ parts:[...d.parts,{ key,name:'New Part',required:false,visible:true,wardrobeMode:'FIXED',capacity:1,items:[] }] }); setPart(key)
      }}><Plus size={14}/> Add layer Part</Button></Row>
      {d.parts.length > 1 && <Field label="Layer Part" options={d.parts.slice(1).map(p => [p.key,p.name])} value={part?.key} onChange={setPart} />}
      {part && <div className="panel compact stack">
        <Field label="Layer Part name" value={part.name} onChange={name => change({ parts:d.parts.map(p => p.key === part.key ? { ...p,name } : p) })} />
        <CheckField label="Require a default in this Part" checked={part.required} onChange={required => change({ parts:d.parts.map(p => p.key === part.key ? { ...p,required } : p) })} />
        <Field label="New layer name" value={styleName} onChange={setStyleName} placeholder="Example: Trail visor" />
        <FileField label="Upload aligned Part PNG" accept="image/png" hint={part.items.length >= 12 ? 'Remove a layer before uploading another.' : 'Adds a new swappable style to this Part.'} onFile={async f => {
          if (part.items.length >= 12) throw new Error('This demo supports up to 12 styles per Part.')
          const image = await readLayer(f,d)
          const item = simpleItem('style-' + crypto.randomUUID().slice(0,8),styleName.trim() || f.name.replace(/\.png$/i,''),image)
          change({ parts:d.parts.map(p => p.key === part.key ? { ...p,defaultItem:p.defaultItem || item.id,items:[...p.items,item] } : p) }); setStyleName('')
        }} />
        {part.items.map(item => <div key={item.id} className="inline-item"><span><strong>{item.name}</strong><small>{item.fileName}</small></span><Button variant="outline" size="sm" onClick={() => change({
          parts:d.parts.map(p => p.key === part.key ? { ...p,defaultItem:p.defaultItem === item.id ? '' : p.defaultItem,items:p.items.filter(i => i.id !== item.id) } : p),
        })}>Remove</Button></div>)}
        <Button variant="ghost" size="sm" onClick={() => { change({ parts:d.parts.filter(p => p.key !== part.key) }); setPart('') }}>Remove this Part</Button>
      </div>}
      <CompositionPolicy data={d} fixedKeys={['base']} onChange={patch => {
        if (patch.parts) patch.parts = patch.parts.map(p => p.key === 'base' ? { ...p,wardrobeMode:'FIXED',capacity:1 } : p)
        change(patch)
      }} />
      <div className="layer-preview"><Composition look={starterSelection(d.parts)} parts={d.parts} width={d.width} height={d.height} label="Uploaded layers preview" /></div>
    </>}
  </div>
}
export function WardrobeSetup({ id }) {
  const app = useApp()
  const soul = ownerAsset(app.state,'soul',id)
  const can = soul && app.state.connected && soul.owner === app.state.role
  const key = 'wardrobe-setup/' + id
  const draftKey = app.state.role + '/' + key
  const value = app.state.drafts[draftKey]
  const pending = activeRequest(app.state,key)
  const [review,setReview] = useState(false)
  if (!soul) return <main className="wrap narrow"><Notice>Soul unavailable.</Notice><Button to="/so/mine">My Souls</Button></main>
  return <main className="wrap narrow">
    <Back to={'/so/soul/' + id}>Soul details</Back>
    <PageTitle title="Set up wardrobe" label="SOULIDITY · UPLOADED ARTWORK" subtitle={soul.name + ' · ' + soul.id} />
    {!can ? <Notice>Connect the current owner's wallet to configure the wardrobe. <button className="text-button" onClick={app.wallet}>Switch demo wallet</button></Notice>
      : soul.original ? <Notice variant="success">This Soul has a wardrobe. <Link to={'/so/wardrobe/' + id}>{soul.price == null ? 'Open Wardrobe' : 'View Wardrobe'}</Link></Notice>
      : soul.price !== null ? <Notice variant="warning">Delist this Soul before setting up equipment. <Link to={'/so/soul/' + id}>Return to listing controls</Link></Notice>
      : <>
        <Notice>Prototype extension · This setup creates a private, versioned layered source. The existing Soul ID, original cover and Living Content stay with this Soul.</Notice>
        <section className="panel stack">
          {pending && <Notice>Resume uses the reviewed setup. Stop the original request from Saved requests before editing it.</Notice>}
          <fieldset disabled={!!pending}><LayerSetup value={value} allowSample={id === 'SOUL-WAYFINDER'} onChange={v => app.act(s => { s.drafts[draftKey] = v })} /></fieldset>
          <FormActions onBack={() => app.nav('/so/soul/' + id)} back="Save and exit">
            {pending ? <Button to={'/request/' + pending.id}>Resume wardrobe setup</Button> : <Button disabled={!layeredReady(value)} onClick={() => setReview(true)}>Review wardrobe setup</Button>}
          </FormActions></section>
      </>}
    {review && <Modal title="Review uploaded wardrobe" label="SAME SOUL" onClose={() => setReview(false)}>
      <Notice variant="warning">Once confirmed, Wardrobe stays enabled for this Soul. The owner can change or remove equipment at any time while it is unlisted.</Notice>
      <Meta rows={[[ 'Soul ID',soul.id ],['Original cover','Retained'],['Canvas',value.width + ' × ' + value.height],['Equipment Parts',value.parts.filter(p => isSlot(p,value)).map(p => p.name).join(', ')] ]}/>
      <FormActions onBack={() => setReview(false)}><Button onClick={() => app.request({key,kind:'enableWardrobe',title:'Set up wardrobe',
        payload:{ id:soul.id,name:soul.name,epoch:soul.epoch,data:value },phases:[phase('Review layer storage',.04),phase('Create equipment state for this Soul',.06,'enableWardrobe')] })}>Create Soul equipment</Button></FormActions>
    </Modal>}
  </main>
}

const itemDraft = { type:'Base Item',slot:'',baseItem:'',name:'',description:'',styles:[],swatches:[] }
export function ItemStudio({ id, pinned }) {
  const app = useApp()
  const [makerId,setMaker] = useState(id || 'MAKER-TINY')
  const [version,setVersion] = useState(/^v\d+$/.test(pinned || '') ? pinned.slice(1) : '')
  const [label,setLabel] = useState('')
  const [colorName,setColorName] = useState('')
  const [color,setColor] = useState('#55d9c8')
  const [review,setReview] = useState(null)
  const [onlyMine,setOnlyMine] = useState(true)
  const s = app.state
  const makers = s.makers.filter(m => m.status === 'Published' && m.versions.some(v => v.data.composable))
  const target = makerRelease(s,makerId,version ? +version : undefined)
  const release = target?.release.number
  const data = target?.data
  const owner = target?.maker.owner === s.role
  const key = 'item-studio/' + s.role + '/' + makerId + '/' + release
  const pending = activeRequest(s,'publish-item/' + makerId + '/' + release)
  const d = s.drafts[key] || { ...itemDraft,type:owner ? 'Base Item' : 'External Item' }
  const change = patch => app.act(s => { s.drafts[key] = { ...d,...patch } })
  const parts = data?.composable ? data.parts.filter(p => isSlot(p,data)) : []
  const part = parts.find(p => p.key === d.slot) || parts[0]
  const base = d.type === 'Base Item'
  const baseItem = part?.items.find(i => i.id === d.baseItem)
  const styles = base ? baseItem?.styles.filter(publicStyle) || [] : d.styles
  const valid = s.connected && target?.maker.status === 'Published' && part && d.name.trim() && styles.length
    && (!base || owner && data.itemAssetization !== false)
  const changed = review && (review.key !== key || review.draft !== JSON.stringify(d) || !valid)
  function publishItem() {
    const latest = app.readState()
    const draft = latest.drafts[key] || { ...itemDraft,type:owner ? 'Base Item' : 'External Item' }
    if (changed || review.draft !== JSON.stringify(draft)) return app.flash('The Item Product draft changed. Reopen the review.')
    app.request({ key:'publish-item/' + makerId + '/' + release,kind:'publishItemProduct',title:'Publish Item Product',
      payload:review.payload,
      phases:[phase('Register and store the PNG sources',.04),phase('Publish Product definition',.06,'publishItemProduct')],
    })
  }
  const products = s.products.filter(p => p.makerId === makerId && p.makerVersion === release && (!onlyMine || p.author === s.role))
  return <main className="wrap">
    <Back to={id ? '/ac/maker/' + id + '/composable' : '/ac/studio'}>{id ? 'Composable Items' : 'Creator Studio'}</Back>
    <PageTitle title="Item Studio" label="COMPOSABLE ITEMS" subtitle="Choose a published Wardrobe Slot, upload matching artwork and publish directly from your wallet." />
    <section className="panel stack"><Row><Badge color="teal">1 · Compatibility</Badge><strong>Read published Maker targets</strong></Row>
      <div className="fields two">
        <Field label="Published Maker" value={makerId} options={[[ '', 'Choose a Maker' ],...makers.map(m => [m.id,m.versions.at(-1).data.name])]} onChange={v => {setMaker(v);setVersion('')}} />
        <Field label="Maker release" value={String(release || '')} options={target?.maker.versions.map(v => [v.number,'V' + v.number + (v.data.composable ? ' · Composable' : ' · Fixed')]) || []} onChange={setVersion} />
      </div>
      {data && <Meta rows={[[ 'Source',makerId + ' · V' + release ],['Canvas',data.width + ' × ' + data.height],['Slot Parts',parts.map(p => p.name).join(', ') || 'None']]} />}
      {!s.connected && <Button onClick={app.wallet}>Connect demo wallet</Button>}
    </section>
    {target && <div className="split align-start">
      <section className="panel stack"><Row><Badge color="teal">2 · Artwork</Badge><h2>Prepare Item Product</h2></Row>
        <Field label="Product type" value={d.type} options={[[ 'Base Item','Base Item · from published Maker Style' ],['External Item','External Item · upload your own PNG']]} onChange={type => change({type,styles:[],baseItem:''})} />
        {base && (!owner || data.itemAssetization === false) && <Notice variant="warning">Base Item publication requires the Maker author and an enabled independent Item policy. <Link to={'/ac/maker/' + makerId + '/composable'}>Review Composable Items</Link></Notice>}
        {!parts.length && <Notice>Choose a published Maker release with a Wardrobe Slot.</Notice>}
        <Field label="Target wardrobe Part" value={part?.key || ''} options={parts.map(p => [p.key,p.name])} onChange={slot => change({slot,baseItem:'',styles:[]})} />
        {base ? <Field label="Published Maker Item" value={d.baseItem} options={[[ '', 'Choose an Item' ],...(part?.items || []).filter(i => i.styles.some(publicStyle)).map(i => [i.id,i.name])]} onChange={baseItem => change({ baseItem,name:part.items.find(i => i.id === baseItem)?.name || d.name })}/>
          : <><Field label="New Product style label" value={label} onChange={setLabel} placeholder="Example: Night signal" />
            <FileField label="Upload Component PNG" accept="image/png" hint="The full PNG canvas must match the published release." onFile={async f => {
              if (!part) throw new Error('Choose an eligible wardrobe Part first.')
              if (d.styles.length >= 8) throw new Error('This demo supports up to eight styles per Product.')
              const file = await readLayer(f,data)
              change({ slot:part.key,styles:[...d.styles,{ ...plainStyle(file),id:crypto.randomUUID().slice(0,8),name:label.trim() || file.name.replace(/\.png$/i,''),fileName:file.name }] })
              setLabel('')
            }} /></>}
        <Field label="Product name" value={d.name} onChange={name => change({name})} maxLength={80} />
        <Field label="Description" value={d.description} onChange={description => change({description})} area rows={2} />
        {styles.map(style => <div className="select-asset" key={style.id}><Art src={style.asset} alt=""/><span><strong>{style.name}</strong><small>{style.fileName || 'Published Maker style'}</small></span>
          {!base && <Button size="sm" variant="outline" onClick={() => change({styles:d.styles.filter(x => x.id !== style.id)})}>Remove</Button>}</div>)}
        <details className="preview-detail"><summary>Optional color swatches</summary><div className="stack">
          {d.swatches.map(c => <div className="inline-item" key={c.value}><span>{c.name} · {c.value}</span><Button size="sm" variant="ghost" onClick={() => change({swatches:d.swatches.filter(x=>x.value!==c.value)})}>Remove</Button></div>)}
          <div className="fields two"><Field label="Swatch name" value={colorName} onChange={setColorName}/><Field label="Swatch color" value={color} type="color" onChange={setColor}/></div>
          <Button variant="outline" size="sm" disabled={!colorName.trim() || d.swatches.some(c => c.value === color)} onClick={() => {change({swatches:[...d.swatches,{name:colorName,value:color}]});setColorName('')}}>Add color swatch</Button>
        </div></details>
        {pending ? <Button to={'/request/' + pending.id}>Resume publication</Button> : <Button disabled={!valid} onClick={() => setReview({ key,draft:JSON.stringify(d),part:part.name,
          payload:{ ...d,makerId,makerVersion:release,slot:part.key,styles,canvas:{width:data.width,height:data.height} } })}>Review Item Product</Button>}
      </section>
      <section className="panel stack">
        <Row><Badge color="teal">3 · Product and issuance</Badge><h2>Wallet Item Products</h2></Row>
        <p className="muted">A Product is a definition. Issue a separate Item to a wallet before listing or equipping it.</p>
        <CheckField label="Show my Products" checked={onlyMine} onChange={setOnlyMine} />
        {products.map(p => <Tile key={p.id} title={p.name} subtitle={p.type + ' · ' + p.slot + ' · V' + p.makerVersion}
          badge={p.status} to={'/ac/product/' + p.id} />)}
        {!products.length && <Notice>No Item Products for this Maker target yet.</Notice>}
      </section>
    </div>}
    {review && <Modal title="Review Item Product" label="CREATOR PUBLICATION" onClose={() => setReview(null)}>
      <Meta rows={[[ 'Product',review.payload.name ],['Type',review.payload.type],['Maker release',review.payload.makerId + ' · V' + review.payload.makerVersion],['Part',review.part],['PNG styles',review.payload.styles.length],['Issue result','Product definition only']]} />
      {changed && <Notice variant="warning">The Item Product draft changed in another tab. Close and review the current draft.</Notice>}
      <FormActions onBack={() => setReview(null)} back="Edit"><Button disabled={changed} onClick={publishItem}>Prepare storage and publication</Button></FormActions>
    </Modal>}
  </main>
}
export function ItemProduct({ id }) {
  const app = useApp()
  const p = app.state.products.find(p => p.id === id)
  const [recipient,setRecipient] = useState(app.state.role)
  const [action,setAction] = useState(null)
  if (!p) return <main className="wrap"><Notice>Item Product unavailable.</Notice><Button to="/ac/items">Item Studio</Button></main>
  const controller = app.state.connected && p.controller === app.state.role
  const revocation = legacyRevocationIssue(p)
  const external = p.type === 'External Item'
  const issuanceImpact = external ? 'new issuance and new placements' : 'new issuance'
  const issuable = controller && p.status === 'Active' && !revocation
  const pending = activeRequest(app.state,'product/' + id)
  const issued = app.state.items.filter(i => i.productId === id)
  const changed = action && action.revision !== p.revision
  const start = () => {
    if (action.kind === 'issueItem' && revocation) return app.flash(revocation)
    if (changed || app.readState().products.find(product => product.id === id)?.revision !== action.revision) return app.flash('The Product changed. Reopen the review.')
    const payload = { productId:id,productRevision:action.revision,name:p.name,...action.data }
    app.request({ key:'product/' + id,kind:action.kind,title:action.title,payload,phases:[phase(action.title,.04,action.kind)] })
  }
  return <main className="wrap">
    <Back to={'/ac/items/' + p.makerId + '/v' + p.makerVersion}>Item Studio</Back>
    <PageTitle title={p.name} label="ITEM PRODUCT DEFINITION" subtitle={p.id} />
    <section className="panel stack"><Row><Badge color="teal">{p.type}</Badge><Badge>{p.status}</Badge></Row>
      <Meta rows={[[ 'Exact Maker release',p.makerId + ' · V' + p.makerVersion ],['Target Part',p.slot],['Product controller',roles[p.controller].name],['Issued wallet Items',p.issued]]}/>
      <p>{p.description}</p>
      {revocation && <Notice variant="warning">{revocation} Already equipped Items can stay in place or be removed.</Notice>}
      {p.status === 'Paused' && <Notice>Pausing stops {issuanceImpact}. The Product controller can resume issuance.</Notice>}
      {p.status === 'Archived' && <Notice>Archiving permanently stops {issuanceImpact}. Holders can still remove equipped Items and trade independently owned Items.</Notice>}
      <div className="tiles">{p.styles.map(style => <Tile key={style.id} title={style.name} src={style.asset} badge="Published PNG" />)}</div>
      {pending ? <Button to={'/request/' + pending.id}>Resume Product request</Button> : <>
        {controller && <div className="stack"><h3>Issue to a wallet</h3>
          {p.status !== 'Active' && <Notice>Issuance requires an active Product.</Notice>}
          <Field label="Recipient demo wallet" value={recipient} options={Object.entries(roles).map(([key,role]) => [key,role.name])} onChange={setRecipient}/>
          <Button disabled={!issuable} onClick={() => setAction({revision:p.revision,kind:'issueItem',title:'Issue owned Item',data:{recipient}})}>Review issuance</Button>
          {p.status !== 'Archived' && <Row><Button variant="outline" onClick={() => setAction({revision:p.revision,kind:'itemProductLifecycle',title:p.status === 'Active' ? 'Pause Product issuance' : 'Resume Product issuance',data:{status:p.status === 'Active' ? 'Paused' : 'Active'}})}>{p.status === 'Active' ? 'Pause issuance' : 'Resume issuance'}</Button>
            <Button variant="danger" onClick={() => setAction({revision:p.revision,kind:'itemProductLifecycle',title:'Archive Product',data:{status:'Archived'}})}>Archive Product</Button></Row>}
        </div>}
      </>}
    </section>
    <section className="panel stack"><h2>Issued Items</h2>{issued.length ? issued.map(item => <Link className="request-row" key={item.id} to={'/so/item/' + item.id}><strong>{item.name} · {item.id}</strong><span>{roles[item.owner].name} <ArrowRight size={14}/></span></Link>) : <p className="muted">No independently owned Items issued yet.</p>}</section>
    {action && <Modal title={action.title} onClose={() => setAction(null)}>
      <Meta rows={[[ 'Product',p.id ],['Maker release',p.makerId + ' · V' + p.makerVersion],['Target Part',p.slot],...(action.data.recipient ? [['Recipient',roles[action.data.recipient].name]] : [])]}/>
      {action.data.status === 'Archived' && <Notice variant="warning">Archiving permanently stops {issuanceImpact} for this Product.</Notice>}
      {changed && <Notice variant="warning">The Product changed in another tab. Close and review its current revision.</Notice>}
      <FormActions onBack={() => setAction(null)} back="Cancel"><Button disabled={changed} onClick={start}>Continue to wallet review</Button></FormActions>
    </Modal>}
  </main>
}
export function requestMakerAccess(app,makerId,version,fee) {
  app.request({ key:'maker-access/' + makerId + '/' + version, kind:'makerAccess', title:'Maker access',
    payload:{ makerId,version }, phases:[phase('Approve Maker access',Number(fee),'makerAccess')] })
}
export function packAccessKey(pack,soulId) {
  return 'pack-access/' + pack.id + (isPaidPack(pack) && soulId ? '/' + soulId : '')
}

export function requestPackAccess(app,pack,returnTo,soul) {
  const paid = isPaidPack(pack)
  return app.request({
    key:packAccessKey(pack,soul?.id),kind:'packAccess',title:paid ? 'Purchase Paid Pack' : 'Claim Pack access',returnTo,
    payload:{ packId:pack.id,makerId:pack.makerId,makerVersion:pack.makerVersion ?? 1,name:pack.name,creator:pack.creator,
      offerRev:pack.offerRev || 0,split:splitPrice(pack,'pack'),...(paid && soul ? { soulId:soul.id, soulName:soul.name, ownershipEpoch:soul.epoch } : {}) },
    phases:[phase(paid ? 'Approve Pack purchase for this Soul' : 'Claim free Pack access',pack.price,'packAccess')],
  })
}
const accessLabels = { FREE:'Free claim', PAID:'Paid once', INCLUDED_WITH_MAKER:'Included with Maker access' }
export const completionLabels = { UNLIMITED_FREE:'Unlimited free', PAID_EVERY_TIME:'Paid every time', FREE_QUOTA_THEN_PAID:'Free quota then paid', FREE_QUOTA_THEN_BLOCK:'Free quota then stop' }
function PaidPackPurchase({ pack, targetId, maker }) {
  const app = useApp()
  const [selection, setSelection] = useState(targetId || '')
  const held = app.state.souls.filter(soul => soul.owner === app.state.role)
  const target = app.state.souls.find(soul => soul.id === selection)
  const compatible = target && soulPackCompatible(pack,target)
  const isHolder = target?.owner === app.state.role
  const pass = isHolder && compatible && soulPackPass(target,pack.id)
  const pending = isHolder && compatible && activeRequest(app.state,packAccessKey(pack,target.id))
  const player = '/ac/player/' + pack.makerId + '/v' + (pack.makerVersion ?? 1) + '/' + pack.id
  const market = '/so/market/souls/' + pack.id
  let reason = ''
  if (selection && !target) reason = 'missing'
  else if (target && !isHolder) reason = 'holder'
  else if (target && target.makerId && (target.makerId !== pack.makerId || target.makerVersion !== (pack.makerVersion ?? 1))) reason = 'version'
  else if (target && !target.equipment) reason = 'wardrobe'
  else if (target && !compatible) reason = 'parts'
  else if (target?.price != null) reason = 'listed'
  const reasons = {
    missing: 'This Soul is no longer available. Choose a Soul you hold or find another compatible Soul.',
    holder: 'This Soul belongs to another wallet. Switch to its current holder or choose a Soul you hold.',
    version: 'This Soul uses a different Maker release. This Pack requires ' + (maker?.data.name || pack.makerId) + ' V' + (pack.makerVersion ?? 1) + '.',
    wardrobe: 'This Soul has no enabled wardrobe. Set up its wardrobe first. It must support this Pack’s Maker release and Parts.',
    parts: 'This Soul’s wardrobe does not support this Pack’s Parts: ' + pack.slots.join(', ') + '.',
    listed: 'This Soul is listed for sale. Cancel its listing before buying a Pack or changing its wardrobe.',
  }
  if (!app.state.connected) return <div className="stack">
    <p>Connect your wallet to choose a Soul for this Pack.</p>
    <Button onClick={app.wallet}>Connect demo wallet</Button>
  </div>
  return <div className="stack">
    <p>Buy once for one compatible Soul you hold. The Pack stays with that Soul when it changes hands.</p>
    {held.length > 0 && <Field label="Choose your Soul" value={isHolder ? selection : ''} options={[
      ['', 'Choose a Soul'],...held.map(soul => [soul.id,soul.name + (soulPackPass(soul,pack.id) ? ' · Pack owned' : '')]),
    ]} onChange={id => { setSelection(id); app.nav('/so/pack/' + pack.id + (id ? '/' + id : '')) }}/>}
    {!held.length && !selection && <Notice>You do not hold any Souls yet. Create a compatible Soul or find one in Market.</Notice>}
    {!!held.length && !selection && <Notice>Choose a Soul to check its Maker version, wardrobe and Pack access.</Notice>}
    {reason && <Notice variant="warning">{reasons[reason]}</Notice>}
    {target && <details><summary>Soul details</summary><Meta rows={[
      ['Soul',target.name],['Soul ID',target.id],['Current holder',roles[target.owner].name],
      ['Maker release',target.makerId ? target.makerId + ' · V' + target.makerVersion : 'No Maker release'],
    ]}/></details>}
    {reason === 'holder' && <Button variant="outline" onClick={app.wallet}>Switch wallet</Button>}
    {reason === 'wardrobe' && target.price == null && <Button variant="outline" to={'/so/wardrobe-setup/' + target.id}>Set up wardrobe</Button>}
    {reason === 'wardrobe' && target.price != null && <Button variant="outline" to={'/so/soul/' + target.id + '/listing'}>Manage listing</Button>}
    {reason === 'listed' && <Button variant="outline" to={'/so/soul/' + target.id + '/listing'}>Manage listing</Button>}
    {isHolder && compatible && pass && <><Notice>This Soul already owns this Pack. Use it in its wardrobe.</Notice>
      <Button to={'/so/wardrobe/' + target.id + '/' + pack.id}>{reason === 'listed' ? 'View Soul wardrobe' : 'Use Pack in wardrobe'}</Button>
      <details><summary>Purchase details</summary><Meta rows={[[ 'Soul ID',target.id ],['Pack pass',pass.id ]]}/></details></>}
    {isHolder && compatible && !reason && !pass && (pending
      ? <Button to={'/request/' + pending.id}>{pending.status === 'unknown' ? 'Query Pack purchase' : 'Review saved Pack request'}</Button>
      : pack.status === 'Published' && !pack.offerPaused && <Button variant="gold" onClick={() => requestPackAccess(app,pack,'/so/pack/' + pack.id + '/' + target.id,target)}>Review Pack purchase</Button>)}
    {(!selection || reason && reason !== 'listed') && <Row>
      {maker?.maker.status === 'Published' && <Button variant="outline" to={player}>Create a compatible Soul</Button>}
      <Button variant="outline" to={market}>Find a compatible Soul</Button>
    </Row>}
  </div>
}
export function PackOffer({ id, market = false, targetId }) {
  const app = useApp()
  const pack = app.state.packs.find(p => p.id === id)
  if (!pack) return <main className="wrap"><Notice>Pack release unavailable.</Notice><Button to="/so/market/packs">Browse Packs</Button></main>
  const paid = isPaidPack(pack)
  const owned = app.state.connected && packOwned(app.state,app.state.role,pack)
  const pass = app.state.connected && heldPackPass(app.state,app.state.role,pack.id)
  const owner = app.state.connected && pack.creator === app.state.role
  const pending = !paid && activeRequest(app.state,packAccessKey(pack))
  const published = pack.status === 'Published'
  const policy = pack.completion || { mode:'UNLIMITED_FREE' }
  const completed = app.state.packUsage[id]?.[app.state.role] || 0
  const maker = makerRelease(app.state,pack.makerId,pack.makerVersion)
  const kind = pack.accessKind || (pack.price ? 'PAID' : 'FREE')
  return <main className="wrap">
    <Back to={market ? '/so/market/packs' : '/ac/packs/' + pack.makerId}>{market ? 'Pack market' : 'Packs'}</Back>
    <PageTitle title={pack.name} label="PACK" subtitle={pack.description}/>
    <section className="panel stack">
      <Row><Badge color="teal">{paid ? 'Paid Pack' : accessLabels[kind]}</Badge>{!paid && owned && <Badge color="success">Access held</Badge>}
        {pack.offerPaused && <Badge color="gold">New purchases paused</Badge>}</Row>
      <Meta rows={[[ 'Maker', (maker?.data.name || pack.makerId) + ' · V' + (pack.makerVersion ?? 1)],
        ['Creator',roles[pack.creator].name],[paid ? 'Price per Soul' : 'Access price',currency(pack.price)],
        ...(paid ? [['For these Parts',pack.slots.join(', ')]] : [['Player Complete',completionLabels[policy.mode]],
          ...(policy.price ? [['Per-Complete fee',currency(policy.price)]] : []),
          ...(policy.freeQuota ? [['Free completions left',Math.max(0,policy.freeQuota-completed)]] : []),
          ...(policy.totalCap ? [['Total completion cap',policy.totalCap]] : [])])]}/>
      {paid ? <PaidPackPurchase key={id + '/' + targetId + '/' + app.state.role + '/' + app.state.connected} pack={pack} targetId={targetId} maker={maker}/>
        : <>
          <Notice>{kind === 'INCLUDED_WITH_MAKER'
            ? 'This Pack is included with access to this Maker release. Use the connected wallet’s Maker access in Player or on a compatible Soul.'
            : 'Claim this free Pack for your wallet. You can use its styles in Player or on a compatible Soul. Review its Complete fees and limits before creating.'}</Notice>
          {!app.state.connected ? <Button onClick={app.wallet}>Connect demo wallet</Button> : <>
            {pending ? <Button to={'/request/' + pending.id}>Review saved Pack request</Button>
              : published && !owned && !pack.offerPaused && kind !== 'INCLUDED_WITH_MAKER' && <Button variant="gold" onClick={() => requestPackAccess(app,pack)}>Claim free Pack</Button>}
            {maker?.maker.status === 'Published' && <Button variant="outline" to={'/ac/player/' + pack.makerId + '/v' + (pack.makerVersion ?? 1) + '/' + pack.id}>Open compatible Player</Button>}
          </>}
        </>}
      <details><summary>Pack details</summary><Meta rows={[[ 'Pack release',pack.id],['Maker release',pack.makerId + ' · V' + (pack.makerVersion ?? 1)],
        ...(!paid && pass ? [['Wallet pass',pass.id]] : [])]}/></details>
      {owner && published && <Button variant="outline" onClick={() => app.request({key:'pack-offer/' + id,kind:'packOffer',title:pack.offerPaused ? 'Resume Pack offer' : 'Pause Pack offer',
        payload:{packId:id,offerRev:pack.offerRev || 0,paused:!pack.offerPaused,name:pack.name},phases:[phase('Update access offer',.02,'packOffer')]})}>{pack.offerPaused ? 'Resume new purchases' : 'Pause new purchases'}</Button>}
    </section>
    <section className="panel stack"><h2>Pack contents</h2>
      <div className="tiles">{packStyles(pack).map(style => <Tile key={style.id} title={style.label} badge={style.slot} src={published || owner ? style.asset : undefined}
        subtitle={paid ? 'Available in the Soul wardrobe after purchase' : owned || owner ? 'Available for this release' : 'Get access to use this style'}/>)}</div>
    </section>
  </main>
}
