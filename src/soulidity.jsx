import React, { useEffect, useState } from 'react'
import { ArrowRight, Bookmark, Box, ChevronRight, Copy, Download, Layers, Plus, RefreshCcw, Search, SlidersHorizontal, Wallet } from 'lucide-react'
import { ART, activeRequest, basicLook, canRead, currency, defaultParts, lookB, names, ownerAsset, phase, roles, splitPrice } from './model'
import { download, getFile, storeFile } from './files'
import { Art, Back, Badge, Button, CheckField, Composition, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, TextContent, Tile, useApp } from './ui'
import { FilterTabs } from './vendor/filter-tabs'
import { TabStrip } from './vendor/tab-strip'
import { NativeLoadouts } from './vendor/native-loadouts'
import { validatePersonaSpriteDraft } from './vendor/persona-sprite'
import { assetRoute, BookmarkButton, TradeActions, typeLabel } from './trade'
import { LoadoutContext } from './loadout-adapter'
import { RecoveryBackup } from './main'

function Tabs({ values, active, onChange }) {
  return <TabStrip className="product-tabs" tabs={values.map(([id,label]) => ({ id,label }))} activeId={active} onChange={onChange} />
}
function AssetTile({ asset, type, badge, children }) {
  return <Tile to={assetRoute(type,asset.id)} src={asset.cover} title={asset.name} subtitle={asset.description || asset.id} badge={badge || typeLabel[type]}>
    <span className="asset-caption">{asset.price != null ? <strong>{currency(asset.price)}</strong> : <code>{asset.id}</code>}</span>{children || <Link className="small-link" to={assetRoute(type,asset.id)}>View <ChevronRight size={14}/></Link>}
  </Tile>
}
const marketTabs = [['souls','Souls'],['collections','Collections'],['components','Components']]
const marketTypes = { souls: 'soul', collections: 'collection', components: 'item' }
export function Market({ section }) {
  const app = useApp()
  const tab = marketTypes[section] ? section : 'souls'
  const type = marketTypes[tab]
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('Newest')
  const [filters, showFilters] = useState(false)
  const [filter, setFilter] = useState({ min: '', max: '', creator: '', origin: '' })
  const min = filter.min ? +filter.min : -Infinity
  const max = filter.max ? +filter.max : Infinity
  const set = (k,v) => setFilter(s => ({ ...s,[k]:v }))
  const matching = app.state[tab === 'components' ? 'items' : tab].filter(a => a.price != null &&
    a.price >= min && a.price <= max && (!filter.creator || a.creator === filter.creator) && (!filter.origin || tab !== 'souls' || a.origin === filter.origin) &&
    [a.name,a.description,a.tags,a.type,a.id].some(s => s?.toLowerCase().includes(search.trim().toLowerCase())))
  if (sort !== 'Newest') matching.sort((a,b) => sort === 'Lowest price' ? a.price-b.price : b.price-a.price)
  return <main className="wrap market">
    <PageTitle label="SOUL MARKET" title="Digital Entity Marketplace" subtitle="Browse and collect AI agents, digital personas, Collection Rights and standalone Components."
      action={<Row><Button variant="outline" to="/so/mine">My Souls</Button><Button to="/so/create/create"><Plus size={15}/> Create Soul</Button></Row>} />
    <div className="market-toolbar"><label className="search-field"><Search size={17}/><input aria-label="Search market" placeholder={'Search ' + tab + '…'} value={search} onChange={e => setSearch(e.target.value)}/></label>
      <Field aria-label="Sort market" label="Sort" value={sort} options={['Newest','Lowest price','Highest price']} onChange={setSort} /><Button variant="outline" onClick={() => showFilters(!filters)}><SlidersHorizontal size={15}/> Filters</Button></div>
    {filters && <section className="panel filter-panel">
      <Field label="Min price" type="number" min={0} value={filter.min} onChange={v => set('min',v)} /><Field label="Max price" type="number" min={0} value={filter.max} onChange={v => set('max',v)} />
      <Field label="Creator" options={[[ '', 'Any creator' ],...Object.entries(roles).map(([key,role]) => [key,role.name])]} value={filter.creator} onChange={v => set('creator',v)} />
      {tab === 'souls' && <Field label="Persona source" options={[[ '', 'All sources' ],'Animacraft','Direct create','Import','Personal Join','Collection member']} value={filter.origin} onChange={v => set('origin',v)} />}
      <Button size="sm" variant="ghost" onClick={() => setFilter({ min:'',max:'',creator:'',origin:'' })}>Clear filters</Button>
    </section>}
    <FilterTabs tabs={marketTabs.map(([id,label]) => ({id,label}))} activeId={tab} onChange={t => app.nav('/so/market/' + t)} />
    <div className="section-line"><span>{matching.length} active {matching.length === 1 ? 'listing' : 'listings'}</span><Button size="sm" variant="ghost" onClick={() => app.act(() => {},'Market readback refreshed')}><RefreshCcw size={14}/> Refresh</Button></div>
    {tab === 'collections' && <Notice>Collection Right listings transfer royalty rights. Individual member Souls have their own listings.</Notice>}
    {tab === 'components' && <Notice>Standalone Components deliver to the buyer wallet. Equipment is managed separately on a compatible Soul.</Notice>}
    <div className="tiles">{matching.map(a => <AssetTile key={a.id} asset={a} type={type} badge={a.type} />)}</div>
    {!matching.length && <section className="panel empty"><Search size={25}/><h3>No matching listings</h3><p>Change the search or filters to see other assets.</p></section>}
  </main>
}
const holdingTabs = [['souls','Souls'],['collections','Collections'],['components','Components'],['activity','Activity'],['bookmarks','Bookmarks']]
export function MySouls({ section }) {
  const app = useApp()
  const tab = holdingTabs.some(([id]) => id === section) ? section : 'souls'
  const role = app.state.role
  const [unlock, setUnlock] = useState('')
  const connected = app.state.connected
  const owned = app.state.souls.filter(s => s.owner === role)
  const collections = app.state.collections.filter(c => c.owner === role || c.creator === role)
  const items = app.state.items.filter(i => i.owner === role)
  const revenue = app.state.revenue[role] || 0
  const transactions = app.state.activities.filter(a => a.actor === role)
  const bookmarks = unlock === role && connected ? (app.state.bookmarks[role] || []).map(ref => {
    const [type,id] = ref.split('/')
    return [type,ownerAsset(app.state,type,id)]
  }).filter(([,a]) => a) : []
  useEffect(() => { setUnlock('') }, [role,connected])
  return <main className="wrap">
    <PageTitle label="ASSET PORTFOLIO" title="My Souls" subtitle="Manage your Souls, held Collections, Components and private bookmarks."
      action={<Row><Button variant="outline" onClick={app.wallet}><Wallet size={15}/> {connected ? roles[role].name : 'Connect demo wallet'}</Button><Button to="/so/create/create"><Plus size={15}/> Create Soul</Button></Row>} />
    {connected ? <>
      <div className="holding-stats">{[[ currency(app.state.balances[role]),'Demo wallet balance' ],[owned.length,'Souls'],[collections.filter(c => c.owner === role).length,'Collection Rights'],[items.length,'Components'],[currency(revenue),'Withdrawable earnings']].map(([value,label]) => <div key={label} className="panel"><strong>{value}</strong><span>{label}</span></div>)}</div>
      <Tabs values={holdingTabs} active={tab} onChange={t => app.nav('/so/mine/' + t)} />
      {tab === 'souls' && <><div className="section-line"><span>{owned.length} owned Souls</span><Button size="sm" variant="ghost" onClick={() => app.act(() => {},'Holdings refreshed')}><RefreshCcw size={14}/> Refresh</Button></div>
        <div className="tiles">{owned.map(a => <AssetTile key={a.id} asset={a} type="soul" badge={a.origin}><Button size="sm" variant="outline" to={'/so/soul/' + a.id}>Manage</Button>{a.original && <Button size="sm" variant="teal" to={'/so/wardrobe/' + a.id}>Wardrobe</Button>}</AssetTile>)}</div>{!owned.length && <Notice>Your issued and purchased Souls appear here.</Notice>}</>}
      {tab === 'collections' && <><div className="section-line"><span>{collections.length} relevant Collections</span><Button size="sm" variant="outline" to="/so/create/collection">Create Collection</Button></div>
        <div className="tiles">{collections.map(a => <AssetTile key={a.id} asset={a} type="collection" badge={a.owner === role ? 'Right holder' : 'Creator'} />)}</div>{!collections.length && <Notice>Collections you create or buy appear here.</Notice>}</>}
      {tab === 'components' && <><div className="section-line"><span>{items.length} owned Components</span><Button size="sm" variant="outline" to="/so/market/components">Browse Components</Button></div>
        <div className="tiles">{items.map(a => <AssetTile key={a.id} asset={a} type="item" badge={a.type}/>)}</div>{!items.length && <Notice>Standalone Components are delivered here after a confirmed purchase.</Notice>}</>}
      {tab === 'activity' && <section className="panel stack">
        <Row><h2>Activity and earnings</h2><span className="spacer"/><Button variant="gold" disabled={!revenue} onClick={() => app.request({
          key:'withdraw',kind:'withdraw',title:'Withdraw demo earnings',payload:{ amount: revenue, name:currency(revenue) },phases:[phase('Review earnings withdrawal',0,'withdraw')],
        })}>Withdraw earnings</Button></Row>
        <Meta rows={[[ 'Available',currency(revenue) ],['Previously withdrawn',currency(app.state.withdrawals[role] || 0)],['Confirmed phases',transactions.length]]}/>
        {transactions.map(t => <Link key={t.ref} to={'/request/' + t.requestId} className="request-row"><span><strong>{t.action}</strong><small>{t.asset} · {t.ref}</small></span><span>{currency(t.amount)}</span></Link>)}
        {!transactions.length && <p className="muted">Confirmed demo transactions appear here.</p>}
      </section>}
      {tab === 'bookmarks' && <section className="stack"><Row><h2>Private bookmarks</h2><Button variant="outline" onClick={() => setUnlock(unlock ? '' : role)}>{unlock ? 'Lock bookmarks' : 'Unlock private bookmarks'}</Button><Button variant="ghost" to="/requests">Bookmark recovery</Button></Row>
        {unlock !== role ? <Notice>Unlock with the current demo wallet to show its private bookmarks.</Notice> : bookmarks.length ? <div className="tiles">{bookmarks.map(([type,a]) => <AssetTile key={a.id} type={type} asset={a}><BookmarkButton id={a.id} type={type} /></AssetTile>)}</div> : <Notice>No bookmarks saved for this wallet.</Notice>}
      </section>}
    </> : <Notice><button className="text-button" onClick={app.wallet}>Connect your demo wallet</button> to read its asset portfolio.</Notice>}
  </main>
}
export function ItemDetail({ id }) {
  const app = useApp()
  const item = ownerAsset(app.state,'item',id)
  if (!item) return <main className="wrap"><Notice>Component unavailable.</Notice><Button to="/so/market/components">Components</Button></main>
  const own = item.owner === app.state.role && app.state.connected
  const compatible = app.state.souls.filter(s => s.owner === app.state.role && s.equipment && !s.price && (s.tracks || defaultParts()).some(t => t.key === item.slot))
  return <main className="wrap">
    <Back to="/so/market/components">Component market</Back>
    <section className="panel asset-head">
      <Art src={item.cover} alt={item.name} />
      <div className="stack"><Row><Badge color="teal">{item.type}</Badge><Badge>Standalone Component</Badge></Row>
      <h1>{item.name}</h1><Meta rows={[[ 'Item ID',item.id ],['Slot',item.slot],['Holder',roles[item.owner].name],['Pack provenance',item.packId || 'Maker Base']]} />
      <TradeActions asset={item} type="item" /><BookmarkButton type="item" id={id} /></div>
    </section>
    {own && <section className="panel stack"><h2>Equip on a compatible Soul</h2>{compatible.length ? compatible.map(s => <Button variant="outline" key={s.id} to={'/so/wardrobe/' + s.id}>{s.name} · Wardrobe <ArrowRight size={15}/></Button>) : <Notice>This wallet needs an unlisted compatible Soul before it can equip the Component.</Notice>}</section>}
  </main>
}
const soulTabs = [['info','Overview'],['character','Soul Character'],['memory','Memory'],['skills','Skills'],['sprite','Sprite'],['access','Access']]
const scopes = [['character','Soul Character'],['memory','Memory'],['append-memory','Append Memory'],['skills','Skills'],['sprite','Sprite'],['audio','Audio']]
const soulMutation = (app, soul, kind, title, payload = {}, amount = .02) => app.request({ key: kind + '/' + soul.id, kind, title,
  payload: { id: soul.id, name: soul.name, epoch: soul.epoch, ...payload }, phases: [phase(title,amount,kind)] })
