import React, { useState } from 'react'
import { ArrowRight, Box, Layers, Package, Plus } from 'lucide-react'
import { ART, activeRequest, currency, ownerAsset, phase, roles, splitPrice } from './model'
import { definitionErrors, heldPackPass, isSlot, makerRelease, packOwned, packStyles, publicStyle, starterSelection } from './equipment'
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
    {enablementLocked && <Notice variant="success">Wardrobe is permanently enabled for this Maker. Part and admission changes apply to later releases.</Notice>}
    {data.composable && <>
      <Field label="Third-party Item admission" value={data.admission || 'DISABLED'} options={[[ 'DISABLED','Disabled' ],['CERTIFIED','Certified only'],['OPEN','Certified + open']]} onChange={v => onChange({ admission:v })} disabled={locked} />
      <CheckField label="Allow independently owned Item assets" checked={data.itemAssetization} onChange={v => onChange({ itemAssetization:v })} disabled={locked} />
      <p className="muted">Fixed Parts remain in the original base. Each required Slot needs a visible included default. Enable independent Item assets here if you plan to issue Base Items from this exact release. The preview supports up to three positions per Part.</p>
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
  width:0,height:0,composable:false,explicitEquipment:true,itemAssetization:false,admission:'DISABLED',colors:[],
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
    && (base ? owner && data.itemAssetization !== false : (data.admission || 'OPEN') !== 'DISABLED')
  const changed = review && (review.key !== key || review.draft !== JSON.stringify(d) || !valid)
  function publishItem() {
    const latest = app.readState()
    const draft = latest.drafts[key] || { ...itemDraft,type:owner ? 'Base Item' : 'External Item' }
    if (changed || review.draft !== JSON.stringify(draft)) return app.flash('The Item Product draft changed. Reopen the review.')
    app.request({ key:'publish-item/' + makerId + '/' + release,kind:'publishItemProduct',title:'Publish Item Product',
      payload:review.payload,
      phases:[phase('Register and store the PNG sources',.04),phase('Certify the stored PNG styles',.02),phase('Publish Product definition',.06,'publishItemProduct')],
    })
  }
  const products = s.products.filter(p => p.makerId === makerId && p.makerVersion === release && (!onlyMine || p.author === s.role || owner))
  return <main className="wrap">
    <Back to={id ? '/ac/maker/' + id + '/composable' : '/ac/studio'}>{id ? 'Composable Items' : 'Creator Studio'}</Back>
    <PageTitle title="Item Studio" label="COMPOSABLE ITEMS" subtitle="Read a published Maker target, prepare exact PNG styles and publish an Item Product." />
    <section className="panel stack"><Row><Badge color="teal">1 · Compatibility</Badge><strong>Read published Maker targets</strong></Row>
      <div className="fields two">
        <Field label="Published Maker" value={makerId} options={[[ '', 'Choose a Maker' ],...makers.map(m => [m.id,m.versions.at(-1).data.name])]} onChange={v => {setMaker(v);setVersion('')}} />
        <Field label="Maker release" value={String(release || '')} options={target?.maker.versions.map(v => [v.number,'V' + v.number + (v.data.composable ? ' · Composable' : ' · Fixed')]) || []} onChange={setVersion} />
      </div>
      {data && <Meta rows={[[ 'Source',makerId + ' · V' + release ],['Canvas',data.width + ' × ' + data.height],['Slot Parts',parts.map(p => p.name).join(', ') || 'None'],['External admission',data.admission || 'OPEN']]} />}
      {!s.connected && <Button onClick={app.wallet}>Connect demo wallet</Button>}
    </section>
    {target && <div className="split align-start">
      <section className="panel stack"><Row><Badge color="teal">2 · Artwork</Badge><h2>Prepare Item Product</h2></Row>
        <Field label="Product type" value={d.type} options={[[ 'Base Item','Base Item · from published Maker Style' ],['External Item','External Item · upload your own PNG']]} onChange={type => change({type,styles:[],baseItem:''})} />
        {base && (!owner || data.itemAssetization === false) && <Notice variant="warning">Base Item publication requires the Maker author and an enabled independent Item policy. <Link to={'/ac/maker/' + makerId + '/composable'}>Review Composable Items</Link></Notice>}
        {!base && data.admission === 'DISABLED' && <Notice variant="warning">External Products are disabled for this release. Choose a release that accepts them.</Notice>}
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
        <CheckField label="Show my Products and Maker admission targets" checked={onlyMine} onChange={setOnlyMine} />
        {products.map(p => <Tile key={p.id} title={p.name} subtitle={p.type + ' · ' + p.slot + ' · V' + p.makerVersion}
          badge={p.admission + ' · ' + p.status} to={'/ac/product/' + p.id} />)}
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
  const source = makerRelease(app.state,p.makerId,p.makerVersion)
  const controller = app.state.connected && p.controller === app.state.role
  const makerOwner = app.state.connected && source?.maker.owner === app.state.role
  const issuable = controller && p.status === 'Active' && p.admission !== 'Pending' && p.admission !== 'Revoked'
  const awaitingAdmission = p.admission === 'Pending' && p.status === 'Active'
  const pending = activeRequest(app.state,'product/' + id)
  const issued = app.state.items.filter(i => i.productId === id)
  const changed = action && action.revision !== p.revision
  const start = () => {
    if (changed || app.readState().products.find(product => product.id === id)?.revision !== action.revision) return app.flash('The Product changed. Reopen the review.')
    const payload = { productId:id,productRevision:action.revision,name:p.name,...action.data }
    app.request({ key:'product/' + id,kind:action.kind,title:action.title,payload,phases:[phase(action.title,.04,action.kind)] })
  }
  return <main className="wrap">
    <Back to={'/ac/items/' + p.makerId + '/v' + p.makerVersion}>Item Studio</Back>
    <PageTitle title={p.name} label="ITEM PRODUCT DEFINITION" subtitle={p.id} />
    <section className="panel stack"><Row><Badge color="teal">{p.type}</Badge><Badge>{p.admission}</Badge><Badge>{p.status}</Badge></Row>
      <Meta rows={[[ 'Exact Maker release',p.makerId + ' · V' + p.makerVersion ],['Target Part',p.slot],['Product controller',roles[p.controller].name],['Issued wallet Items',p.issued]]}/>
      <p>{p.description}</p>
      {p.admission === 'Revoked' && <Notice variant="warning">Admission was permanently revoked for this exact Product. Existing equipped styles stay until the Soul holder removes or replaces them. New placements are blocked. Issued Items remain owned and tradeable.</Notice>}
      {p.status === 'Paused' && <Notice>Issuance and new placements are paused. The Product controller can resume them if Maker admission still applies.</Notice>}
      {p.status === 'Archived' && <Notice>Archiving permanently stops issuance and new placements. Holders can still remove equipped Items and trade independently owned Items.</Notice>}
      <div className="tiles">{p.styles.map(style => <Tile key={style.id} title={style.name} src={style.asset} badge="Published PNG" />)}</div>
      {pending ? <Button to={'/request/' + pending.id}>Resume Product request</Button> : <>
        {p.type === 'External Item' && makerOwner && <div className="stack"><h3>Maker admission</h3><Row>
          {source.data.admission === 'OPEN' && awaitingAdmission && <Button variant="outline" onClick={() => setAction({revision:p.revision,kind:'itemAdmission',title:'Approve open admission',data:{admission:'Open'}})}>Review open admission</Button>}
          {source.data.admission !== 'DISABLED' && awaitingAdmission && <Button variant="outline" onClick={() => setAction({revision:p.revision,kind:'itemAdmission',title:'Certify External Product',data:{admission:'Certified'}})}>Review certified admission</Button>}
          {['Open','Certified'].includes(p.admission) && <Button variant="outline" onClick={() => setAction({revision:p.revision,kind:'itemAdmission',title:'Revoke Product admission',data:{admission:'Revoked'}})}>Review revocation</Button>}
        </Row></div>}
        {controller && <div className="stack"><h3>Issue to a wallet</h3>
          {!issuable && <Notice>Issuance requires an active Product and Maker admission for an External Product. The Maker controller can review admission here.</Notice>}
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
      {action.data.admission === 'Revoked' && <Notice variant="warning">This is permanent for this Product. Already equipped styles remain until removed. After removal they cannot be equipped again.</Notice>}
      {action.data.status === 'Archived' && <Notice variant="warning">Archiving permanently stops new issuance and placements for this Product.</Notice>}
      {changed && <Notice variant="warning">The Product changed in another tab. Close and review its current revision.</Notice>}
      <FormActions onBack={() => setAction(null)} back="Cancel"><Button disabled={changed} onClick={start}>Continue to wallet review</Button></FormActions>
    </Modal>}
  </main>
}
export function requestMakerAccess(app,makerId,version,fee) {
  app.request({ key:'maker-access/' + makerId + '/' + version, kind:'makerAccess', title:'Maker access',
    payload:{ makerId,version }, phases:[phase('Approve Maker access',Number(fee),'makerAccess')] })
}
export function requestPackAccess(app,pack,returnTo) {
  return app.request({ key:'pack-access/' + pack.id,kind:'packAccess',title:pack.price ? 'Purchase Pack access' : 'Claim Pack access',returnTo,
    payload:{ packId:pack.id,makerId:pack.makerId,makerVersion:pack.makerVersion || 1,name:pack.name,creator:pack.creator,offerRev:pack.offerRev || 0,split:splitPrice(pack,'pack') },
    phases:[phase(pack.price ? 'Approve Pack access' : 'Claim free Pack access',pack.price,'packAccess')] })
}
const accessLabels = { FREE:'Free claim', PAID:'Paid once', INCLUDED_WITH_MAKER:'Included with Maker access' }
export const completionLabels = { UNLIMITED_FREE:'Unlimited free', PAID_EVERY_TIME:'Paid every time', FREE_QUOTA_THEN_PAID:'Free quota then paid', FREE_QUOTA_THEN_BLOCK:'Free quota then stop' }
export function PackOffer({ id, market = false }) {
  const app = useApp()
  const pack = app.state.packs.find(p => p.id === id)
  if (!pack) return <main className="wrap"><Notice>Pack release unavailable.</Notice></main>
  const owned = app.state.connected && packOwned(app.state,app.state.role,pack)
  const pass = heldPackPass(app.state,app.state.role,pack.id)
  const owner = app.state.connected && pack.creator === app.state.role
  const pending = activeRequest(app.state,'pack-access/' + id)
  const awaiting = pack.status === 'Awaiting Maker admission'
  const completed = app.state.packUsage[id]?.[app.state.role] || 0
  const policy = pack.completion || { mode:'UNLIMITED_FREE' }
  const maker = makerRelease(app.state,pack.makerId,pack.makerVersion)
  const reviewer = awaiting && app.state.connected && maker?.maker.owner === app.state.role
  const compatible = app.state.souls.filter(s => s.owner === app.state.role && s.original && s.makerId === pack.makerId && (!pack.makerVersion || s.makerVersion === pack.makerVersion))
  const kind = pack.accessKind || (pack.price ? 'PAID' : 'FREE')
  return <main className="wrap">
    <Back to={market ? '/so/market/packs' : '/ac/packs/' + pack.makerId}>{market ? 'Expansion Pack market' : 'Expansion Packs'}</Back>
    <PageTitle title={pack.name} label="EXPANSION PACK RELEASE" subtitle={pack.description} />
    <section className="panel stack">
      <Row><Badge color="teal">{accessLabels[kind]}</Badge>{owned && <Badge color="success">Access held</Badge>}{pack.offerPaused && <Badge color="gold">New claims paused</Badge>}</Row>
      <Meta rows={[[ 'Pack release',pack.id ],['Maker',maker?.data.name + ' · V' + (pack.makerVersion || 1)],['Creator',roles[pack.creator].name],['One-time access',currency(pack.price)],
        ['Player Complete',completionLabels[policy.mode]],...(policy.price ? [['Per-Complete fee',currency(policy.price)]] : []),...(policy.freeQuota ? [['Free completions left',Math.max(0,policy.freeQuota-completed)]] : []),
        ...(policy.totalCap ? [['Total completion cap',policy.totalCap]] : []),...(pass ? [['Your Pack pass',pass.id]] : [])]}/>
      {!owned && !awaiting && !compatible.length && <p className="muted">This wallet can use the Pack in Player for the pinned Maker. Equip on a Soul from that same release after acquiring access.</p>}
      {awaiting && <Notice variant="warning">The Pack definition is published. Players can acquire access after the Maker controller admits this release.</Notice>}
      <Notice>Access belongs to this wallet for the exact release. Apply Pack styles in a compatible Wardrobe after attaching the definitions. Player Complete checks its own fees and quota.</Notice>
      <Row>
        {pending ? <Button to={'/request/' + pending.id}>{pending.status === 'unknown' ? 'Query Pack access request' : pack.offerPaused || pending.payload.offerRev !== (pack.offerRev || 0) ? 'View prior Pack quote' : 'Resume Pack access'}</Button> : !awaiting && !owned && !pack.offerPaused && kind !== 'INCLUDED_WITH_MAKER' && <Button variant="gold" onClick={() => requestPackAccess(app,pack)}>{pack.price ? 'Review Pack purchase' : 'Claim free Pack'}</Button>}
        {maker?.maker.status === 'Published' && <Button variant="outline" to={'/ac/player/' + pack.makerId + '/v' + (pack.makerVersion || 1)}>Open compatible Player</Button>}
        {reviewer && <Button variant="outline" onClick={() => app.request({
          key:'pack-admit/' + id,kind:'admitPack',title:'Admit Pack to Maker',payload:{packId:id,offerRev:pack.offerRev,name:pack.name},
          phases:[phase('Review and admit the exact Pack release',.03,'admitPack')],
        })}>Review Pack admission</Button>}
        {owner && !awaiting && <Button variant="outline" onClick={() => app.request({key:'pack-offer/' + id,kind:'packOffer',title:pack.offerPaused ? 'Resume Pack offer' : 'Pause Pack offer',
          payload:{packId:id,offerRev:pack.offerRev || 0,paused:!pack.offerPaused,name:pack.name},phases:[phase('Update access offer',.02,'packOffer')]})}>{pack.offerPaused ? 'Resume new purchases' : 'Pause new purchases'}</Button>}
      </Row>
      {owned && compatible.map(s => <Button key={s.id} variant="outline" to={'/so/wardrobe/' + s.id + '/' + pack.id}>Open Wardrobe · {s.name}</Button>)}
    </section>
    <section className="panel stack"><h2>Pack contents</h2>
      <div className="tiles">{packStyles(pack).map(style => <Tile key={style.id} title={style.label} badge={style.slot} src={owned || owner || reviewer ? style.asset : undefined} subtitle={reviewer ? 'Pending review' : owned || owner ? 'Available for this release' : 'Preview unlocked with access'} />)}</div>
    </section>
  </main>
}