async function saveReference(ref, name, flash) {
  try { download(name,await getFile(ref)) } catch(e) { flash(e.message) }
}
export function SoulDetail({ id, section }) {
  const app = useApp()
  const s = ownerAsset(app.state,'soul',id)
  if (!s) return <main className="wrap"><Notice>Soul unavailable. Check the original receipt or open My Souls.</Notice><Button to="/so/mine">My Souls</Button></main>
  const owner = app.state.connected && app.state.role === s.owner
  const tab = soulTabs.some(([id]) => id === section) ? section : 'info'
  return <main className="wrap">
    <Back to={owner ? '/so/mine' : '/so/market'}>{owner ? 'My Souls' : 'Market'}</Back>
    <section className="panel asset-head"><Art src={s.cover} alt={s.name + ' original artwork'} />
      <div className="stack"><Row><Badge color="teal">{s.origin}</Badge>{s.activeSprite && <Badge color="success">Active Sprite</Badge>}{s.collectionId && <Link className="small-link" to={'/so/collection/' + s.collectionId}>Collection member <ChevronRight size={13}/></Link>}</Row>
        <h1>{s.name}</h1><p>{s.description}</p><Meta rows={[[ 'Soul ID',<code data-testid="detail-soul">{s.id}</code> ],['OC ID',s.ocId],['Current owner',roles[s.owner].name]]} />
        <Row>{s.original && owner && <Button to={'/so/wardrobe/' + s.id}><Layers size={16}/> Open Wardrobe</Button>}<BookmarkButton id={s.id} type="soul" /></Row>
        <TradeActions asset={s} type="soul" />
      </div>
    </section>
    <Tabs values={soulTabs} active={tab} onChange={t => app.nav('/so/soul/' + s.id + '/' + t)} />
    <section className="panel stack" key={s.id + '/' + app.state.role + '/' + s.epoch + '/' + tab}>
      {tab === 'info' && <>
        <h2>Origin and identity</h2>
        <Meta rows={[[ 'Source',s.origin ],['State object',s.stateId],['Ownership epoch',s.epoch],['Creator',roles[s.creator]?.name],['World',s.world || 'Neon Archive'],['Tags',s.tags || '—'],
          ...(s.makerId ? [['Source Maker',<Link to={'/ac/player/' + s.makerId}>{s.makerId} · V{s.makerVersion}</Link>]] : []), ...(s.nftId ? [['Original NFT',s.nftId]] : []), ...(s.sourceName ? [['Import source',s.sourceName]] : [])]} />
        <Row><Button variant="outline" onClick={async () => {
          try { await navigator.clipboard.writeText(s.id); app.flash('Soul ID copied') } catch { app.flash(s.id) }
        }}><Copy size={14}/> Copy Soul ID</Button><Button variant="outline" to="/requests">Content recovery</Button></Row>
        {!s.original && <Notice>This Soul uses its uploaded cover and Living Content. Wardrobe requires a composable Animacraft source and an equipment state.</Notice>}
        {s.original && <Notice>The cover is the original exported artwork. Current equipment and saved looks appear in Wardrobe.</Notice>}
      </>}
      {tab === 'character' && <><h2>Soul Character</h2>{canRead(app.state,s,'character') ? <><pre>{s.persona || 'No persona document.'}</pre>{s.persona && <Button variant="outline" onClick={() => download('soul.md',s.persona,'text/markdown')}><Download size={14}/> Download soul.md</Button>}</> : <Locked soul={s} scope="character" />}</>}
      {tab === 'memory' && <Memory soul={s} />}
      {tab === 'skills' && <Skills soul={s} owner={owner} />}
      {tab === 'sprite' && <Sprite soul={s} owner={owner} />}
      {tab === 'access' && <Access soul={s} owner={owner} />}
    </section>
  </main>
}
function Locked({ soul, scope }) {
  const app = useApp()
  const offer = soul.accessPrices[scope]
  const [quote,setQuote] = useState(false)
  return <><Notice>This content is available to the owner and wallets with a matching access grant.</Notice>
    {!!offer && <Button variant="gold" onClick={() => app.state.connected ? setQuote(true) : app.wallet()}>Buy reading access · {currency(offer.price)}</Button>}
    {quote && <Modal title="Review paid reading access" onClose={() => setQuote(false)}><Meta rows={[[ 'Soul',soul.name ],['Content',scopes.find(([k]) => k === scope)?.[1] || scope],['Fee',currency(offer.price)],['Protocol fee included',currency(splitPrice(soul,'content',offer.price).protocol)],['Duration',offer.hours ? offer.hours + ' hours' : 'No expiry']]} />
      <FormActions onBack={() => setQuote(false)} back="Cancel"><Button onClick={() => app.request({
        key: 'buy-content/' + soul.id + '/' + scope, kind:'buyContent', title:'Purchase content access', payload:{ id:soul.id, name:soul.name, scope, hours:offer.hours, epoch:soul.epoch, split:splitPrice(soul,'content',offer.price) },
        phases: [phase('Approve paid reading access',offer.price,'buyContent')],
      })}>Prepare access request</Button></FormActions></Modal>}
  </>
}
function Memory({ soul }) {
  const app = useApp()
  const [text,setText] = useState('')
  const readable = canRead(app.state,soul,'memory')
  const appendable = canRead(app.state,soul,'append-memory')
  return <><h2>Memory</h2>{readable ? (soul.memories.length ? soul.memories.map((m,i) => <details key={m.id} className="preview-detail" open={i === 0}><summary>{i ? 'Memory ' + i : 'Founding memory'}</summary><pre>{m.text}</pre></details>) : <p className="muted">There are no memories yet.</p>) : <Locked soul={soul} scope="memory" />}
    {appendable && <><TextContent label="New memory" name="memory.md" value={text} onChange={setText}/><Button disabled={!text.trim()} onClick={() => soulMutation(app,soul,'memory','Append memory',{ text })}>Append memory</Button></>}</>
}
function Skills({ soul, owner }) {
  const app = useApp()
  const [file,setFile] = useState(null)
  return <><h2>Skills</h2>{canRead(app.state,soul,'skills') ? soul.skills ? <Button variant="outline" onClick={() => saveReference(soul.skills,'skills.zip',app.flash)}><Download size={15}/> Download skills.zip</Button> : <p className="muted">No skill package has been added.</p> : <Locked soul={soul} scope="skills" />}
    {owner && <><FileField label="Upload skill package" accept=".zip" current={file?.name} onFile={f => {
      if (!/\.zip$/i.test(f.name)) throw new Error('Select a ZIP file.')
      setFile(f)
    }} /><Row><Button disabled={!file} onClick={async () => {
      try { soulMutation(app,soul,'skills','Update skill package',{ ref:await storeFile(file) }) } catch(e) { app.flash(e.message) }
    }}>Save skill package</Button>{soul.skills && <Button variant="outline" onClick={() => soulMutation(app,soul,'skills','Remove skill package',{ ref:null })}>Remove package</Button>}</Row></>}</>
}
const spriteBase = './assets/sprite/'
function Sprite({ soul, owner }) {
  const app = useApp()
  const [sheet,setSheet] = useState(null)
  const [config,setConfig] = useState(null)
  const [validated,setValidated] = useState(null)
  const [error,setError] = useState('')
  const [open,setOpen] = useState(null)
  const [visibility,setVisibility] = useState('private')
  const readable = canRead(app.state,soul,'sprite')
  useEffect(() => {
    let active = true
    setValidated(null); setError('')
    if (sheet || config) void (async () => {
      try {
        const result = await validatePersonaSpriteDraft({ sheetFile:sheet,configFile:config })
        if (!result.ok) throw new Error(result.error)
        if (!sheet || sheet.type !== 'image/png') throw new Error('Select a PNG sprite sheet.')
        const bitmap = await createImageBitmap(sheet)
        const parsed = result.config
        const grid = Math.floor(bitmap.height / parsed.frameHeight) * parsed.columns
        const fits = Number.isInteger(parsed.frameWidth) && Number.isInteger(parsed.frameHeight) && bitmap.width >= parsed.frameWidth * parsed.columns
          && Object.values(parsed.animations).every(a => a.frames.every(f => f < grid))
        bitmap.close()
        if (!fits) throw new Error('Sprite frame indices or dimensions exceed the sheet.')
        if (active) setValidated(parsed)
      } catch(e) { if (active) setError(e.message) }
    })()
    return () => { active = false }
  },[sheet,config])
  async function append() {
    try {
      const ref = await storeFile(sheet)
      soulMutation(app,soul,'sprite','Append Sprite version',{ sprite:{ ref, config:validated, name:sheet.name, visibility } })
    } catch(e) { setError(e.message) }
  }
  const rows = soul.sprites.filter(v => readable || v.visibility === 'public')
  return <>
    <Row><h2>Persona Sprite</h2><Badge color={soul.activeSprite ? 'success' : 'muted'}>{soul.activeSprite ? 'Active binding' : 'No active binding'}</Badge></Row>
    <p className="muted">Append the sheet and its JSON config, then select which version the Soul binds for presentation.</p>
    {owner && <>
      <Row><Button variant="outline" onClick={async () => {
        try {
          const [sheet,config] = await Promise.all(['tiny-starfarer-static.png','persona-sprite-config.json'].map(f => getFile(spriteBase + f)))
          setSheet(new File([sheet],'tiny-starfarer-static.png',{ type:'image/png' }))
          setConfig(new File([config],'persona-sprite-config.json',{ type:'application/json' }))
        } catch(e) { setError(e.message) }
      }}>Use TINY Sprite sample</Button><a className="external" href={spriteBase + 'tiny-starfarer-static.png'} download>PNG sample</a><a className="external" href={spriteBase + 'persona-sprite-config.json'} download>JSON sample</a></Row>
      <div className="fields two"><FileField label="Persona sprite sheet" accept="image/png" onFile={setSheet} current={sheet?.name} /><FileField label="Sprite config JSON" accept=".json" onFile={setConfig} current={config?.name} /></div>
      <Field label="Download policy" options={[[ 'private','Owner / allowlist' ],['public','Public']]} value={visibility} onChange={setVisibility} />
      {error && <Notice variant="warning">{error}</Notice>}{validated && <Notice variant="success">Validated {validated.frameWidth} × {validated.frameHeight} frame configuration.</Notice>}
      <Row><Button disabled={!validated} onClick={append}>Append version</Button>{soul.activeSprite && <Button variant="outline" onClick={() => soulMutation(app,soul,'spriteActive','Clear active Sprite',{ spriteId:null })}>Clear active binding</Button>}</Row>
    </>}
    {rows.length ? <details className="preview-detail" open><summary>Version history · {rows.length}</summary>
      {rows.map((v,i) => <div className="inline-item" key={v.id}><span><strong>V{i+1} · {v.name}</strong><small>{v.id}</small></span><Row>{soul.activeSprite === v.id && <Badge color="success">Active</Badge>}<Button size="sm" variant="outline" onClick={() => setOpen(v)}>Open</Button>
        {owner && soul.activeSprite !== v.id && <Button size="sm" onClick={() => soulMutation(app,soul,'spriteActive','Set active Sprite',{ spriteId:v.id })}>Set active</Button>}</Row></div>)}
    </details> : readable ? <Notice>There are no Sprite versions yet.</Notice> : <Locked soul={soul} scope="sprite" />}
    {open && <Modal title={open.name} label="SPRITE VERSION" onClose={() => setOpen(null)}>
      <Art className="sprite-preview" src={open.ref} alt="Persona sprite sheet" />
      <Row><Button variant="outline" onClick={() => saveReference(open.ref,open.name,app.flash)}>Download PNG</Button><Button variant="outline" onClick={() => download('persona-sprite-config.json',open.config)}>Download config</Button></Row>
    </Modal>}
  </>
}
function Access({ soul, owner }) {
  const app = useApp()
  const [address,setAddress] = useState('')
  const [expiry,setExpiry] = useState('')
  const [grant,setGrant] = useState([])
  const [scope,setScope] = useState('character')
  const [price,setPrice] = useState('')
  const [hours,setHours] = useState('')
  function priceAction(remove = false) {
    soulMutation(app,soul,'accessPrice',remove ? 'Remove access offer' : 'Save access pricing',{ scope, price:remove ? null : Number(price), hours:Number(hours) || 0 })
  }
  return <>
    <h2>Content access and pricing</h2>
    {owner ? <>
      <div className="split align-start">
        <form className="panel stack compact" onSubmit={e => {
          e.preventDefault(); soulMutation(app,soul,'grant','Authorize scoped content access',{ address:address.toLowerCase(), expiry:expiry ? new Date(expiry).toISOString() : '', scopes:grant })
        }}>
          <h3>Grant access</h3><Field label="Grantee Sui Address" value={address} onChange={setAddress} required pattern="0x[0-9a-fA-F]{64}" />
          <Button size="sm" variant="outline" onClick={() => setAddress(roles.buyer.address)}>Use Market Buyer address</Button>
          <div className="fields two">{scopes.map(([k,label]) => <CheckField key={k} label={label} checked={grant.includes(k)} onChange={on => setGrant(list => on ? [...list,k] : list.filter(x => x !== k))} />)}</div>
          <Field label="Expiry" type="datetime-local" value={expiry} onChange={setExpiry} />
          <Button type="submit" disabled={!grant.length}>Authorize</Button>
        </form>
        <form className="panel stack compact" onSubmit={e => { e.preventDefault(); priceAction() }}>
          <h3>Paid reading</h3><Field label="Content kind" options={scopes.filter(([k]) => k !== 'append-memory')} value={scope} onChange={v => { setScope(v); setPrice(soul.accessPrices[v]?.price ?? ''); setHours(soul.accessPrices[v]?.hours ?? '') }} />
          <Field label="Price (demo USDC)" type="number" min=".01" max="100" step=".01" value={price} onChange={setPrice} required />
          <Field label="Duration (hours)" type="number" min="0" max="8760" value={hours} onChange={setHours} hint="Blank means no expiry."/>
          <Row><Button type="submit">Save pricing</Button>{soul.accessPrices[scope] && <Button variant="outline" onClick={() => priceAction(true)}>Remove pricing</Button>}</Row>
          {Object.entries(soul.accessPrices).map(([k,p]) => <small key={k}>{scopes.find(s => s[0] === k)?.[1]} · {currency(p.price)} · {p.hours ? p.hours + 'h' : 'No expiry'}</small>)}
        </form>
      </div>
      <h3>Current grants</h3>
      {soul.grants.map(g => <div className="inline-item" key={g.id}><span><strong>{Object.values(roles).find(r => r.address === g.address)?.name || g.address}</strong><small>{g.scopes.join(', ')} · {g.expiry || 'No expiry'}</small></span><Row>
        <Button size="sm" variant="outline" onClick={() => soulMutation(app,soul,'revoke','Revoke all access',{ grantId:g.id, scopes:g.scopes })}>{g.purchased ? 'Revoke purchaser access' : 'Revoke all'}</Button>
        {!g.purchased && <><Button size="sm" variant="ghost" onClick={() => soulMutation(app,soul,'revoke','Revoke docs access',{ grantId:g.id, scopes:['character','memory','append-memory','skills'] })}>Revoke Docs</Button>
          <Button size="sm" variant="ghost" onClick={() => soulMutation(app,soul,'revoke','Revoke asset access',{ grantId:g.id, scopes:['sprite','audio'] })}>Revoke Assets</Button></>}</Row></div>)}
      {!soul.grants.length && <p className="muted">No scoped grants yet.</p>}
    </> : <><p className="muted">Use the content tabs to check the current wallet’s read access and available offers.</p>
      {scopes.filter(([k]) => k !== 'append-memory').map(([k,label]) => <div className="inline-item" key={k}><strong>{label}</strong><Badge color={canRead(app.state,soul,k) ? 'success' : 'muted'}>{canRead(app.state,soul,k) ? 'Granted' : soul.accessPrices[k] ? 'Paid access available' : 'Restricted'}</Badge></div>)}</>}
  </>
}

const looks = [
  ['Archive Courier A',basicLook,ART.a],
  ['Arctic Vanguard B',lookB,ART.b],
  ['Expedition C',{...basicLook,body:'c',gear:'c'},ART.c],
]
function getWardrobeTracks(soul, app) {
  const base = soul.tracks || defaultParts()
  const eligible = app.state.packs.filter(p => p.makerId === soul.makerId && (!p.makerVersion || p.makerVersion === soul.makerVersion))
  const equipped = Object.values(soul.equipment)
  const options = eligible.filter(p => soul.attachedPacks.includes(p.id) || equipped.includes(p.id))
  return base.map(track => ({
    ...track, items: [...track.items, ...options.filter(p => p.slots.includes(track.key) && !track.items.some(i => i.id === p.id)).map(p => ({
      id:p.id, name:p.styleName || names[track.key]?.[p.edition] || p.name, styles:[{ id:'default', name:'Pack Style', asset:p.asset || './assets/layers/' + track.key + '-' + p.edition + '.png' }],
    }))],
  }))
}
function selectionName(track, value) {
  return value && value !== 'none' ? track.items.find(i => i.id === value)?.name || value : 'Empty'
}
function currentSelection(soul) {
  return { look:soul.equipment, itemRefs:soul.equippedItems, styles:soul.equippedStyles || soul.styleRefs || {}, tints:soul.equippedTints || {} }
}
export function Wardrobe({ id }) {
  const app = useApp()
  const s = ownerAsset(app.state,'soul',id)
  if (!s || !s.original) return <main className="wrap narrow"><Back to={s ? '/so/soul/' + id : '/so/mine'} />
    <PageTitle title="Wardrobe unavailable" subtitle={s?.name} /><Notice>A composable Animacraft source and active equipment state are required. {s ? 'This Soul’s artwork and content are available on its detail page.' : 'Open an existing Soul from My Souls.'}</Notice></main>
  if (!app.state.connected || app.state.role !== s.owner) return <main className="wrap narrow">
    <Back to={'/so/soul/' + id}>Soul details</Back><PageTitle title="Wardrobe" subtitle={s.name}/><Notice>Connect the current owner to view or change equipped appearance.</Notice><Button onClick={app.wallet}>Switch demo wallet</Button></main>
  return <WardrobeControls key={s.id + '/' + s.epoch + '/' + s.revision} soul={s}/>
}
function WardrobeControls({ soul }) {
  const app = useApp()
  const [mode,setMode] = useState('current')
  const [trial,setTrial] = useState(null)
  const [review,setReview] = useState(false)
  const [slot,setSlot] = useState('body')
  const [picking,setPicking] = useState(null)
  const [pack,setPack] = useState('')
  const tracks = getWardrobeTracks(soul,app)
  const keys = tracks.map(t => t.key)
  const current = currentSelection(soul)
  const selection = trial || current
  const track = tracks.find(t => t.key === slot) || tracks[0]
  const eligible = app.state.packs.filter(p => p.makerId === soul.makerId && (!p.makerVersion || p.makerVersion === soul.makerVersion))
  const targetPack = eligible.find(p => p.id === pack)
  const allowed = p => p.creator === app.state.role || app.state.entitlements[app.state.role + '/' + p.id]
  const held = app.state.items.filter(i => i.owner === app.state.role && i.price === null && i.slot === track?.key)
  const pending = activeRequest(app.state,'equip/' + soul.id)
  const completed = app.state.requests.find(r => r.actor === app.state.role && r.key === 'equip/' + soul.id && r.status === 'complete')
  const selectedStyle = picking && picking.style
  const hasPresets = tracks.some(p => p.key === 'body' && p.items.some(i => i.id === 'b')) && tracks.some(p => p.key === 'gear' && p.items.some(i => i.id === 'b'))
  function select(key,value,ref,style,tint) {
    const next = {
      look:{ ...selection.look,[key]:value }, itemRefs:{ ...selection.itemRefs }, styles:{ ...selection.styles }, tints:{ ...selection.tints },
    }
    delete next.itemRefs[key]; delete next.styles[key]; delete next.tints[key]
    if (ref) next.itemRefs[key] = ref
    if (style) next.styles[key] = style
    if (tint) next.tints[key] = tint
    setTrial(next); setMode('current')
  }
  function compare(next) {
    setTrial({ ...next, itemRefs:next.itemRefs || {}, styles:next.styles || {}, tints:next.tints || {} }); setMode('current')
  }
  function apply() {
    soulMutation(app,soul,'equip','Apply equipment',{
      look:trial.look, itemRefs:trial.itemRefs, styles:trial.styles, tints:trial.tints, revision:soul.revision,
      changes:tracks.filter(t => trial.look[t.key] !== current.look[t.key] || trial.itemRefs[t.key] !== current.itemRefs[t.key] || trial.styles[t.key] !== current.styles[t.key] || trial.tints[t.key] !== current.tints[t.key]).map(t => t.name + ' → ' + selectionName(t,trial.look[t.key])),
    })
  }
  const snapshot = { soulId:soul.id, stateId:soul.stateId, owner:roles[soul.owner].address, ownershipEpoch:soul.epoch, listed:soul.price != null, equipment:soul.equipment, release:{writesEnabled:true} }
  const readback = () => { setTrial(null); app.act(() => {},'Current equipment read from the demo ledger.') }
  const composition = (s,label) => <Composition look={s.look} parts={tracks} label={label} styles={s.styles} tint={soul.tint} tints={s.tints} />
  return <main className="wrap wardrobe-page">
    <Back to={'/so/soul/' + soul.id}>Soul details</Back>
    <PageTitle label="ANIMACRAFT SOUL" title="Wardrobe" subtitle={soul.name + ' · ' + soul.id} action={<Row><Button variant="outline" onClick={readback}><RefreshCcw size={15}/> Refresh</Button><Button variant="outline" to="/so/market/components">Component Market</Button></Row>} />
    <section className="panel stack wardrobe-current">
      <Row><div><h2>Current equipped appearance</h2><p className="muted">Original export, current equipment and preview belong to this same OC.</p></div><span className="spacer"/><Badge color="teal">Equipment revision {soul.revision}</Badge></Row>
      <Meta rows={[[ 'OC identity',soul.ocId ],['Source Maker',<Link to={'/ac/player/' + soul.makerId}>{soul.makerId} · V{soul.makerVersion}</Link>],['Soul / State',soul.id + ' / ' + soul.stateId]]}/>
      <Row><Button variant={mode === 'current' ? 'primary' : 'outline'} onClick={() => setMode('current')}>View current appearance</Button>
        <Button variant={mode === 'original' ? 'primary' : 'outline'} onClick={() => setMode('original')}>View original export</Button>
        {completed && <Button size="sm" variant="outline" to={'/request/' + completed.id}>Query last equipment receipt</Button>}
        {pending && <Button size="sm" to={'/request/' + pending.id}>Resume equipment request</Button>}</Row>
      {mode === 'original' ? <figure className="wardrobe-figure"><Art src={soul.cover} alt="Original exported artwork"/><figcaption>Original exported artwork</figcaption></figure>
        : <div className={'wardrobe-figures ' + (trial ? 'compare' : '')}>
          <figure className="wardrobe-figure">{composition(current,'Current equipped appearance')}<figcaption><Badge color="success">Current</Badge> Confirmed equipment · revision {soul.revision}</figcaption></figure>
          {trial && <figure className="wardrobe-figure">{composition(trial,'Try-on appearance')}<figcaption><Badge color="gold">Try-on</Badge> Unsaved preview</figcaption></figure>}</div>}
      {trial && <FormActions onBack={() => setTrial(null)} back="Cancel try-on"><Button disabled={soul.price != null} onClick={() => setReview(true)}>Review &amp; apply look</Button></FormActions>}
    </section>
    {soul.price != null && <Notice variant="warning">This Soul is listed. Delist it before changing equipment.</Notice>}
    {hasPresets && <section className="panel stack"><Row><h2>Try a full look</h2><Badge>v3 visual reference extension</Badge></Row>
      <div className="look-grid">{looks.filter(([,look]) => tracks.filter(t => ['body','gear'].includes(t.key)).every(t => t.items.some(i => i.id === look[t.key]))).map(([name,look,src]) =>
        <button className="look-card" key={name} onClick={() => compare({ look:{ ...current.look,...Object.fromEntries(tracks.filter(t => t.items.some(i => i.id === look[t.key])).map(t => [t.key,look[t.key]])) } })}>
          <Art src={src} alt="" /><span><strong>{name}</strong><small>Try on</small></span></button>)}</div>
    </section>}
    <div className="split align-start wardrobe-lower">
      <section className="panel stack">
        <h2>Equipment slots</h2>
        <p className="muted">Select one slot to replace or remove its equipment. Preview changes before applying them.</p>
        <Field label="Equipment slot" value={track?.key || ''} options={tracks.map(t => [t.key,t.name])} onChange={setSlot}/>
        {track && <>
          <div className="inline-item"><span><strong>Current · {selectionName(track,current.look[track.key])}</strong><small>{current.itemRefs[track.key] || 'Maker style'}</small></span>
            <Button size="sm" variant="outline" disabled={selection.look[track.key] === 'none'} onClick={() => select(track.key,'none')}>Unequip {track.name}</Button></div>
          <h3>Maker and attached Pack Styles</h3>
          <div className="item-grid">{track.items.flatMap(item => item.styles.map(style => <button className={'item-choice ' + (item.id === selection.look[track.key] && (!selection.styles[track.key] || selection.styles[track.key] === style.id) ? 'active' : '')} key={item.id + '/' + style.id} onClick={() => select(track.key,item.id,null,style.id)}>
            <Art src={style.asset} alt="" /><span>{item.name}{item.styles.length > 1 ? ' · ' + style.name : ''}</span></button>))}</div>
          <h3>Owned standalone Components</h3>
          {held.map(i => <div className="inline-item" key={i.id}><span><strong>{i.name}</strong><small>{i.type} · {i.id}</small></span><Button size="sm" variant="outline" onClick={() => setPicking({ item:i, style:'', tint:'' })}>Select Style</Button></div>)}
          {!held.length && <p className="muted">This wallet holds no standalone Components for this slot.</p>}
        </>}
      </section>
      <section className="panel stack">
        <h2>Expansion Pack access</h2>
        <p className="muted">Use an eligible Pack to attach additional styles to this Maker version.</p>
        <Field label="Choose Expansion Pack" value={pack} options={[[ '', 'Select a Pack' ],...eligible.map(p => [p.id,p.name])]} onChange={setPack} />
        {targetPack && <div className="stack"><Row><strong>{targetPack.name}</strong><Badge color={allowed(targetPack) ? 'success' : 'muted'}>{soul.attachedPacks.includes(pack) ? 'Attached' : allowed(targetPack) ? 'Eligible' : 'Access required'}</Badge></Row>
          <p>{targetPack.description}</p>
          {!allowed(targetPack) ? <Button variant="outline" onClick={() => app.request({
            key:'pack-access/' + pack,kind:'packAccess',title:'Purchase Pack access',payload:{ packId:pack,name:targetPack.name,creator:targetPack.creator },phases:[phase('Approve Pack access',targetPack.price,'packAccess')],
          })}>Get Pack access · {currency(targetPack.price)}</Button>
          : !soul.attachedPacks.includes(pack) ? <Button variant="outline" onClick={() => soulMutation(app,soul,'attachPack','Attach Pack definition',{ packId:pack })}>Attach Pack definition</Button> : <Button variant="outline" onClick={() => setSlot(targetPack.slots[0])}>View attached styles</Button>}
        </div>}
        {!eligible.length && <p className="muted">No eligible Packs for this Maker version.</p>}
        <div className="divider"/>
        <LoadoutContext.Provider value={{ soul,trackKeys:keys }}><NativeLoadouts snapshot={snapshot} blocked={!!pending} canApply={soul.price == null} onApply={async content => {
          compare(content); setReview(true)
        }} /></LoadoutContext.Provider>
      </section>
    </div>
    {review && trial && <Modal title="Review equipment changes" label="WARDROBE" onClose={() => setReview(false)} wide>
      <Meta rows={[[ 'Soul ID',soul.id ],['OC ID',soul.ocId],['Current revision',soul.revision]]} />
      <div className="split"><div className="stack">{composition(trial,'Review appearance')}</div><div className="stack">
        {tracks.map(t => <div className="inline-item" key={t.key}><span><strong>{t.name}</strong><small>{selectionName(t,current.look[t.key])} → {selectionName(t,trial.look[t.key])}</small></span>{(trial.look[t.key] !== current.look[t.key] || trial.itemRefs[t.key] !== current.itemRefs[t.key] || trial.styles[t.key] !== current.styles[t.key] || trial.tints[t.key] !== current.tints[t.key]) && <Badge color="gold">Changed</Badge>}</div>)}
      </div></div>
      <FormActions onBack={() => setReview(false)}><Button onClick={apply}>Review equipment request</Button></FormActions>
    </Modal>}
    {picking && <Modal title="Select component Style and color" onClose={() => setPicking(null)}>
      <Meta rows={[[ 'Component',picking.item.name ],['Item ID',picking.item.id],['Slot',picking.item.slot]]} />
      <Field label="Style" options={[[ '', 'Choose a Style' ],['default',picking.item.name]]} value={picking.style} onChange={v => setPicking(p => ({ ...p,style:v }))} />
      <Field label="Color" options={[[ '', 'Choose a color' ],['original','Original'],['#8d74ff','Archive Violet'],['#2db7a3','Archive Teal']]} value={picking.tint} onChange={v => setPicking(p => ({ ...p,tint:v }))} disabled={!selectedStyle} />
      <FormActions onBack={() => setPicking(null)} back="Cancel"><Button disabled={!picking.style || !picking.tint} onClick={() => {
        select(picking.item.slot,picking.item.style,picking.item.id,picking.style,picking.tint === 'original' ? null : picking.tint); setPicking(null)
      }}>Try component</Button></FormActions>
    </Modal>}
  </main>
}
