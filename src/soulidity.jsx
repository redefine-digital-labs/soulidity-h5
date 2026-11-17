import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bookmark, Box, ChevronRight, Copy, Download, Layers, Plus, RefreshCcw, Search, SlidersHorizontal, Wallet } from 'lucide-react'
import { ART, activeRequest, advance, basicLook, canRead, currency, defaultParts, lookB, makeRequest, names, ownerAsset, phase, roles, setShowcase, showcaseSource, splitPrice, verifyEquipmentTarget } from './model'
import { download, getFile, storeFile } from './files'
import { Art, Back, Badge, Button, CheckField, Composition, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, TextContent, Tile, useApp } from './ui'
import { FilterTabs } from './vendor/filter-tabs'
import { TabStrip } from './vendor/tab-strip'
import { NativeLoadouts } from './vendor/native-loadouts'
import { validatePersonaSpriteDraft } from './vendor/persona-sprite'
import { assetRoute, BookmarkButton, TradeActions, typeLabel } from './trade'
import { LoadoutContext } from './loadout-adapter'
import { EquipmentBoard } from './equipment-board'
import { RecoveryBackup } from './main'
import { requestMakerAccess } from './equipment-ui'
import { equipmentSlots, externalPlacementIssue, heldPackPass, isPaidPack, itemCompatibility, makerAccess, makerRelease, packIdFor, packItemKey, packOwned, packStyles, packUsableOnSoul, publicStyle, selectionExcluded, soulPackCompatible, soulPackPass, sourceMatches } from './equipment'

function Tabs({ values, active, onChange }) {
  return <TabStrip className="product-tabs" tabs={values.map(([id,label]) => ({ id,label }))} activeId={active} onChange={onChange} />
}
function AssetTile({ asset, type, badge, children, to = assetRoute(type,asset.id) }) {
  return <Tile to={to} src={asset.cover} title={asset.name} subtitle={asset.description || asset.id} badge={badge || typeLabel[type]}>
    <span className="asset-caption">{asset.price != null ? <strong>{currency(asset.price)}</strong> : <code>{asset.id}</code>}</span>{children || <Link className="small-link" to={to}>View <ChevronRight size={14}/></Link>}
  </Tile>
}
const marketTabs = [['souls','Souls'],['collections','Collections'],['components','Components'],['packs','Expansion Packs']]
const marketTypes = { souls: 'soul', collections: 'collection', components: 'item', packs:'pack' }
export function Market({ section, packId }) {
  const app = useApp()
  const tab = marketTypes[section] ? section : 'souls'
  const type = marketTypes[tab]
  const returnPack = tab === 'souls' && app.state.packs.find(pack => pack.id === packId && isPaidPack(pack))
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('Newest')
  const [filters, showFilters] = useState(false)
  const [filter, setFilter] = useState({ min: '', max: '', creator: '', origin: '' })
  const min = filter.min ? +filter.min : -Infinity
  const max = filter.max ? +filter.max : Infinity
  const set = (k,v) => setFilter(s => ({ ...s,[k]:v }))
  const matching = app.state[tab === 'components' ? 'items' : tab].filter(a => a.price != null && (tab !== 'packs' || a.status === 'Published' && !a.offerPaused) &&
    (!returnPack || soulPackCompatible(returnPack,a)) &&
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
    <FilterTabs className="flex-wrap" tabs={marketTabs.map(([id,label]) => ({id,label}))} activeId={tab} onChange={t => app.nav('/so/market/' + t)} />
    <div className="section-line"><span>{matching.length} active {matching.length === 1 ? 'listing' : 'listings'}</span><Button size="sm" variant="ghost" onClick={() => app.act(() => {},'Market readback refreshed')}><RefreshCcw size={14}/> Refresh</Button></div>
    {tab === 'collections' && <Notice>Collection Right listings transfer royalty rights. Individual member Souls have their own listings.</Notice>}
    {tab === 'components' && <Notice>Standalone Components deliver to the buyer wallet. Equipment is managed separately on a compatible Soul.</Notice>}
    {tab === 'packs' && <Notice>Buy a paid Pack for a compatible Soul you already own. It follows that Soul when sold. Free and included Packs follow their own access rules.</Notice>}
    {returnPack && <Notice>These Souls support {returnPack.name}. Buy a Soul, then continue from its receipt to purchase the Pack separately. <Link to={'/so/pack/' + returnPack.id}>Return to Pack</Link></Notice>}
    <div className="tiles">{matching.map(a => type === 'pack' ? <Tile key={a.id} to={'/so/pack/' + a.id} title={a.name} subtitle={a.description} badge={a.price ? currency(a.price) : a.accessKind === 'INCLUDED_WITH_MAKER' ? 'Included' : 'Free claim'} /> : <AssetTile key={a.id} asset={a} type={type} badge={a.type} to={returnPack ? '/so/soul/' + a.id + '/info/' + returnPack.id : undefined} />)}</div>
    {!matching.length && <section className="panel empty"><Search size={25}/><h3>{returnPack ? 'No compatible Souls are listed' : 'No matching listings'}</h3>
      <p>{returnPack ? 'Create a Soul with this Pack’s Maker release, then return to buy the Pack.' : 'Change the search or filters to see other assets.'}</p>
      {returnPack && <Button to={'/ac/player/' + returnPack.makerId + '/v' + (returnPack.makerVersion ?? 1) + '/' + returnPack.id}>Create a compatible Soul</Button>}
    </section>}
  </main>
}
const holdingTabs = [['souls','Owned'],['collections','Collections'],['components','Components'],['packs','Pack access'],['activity','Activity'],['bookmarks','Bookmarks']]
function PortfolioRow({ asset, summary, status, actions, note }) {
  return <article className="panel portfolio-row">
    <div className="portfolio-identity">
      <div className="portfolio-thumb" aria-hidden="true"><Art src={asset.cover}/></div>
      <div className="portfolio-text"><h3>{asset.name}</h3><small>{summary} · <code>{asset.id}</code></small></div>
    </div>
    <div className="portfolio-controls">
      <Row>{status}{asset.price != null && <><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></>}</Row>
      <Row>{actions}</Row>
      {note && <small className="muted">{note}</small>}
    </div>
  </article>
}

function SoulHolding({ soul }) {
  const listed = soul.price != null
  const detail = assetRoute('soul',soul.id)
  return <PortfolioRow asset={soul} summary={soul.origin}
    status={soul.original ? <Badge color="success">Wardrobe enabled</Badge> : !listed && <Badge>Held</Badge>}
    actions={<>
      <Button size="sm" variant="outline" to={detail}>Manage</Button>
      <Button size="sm" variant="outline" to={detail + (listed ? '/listing' : '/sell')}>{listed ? 'Manage listing' : 'Sell'}</Button>
    </>}
    note={listed && (soul.original ? 'Equipment is read-only while listed. Delist in Manage listing to edit.' : 'Delist in Manage listing to set up Wardrobe.')}/>
}

function CollectionHoldings({ collections, role }) {
  return [['Created by me',collections.filter(c => c.creator === role)],['Acquired Soul Collection Rights',collections.filter(c => c.creator !== role)]]
    .filter(([,group]) => group.length).map(([label,group]) => <section key={label} className="portfolio-list" aria-label={label}>
      <h2>{label} ({group.length})</h2>
      {group.map(c => <PortfolioRow key={c.id} asset={c} summary={c.members.length + ' / ' + c.capacity + ' members · ' + c.royalty + '% member royalty'}
        status={<><Badge color="teal">{c.owner === role ? 'Right holder' : 'Creator'}</Badge>
          {c.owner === role && !c.tradable && <Badge>Permanently bound</Badge>}</>}
        actions={<Link className="small-link" to={assetRoute('collection',c.id)}>View <ChevronRight size={14}/></Link>}/>)}
    </section>)
}

function ComponentHolding({ item }) {
  const app = useApp()
  const wornOn = app.state.souls.find(soul => Object.values(soul.equippedItems || {}).includes(item.id))
  return <article className="panel portfolio-component">
    <div className="portfolio-text"><h3>{item.name}</h3><small><code>{item.id}</code> · {item.makerId} · V{item.makerVersion}</small></div>
    <Row><Badge>{item.type}</Badge>{item.price != null && <><Badge color="gold">Listed</Badge><strong>{currency(item.price)}</strong></>}</Row>
    {wornOn && <small className="muted">Equipped on {wornOn.name}</small>}
    <Link className="small-link" to={assetRoute('item',item.id)}>View <ChevronRight size={14}/></Link>
  </article>
}

export function MySouls({ section }) {
  const app = useApp()
  const tab = holdingTabs.some(([id]) => id === section) ? section : 'souls'
  const role = app.state.role
  const [unlock, setUnlock] = useState('')
  const connected = app.state.connected
  const owned = app.state.souls.filter(s => s.owner === role)
  const collections = app.state.collections.filter(c => c.owner === role || c.creator === role)
  const items = app.state.items.filter(i => i.owner === role && !i.wardrobeSoulId)
  const packs = app.state.packs.filter(p => connected && packOwned(app.state,role,p))
  const soulPacks = owned.flatMap(soul => Object.values(soul.packPasses || {}).map(pass => ({ soul, pass,
    pack:app.state.packs.find(row => row.id === pass.packId) })))
  const historicalPaidPacks = app.state.requests.filter(r => r.actor === role && r.kind === 'packAccess' && r.status === 'complete'
    && r.results.passId && !r.results.soulId && isPaidPack(app.state.packs.find(pack => pack.id === r.payload.packId)))
  const revenue = app.state.revenue[role] || 0
  const transactions = app.state.activities.filter(a => a.actor === role)
  const earnings = (app.state.earnings || []).filter(row => row.wallet === role)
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
      <Tabs values={holdingTabs.map(([id,label]) => [id,id === 'souls' ? label + ' (' + owned.length + ')' : label])} active={tab} onChange={t => app.nav('/so/mine/' + t)} />
      {tab === 'souls' && <section className="portfolio-list" aria-label="Souls you hold">
        <div className="section-line"><h2>Souls you hold</h2><Button size="sm" variant="ghost" onClick={() => app.act(() => {},'Holdings refreshed')}><RefreshCcw size={14}/> Refresh</Button></div>
        {owned.map(soul => <SoulHolding key={soul.id} soul={soul}/>)}
        {!owned.length && <Notice>Your issued and purchased Souls appear here.</Notice>}
      </section>}
      {tab === 'collections' && <><div className="section-line"><span>{collections.length} relevant Collections</span><Button size="sm" variant="outline" to="/so/create/collection">Create Collection</Button></div>
        <CollectionHoldings collections={collections} role={role}/>
        {!collections.length && <Notice>Collections you create or buy appear here.</Notice>}</>}
      {tab === 'components' && <><div className="section-line"><span>{items.length} owned Components</span><Button size="sm" variant="outline" to="/so/market/components">Browse Components</Button></div>
        <div className="portfolio-components">{items.map(item => <ComponentHolding key={item.id} item={item}/>)}</div>
        {!items.length && <Notice>Standalone Components are delivered here after a confirmed purchase.</Notice>}</>}
      {tab === 'packs' && <section className="stack">
        <div className="section-line"><h2>Pack access</h2><Button variant="outline" size="sm" to="/so/market/packs">Browse Packs</Button></div>
        {!!soulPacks.length && <div className="tiles">{soulPacks.map(({soul,pass,pack}) => <Tile key={pass.id} title={pack?.name || pass.packId} badge="Paid Pack" subtitle={soul.name + ' · ' + soul.id + ' · ' + pass.id} to={'/so/wardrobe/' + soul.id + '/' + pass.packId} />)}</div>}
        {!!packs.length && <div className="tiles">{packs.map(p => <Tile key={p.id} title={p.name} badge="Wallet access" subtitle={heldPackPass(app.state,role,p.id)?.id || (p.creator === role ? 'Author access' : 'Included with Maker access')} to={'/so/pack/' + p.id} />)}</div>}
        {!soulPacks.length && !packs.length && <Notice>Paid Pack appears here for Souls you hold. Choose an existing compatible Soul on the offer page.</Notice>}
        {!!historicalPaidPacks.length && <div className="panel stack"><h3>Earlier wallet purchases</h3><p>These receipts have no confirmed Soul assignment.</p>
          {historicalPaidPacks.map(r => <Link key={r.id} to={'/request/' + r.id}>{r.title} · {r.results.passId}</Link>)}</div>}
      </section>}
      {tab === 'activity' && <section className="panel stack">
        <Row><h2>Activity and earnings</h2><span className="spacer"/><Button variant="gold" disabled={!revenue} onClick={() => app.request({
          key:'withdraw',kind:'withdraw',title:'Withdraw demo earnings',payload:{ amount: revenue, name:currency(revenue) },phases:[phase('Review earnings withdrawal',0,'withdraw')],
        })}>Withdraw earnings</Button></Row>
        <Meta rows={[[ 'Available',currency(revenue) ],['Previously withdrawn',currency(app.state.withdrawals[role] || 0)],['Confirmed phases',transactions.length]]}/>
        {!!earnings.length && <details className="preview-detail" open><summary>Sale proceeds and royalty sources</summary>
          {earnings.map(row => <div className="inline-item" key={row.sale + '/' + row.reason}>
            <span><strong>{row.reason} · {currency(row.amount)}</strong><small>{row.assetName} · {row.assetId}{row.right ? ' · ' + row.right : ''}</small></span>
            <Row><Link className="small-link" to={assetRoute(row.assetType,row.assetId)}>View asset</Link>{row.withdrawal
              ? <Link className="small-link" to={'/request/' + row.withdrawal}>Withdrawn</Link> : <Badge color="success">Available</Badge>}</Row>
          </div>)}
        </details>}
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
  const placementIssue = externalPlacementIssue(app.state,item)
  const wardrobe = own && app.state.souls.find(soul => soul.owner === app.state.role && soul.id === item.wardrobeSoulId)
  const compatible = own && item.price == null && !wardrobe && !placementIssue ? app.state.souls.filter(soul =>
    soul.owner === app.state.role && soul.equipment && soul.price == null && makerAccess(app.state,app.state.role,soul.makerId,soul.makerVersion)
      && equipmentSlots(soul.tracks || defaultParts(),soul.wardrobeDefinition).some(track => track.equipment && !itemCompatibility(app.state,item,soul,track.key))) : []
  return <main className="wrap">
    <Back to="/so/market/components">Component market</Back>
    <section className="panel asset-head">
      <Art src={item.cover} alt={item.name} />
      <div className="stack"><Row><Badge color="teal">{item.type}</Badge><Badge>{item.wardrobeSoulId ? 'In Soul wardrobe' : 'Standalone Component'}</Badge></Row>
      <h1>{item.name}</h1><Meta rows={[[ 'Item ID',item.id ],['Slot',item.slot],['Holder',roles[item.owner].name],['Source',item.makerId ? item.makerId + ' · V' + item.makerVersion : item.packId || 'Maker Base'],['Product',item.productId ? <Link to={'/ac/product/' + item.productId}>{item.productId}</Link> : 'Demo Component'],...(item.packId ? [['Origin Pack',<Link to={'/so/pack/' + item.packId}>{item.packId}</Link>]] : [])]} />
      <TradeActions asset={item} type="item" /><BookmarkButton type="item" id={id} /></div>
    </section>
    <section className="panel stack"><h2>Equipment compatibility</h2>
      {placementIssue && <Notice variant="warning">{placementIssue} Ownership and trading are separate from Wardrobe eligibility.</Notice>}
      {!own ? <Notice>Connect the wallet holding this Component to equip it. Buying delivers the standalone Item to the purchasing wallet.</Notice>
        : item.price != null ? <Notice>Delist this Component above before equipping it.</Notice>
        : wardrobe ? <Button variant="outline" to={'/so/wardrobe/' + wardrobe.id + '/' + item.id}>Open its Soul wardrobe <ArrowRight size={15}/></Button>
        : !placementIssue && (compatible.length ? compatible.map(s => <Button variant="outline" key={s.id} to={'/so/wardrobe/' + s.id + '/' + item.id}>{s.name} · Wardrobe <ArrowRight size={15}/></Button>)
          : <Notice>This wallet needs an unlisted Soul with the matching Maker release, Maker access and wardrobe Part before it can equip this Component.</Notice>)}
      </section>
  </main>
}
const soulTabs = [['info','Overview'],['wardrobe','Wardrobe'],['character','Soul Character'],['memory','Memory'],['skills','Skills'],['sprite','Sprite'],['access','Access']]
const scopes = [['character','Soul Character'],['memory','Memory'],['append-memory','Append Memory'],['skills','Skills'],['sprite','Sprite'],['audio','Audio']]
const soulMutation = (app, soul, kind, title, payload = {}, amount = .02, onError) => app.request({ onError, key: kind + '/' + soul.id, kind, title,
  payload: { id: soul.id, name: soul.name, epoch: soul.epoch, ...payload }, phases: [phase(title,amount,kind)] })
async function saveReference(ref, name, flash, allowed = () => true) {
  try {
    const file = await getFile(ref)
    if (!allowed()) throw new Error('This wallet no longer has download access.')
    download(name,file)
  } catch(e) { flash(e.message) }
}
export function SoulDetail({ id, section, packId }) {
  const app = useApp()
  const s = ownerAsset(app.state,'soul',id)
  const previewPanel = useRef(null)
  const tradePanel = useRef(null)
  const tradeEntry = section === 'sell' || section === 'listing'
  const owner = app.state.connected && app.state.role === s?.owner
  const bound = makerRelease(app.state,s?.makerId,s?.makerVersion)
  const showcase = showcaseSource(app.state,s)
  const returnPack = app.state.packs.find(pack => pack.id === packId && isPaidPack(pack) && soulPackCompatible(pack,s))
  const showcaseOpen = s?.showcaseOpen === true
  const canTry = showcase && showcaseOpen && s.price != null
    && (!Number(showcase.accessFee) || app.state.connected && makerAccess(app.state,app.state.role,s.makerId,s.makerVersion))
  const preview = canTry ? showcase : null
  useEffect(() => {
    if (section === 'wardrobe' && preview) previewPanel.current?.scrollIntoView({block:'start'})
  },[id,section,preview])
  useEffect(() => {
    const panel = tradePanel.current
    if (!tradeEntry || !panel) return
    panel.scrollIntoView({block:'center'})
    if (!panel.querySelector('dialog[open]')) panel.focus({preventScroll:true})
  },[id,section,tradeEntry,owner])
  if (!s) return <main className="wrap"><Notice>Soul unavailable. Check the original receipt or open My Souls.</Notice><Button to="/so/mine">My Souls</Button></main>
  const tab = soulTabs.some(([id]) => id === section) ? section : 'info'
  const wardrobePath = '/so/soul/' + s.id + '/wardrobe'
  const latestVersion = bound?.maker.versions.at(-1)?.number
  const showcaseBadge = <Badge color={showcaseOpen ? 'teal' : 'muted'}>{showcaseOpen ? 'Showcase open' : 'Showcase closed'}</Badge>
  return <main className="wrap">
    <Back to={returnPack ? '/so/market/souls/' + returnPack.id : owner ? '/so/mine' : '/so/market'}>{owner ? 'My Souls' : 'Market'}</Back>
    {returnPack && <Notice>This Soul supports {returnPack.name}. After purchase, continue from the receipt to choose this Soul for the Pack. <Link to={'/so/pack/' + returnPack.id}>Return to Pack</Link></Notice>}
    <section className="panel asset-head"><Art src={s.cover} alt={s.name + ' original artwork'} />
      <div className="stack"><Row><Badge color="teal">{s.origin}</Badge><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Wardrobe enabled' : 'Wardrobe not enabled'}</Badge>{tab !== 'wardrobe' && s.original && (owner || s.price != null) && showcaseBadge}{s.activeSprite && <Badge color="success">Active Sprite</Badge>}{s.collectionId && <Link className="small-link" to={'/so/collection/' + s.collectionId}>Collection member <ChevronRight size={13}/></Link>}</Row>
        <h1>{s.name}</h1><p>{s.description}</p><Meta rows={[[ 'Soul ID',<code data-testid="detail-soul">{s.id}</code> ],['OC ID',s.ocId],['Current owner',roles[s.owner].name]]} />
        <Row>{tab !== 'wardrobe' && s.original && owner && <Button to={'/so/wardrobe/' + s.id}><Layers size={16}/> {s.price == null ? 'Open Wardrobe' : 'View Wardrobe'}</Button>}
          {tab !== 'wardrobe' && !s.original && owner && s.price === null && <Button to={'/so/wardrobe-setup/' + s.id}><Layers size={16}/> Set up wardrobe</Button>}
          {tab !== 'wardrobe' && preview && !owner && <Button variant="outline" to={wardrobePath}><Layers size={16}/> Try on styles</Button>}
          <BookmarkButton id={s.id} type="soul" /></Row>
        {owner && s.price != null && <p className="muted">{s.original ? 'Equipment is read-only while listed. Delist to edit.' : 'Delist to set up Wardrobe.'}</p>}
        <div id="soul-trade" ref={tradePanel} tabIndex={tradeEntry ? -1 : undefined} role={tradeEntry ? 'region' : undefined}
          aria-label={tradeEntry ? 'Soul trading' : undefined}>
          {tradeEntry && !owner ? <div className="stack">
            <Notice>Connect the current holder to manage this Soul’s listing.</Notice>
            <Row><Button variant="outline" onClick={app.wallet}>Switch demo wallet</Button><Button variant="outline" to={assetRoute('soul',id)}>Open Soul details</Button></Row>
          </div> : <>
            {section === 'sell' && s.price != null && <Notice>This Soul is already listed.</Notice>}
            {section === 'listing' && s.price == null && <Notice>This Soul is currently unlisted.</Notice>}
            <TradeActions key={id + '/' + (tradeEntry ? section : 'detail')} asset={s} type="soul" prepareListing={section === 'sell'} />
          </>}
        </div>
      </div>
    </section>
    <Tabs values={soulTabs} active={tab} onChange={t => app.nav('/so/soul/' + s.id + '/' + t + (returnPack ? '/' + returnPack.id : ''))} />
    <section ref={previewPanel} className={'panel stack' + (preview && tab === 'wardrobe' ? ' wardrobe-preview-panel' : '')} key={s.id + '/' + app.state.role + '/' + s.epoch + '/' + tab}>
      {tab === 'info' && <>
        <h2>Origin and identity</h2>
        <Meta rows={[[ 'Source',s.origin ],['State object',s.stateId],['Ownership epoch',s.epoch],['Creator',roles[s.creator]?.name],['World',s.world || 'Neon Archive'],['Tags',s.tags || '—'],
          ...(s.makerId ? [['Source Maker',s.wardrobeSource === 'Uploaded layers' ? s.makerId + ' · V' + s.makerVersion : <Link to={'/ac/player/' + s.makerId + '/v' + s.makerVersion}>{s.makerId} · V{s.makerVersion}</Link>]] : []), ...(s.nftId ? [['Original NFT',s.nftId]] : []), ...(owner && s.sourceName ? [['Import source',s.sourceName]] : [])]} />
        {owner && s.sourceName && s.mapping && <details className="preview-detail"><summary>Imported field mapping</summary>
          <Meta rows={Object.entries(s.mapping).map(([source,target]) => [source,target || 'Skipped'])} />
        </details>}
        <Row><Button variant="outline" onClick={async () => {
          try { await navigator.clipboard.writeText(s.id); app.flash('Soul ID copied') } catch { app.flash(s.id) }
        }}><Copy size={14}/> Copy Soul ID</Button><Button variant="outline" to="/requests">Content recovery</Button></Row>
        <div className="panel compact stack"><Row><Layers size={17}/><h3>Wardrobe &amp; equipment</h3><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Wardrobe enabled' : 'Wardrobe not enabled'}</Badge></Row>
          {s.original ? <><p className="muted">Wardrobe stays enabled for this Soul. The original artwork, current equipment and saved looks are separate.</p><Link to={wardrobePath}>{owner ? 'Manage Showcase' : 'View Wardrobe status'}</Link></>
            : <><p className="muted">A finished cover is a single image. Add aligned PNG layers and configure at least one slot to equip this same Soul.</p>
              {owner ? s.price !== null ? <Notice>Delist this Soul above to enable wardrobe setup.</Notice> : <Button variant="outline" to={'/so/wardrobe-setup/' + s.id}>Set up equipment layers</Button>
                : s.price !== null ? <p className="muted">This Soul has no wardrobe. Its new holder can set one up after purchase.</p> : <Button variant="outline" onClick={app.wallet}>Connect current owner</Button>}</>}
        </div>
      </>}
      {tab === 'wardrobe' && <>
        <Row><Layers size={19}/><h2>Wardrobe &amp; equipment</h2><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Permanently enabled' : 'Wardrobe not enabled'}</Badge></Row>
        {preview && <ListedWardrobePreview data={preview} />}
        {s.original ? <>
          <Meta rows={[[ 'Bound Maker release',s.makerId + ' · V' + s.makerVersion ],['Equipment revision',s.revision],['Status',s.price === null ? 'Held by current owner' : 'Listed · equipment read-only']]} />
          <p>Wardrobe, the original artwork and the bound release stay with this Soul. The current owner can change or remove individual selections and keep private saved looks.</p>
          {latestVersion > s.makerVersion && <p>The Maker has published V{latestVersion}. This Soul continues using its V{s.makerVersion} Parts, compatible equipment and access rules.</p>}
        </> : <p>Add aligned PNGs for fixed layers and at least one equipment slot to enable Wardrobe for this same Soul. Confirmed enablement is permanent.</p>}
        {owner ? s.original ? <Button to={'/so/wardrobe/' + s.id}>{s.price == null ? 'Open Wardrobe' : 'View Wardrobe'}</Button>
          : s.price === null ? <Button to={'/so/wardrobe-setup/' + s.id}>Set up wardrobe</Button>
          : <Notice>Use Delist above to enable setup.</Notice>
          : <><Notice>{s.price === null ? 'The current owner can set up or use this Wardrobe.' : 'Buy this Soul to become its current holder and manage its Wardrobe.'}</Notice>
            <Button variant="outline" onClick={app.wallet}>Switch demo wallet</Button></>}
        {s.original && (owner || s.price != null) && <section className="panel compact stack" aria-label="Public Showcase">
          <Row><h3>Public Showcase</h3>{showcaseBadge}</Row>
          {owner ? <>
            <p className="muted">Open the Showcase to let visitors try published styles while this Soul is listed. You can close it at any time. A sale closes the Showcase for the new owner.</p>
            {!showcaseOpen && !showcase && <Notice>Publish a wardrobe source with public styles to open this Showcase.</Notice>}
            <Row><Button variant="outline" disabled={!showcaseOpen && !showcase} onClick={() => app.act(state => setShowcase(state,{
              id:s.id, epoch:s.epoch, actor:app.state.role, open:!showcaseOpen,
            }))}>{showcaseOpen ? 'Close Showcase' : 'Open Showcase'}</Button></Row>
          </> : !preview && <p className="muted">{showcaseOpen ? 'Public try-on for this listing requires access to its Maker release and published styles.' : 'The current owner has kept the Showcase closed. You can still buy the Soul and use its wardrobe.'}</p>}
        </section>}
        <Link to="/so/linked/roles">Wardrobe rules</Link>
      </>}
      {tab === 'character' && <><h2>Soul Character</h2>{canRead(app.state,s,'character') ? <><pre>{s.persona || 'No persona document.'}</pre>{s.persona && <Button variant="outline" onClick={() => download('soul.md',s.persona,'text/markdown')}><Download size={14}/> Download soul.md</Button>}</> : <Locked soul={s} scope="character" />}</>}
      {tab === 'memory' && <Memory soul={s} />}
      {tab === 'skills' && <Skills soul={s} owner={owner} />}
      {tab === 'sprite' && <Sprite soul={s} owner={owner} />}
      {tab === 'access' && <Access soul={s} owner={owner} />}
    </section>
  </main>
}
function ListedWardrobePreview({ data }) {
  const parts = data.parts.filter(part => part.visible !== false).map(part => ({
    ...part, items: part.items.map(item => ({ ...item, styles: item.styles.filter(publicStyle) })).filter(item => item.styles.length),
  }))
  const tracks = equipmentSlots(parts,data)
  const slots = tracks.filter(slot => slot.equipment && slot.items.length)
  const [slotKey,setSlotKey] = useState('')
  const [picks,setPicks] = useState({})
  const slot = slots.find(slot => slot.key === slotKey) || slots[0]
  if (!slot) return null
  const options = slot.items.flatMap(item => item.styles.map(style => ({
    key:JSON.stringify([item.id,style.id]), item:item.id, style:style.id,
    label:item.name + (item.styles.length > 1 ? ' · ' + style.name : ''),
  })))
  const selected = picks[slot.key]
  const look = {}
  const styles = {}
  for (const track of tracks) {
    const pick = picks[track.key]
    look[track.key] = pick?.item || (track.key === track.partKey || !track.equipment
      ? track.items.find(item => item.id === track.defaultItem)?.id || track.items[0]?.id || 'none' : 'none')
    if (pick) styles[track.key] = pick.style
  }
  return <div className="split align-start">
    <Composition look={look} parts={tracks} styles={styles} width={data.width} height={data.height} label="Public Showcase try-on" />
    <div className="stack">
      <h3>Try on published styles</h3>
      <p className="muted">This preview uses styles from the bound Maker release. Your choices stay here and do not change the Soul or its owner’s equipment.</p>
      <Field label="Preview slot" value={slot.key} options={slots.map(part => [part.key,part.name])} onChange={setSlotKey} />
      <Field label="Preview style" value={selected?.key || ''} options={[[ '', 'Maker default' ],...options.map(option => [option.key,option.label])]}
        onChange={key => {
          const next = options.find(option => option.key === key)
          if (next && selectionExcluded(data,{ ...look,[slot.key]:next.item })) return
          setPicks({ ...picks,[slot.key]:next })
        }} />
      <p aria-live="polite">{selected ? 'Try-on · ' + selected.label : 'Preview · Maker default'}</p>
    </div>
  </div>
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
  return <><h2>Memory</h2>{appendable && !readable && <Notice>This wallet can append a new memory. Reading existing memories requires separate access.</Notice>}{readable ? (soul.memories.length ? soul.memories.map((m,i) => <details key={m.id} className="preview-detail" open={i === 0}><summary>{i ? 'Memory ' + i : 'Founding memory'}</summary><pre>{m.text}</pre></details>) : <p className="muted">There are no memories yet.</p>) : <Locked soul={soul} scope="memory" />}
    {appendable && <><TextContent label="New memory" name="memory.md" value={text} onChange={setText}/><Button disabled={!text.trim()} onClick={() => soulMutation(app,soul,'memory','Append memory',{ text })}>Append memory</Button></>}</>
}
function Skills({ soul, owner }) {
  const app = useApp()
  const [file,setFile] = useState(null)
  return <><h2>Skills</h2>{canRead(app.state,soul,'skills') ? soul.skills ? <Button variant="outline" onClick={() => saveReference(soul.skills,'skills.zip',app.flash,() => {
      const latest = app.readState()
      const same = ownerAsset(latest,'soul',soul.id)
      return same?.skills === soul.skills && canRead(latest,same,'skills')
    })}><Download size={15}/> Download skills.zip</Button> : <p className="muted">No skill package has been added.</p> : <Locked soul={soul} scope="skills" />}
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
  const opened = rows.find(version => version.id === open?.id)
  useEffect(() => {
    if (open && !opened) setOpen(null)
  },[open,opened])
  function canDownload() {
    const latest = app.readState()
    const same = ownerAsset(latest,'soul',soul.id)
    const version = same?.sprites.find(row => row.id === opened?.id)
    return !!version && (version.visibility === 'public' || canRead(latest,same,'sprite'))
  }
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
    {opened && <Modal title={opened.name} label="SPRITE VERSION" onClose={() => setOpen(null)}>
      <Art className="sprite-preview" src={opened.ref} alt="Persona sprite sheet" />
      <Row><Button variant="outline" onClick={() => saveReference(opened.ref,opened.name,app.flash,canDownload)}>Download PNG</Button><Button variant="outline" onClick={() => { if (canDownload()) download('persona-sprite-config.json',opened.config) }}>Download config</Button></Row>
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
      {scopes.map(([k,label]) => <div className="inline-item" key={k}><strong>{label}</strong><Badge color={canRead(app.state,soul,k) ? 'success' : 'muted'}>{canRead(app.state,soul,k) ? 'Granted' : soul.accessPrices[k] ? 'Paid access available' : 'Restricted'}</Badge></div>)}</>}
  </>
}

const looks = [
  ['Archive Courier A',basicLook,ART.a],
  ['Arctic Vanguard B',lookB,ART.b],
  ['Expedition C',{...basicLook,body:'c',gear:'c'},ART.c],
]
function getWardrobeTracks(soul,app) {
  const equipped = Object.values(soul.equipment || {}).map(packIdFor)
  const options = app.state.packs.filter(p => sourceMatches(p,soul) && (soul.attachedPacks.includes(p.id) || equipped.includes(p.id)))
  return equipmentSlots(soul.tracks || defaultParts(),soul.wardrobeDefinition).map(track => {
    const base = track.items.filter(i => !packIdFor(i.id))
    const packItems = track.equipment ? options.flatMap(pack => packStyles(pack).filter(s => s.slot === track.partKey).map(style => ({
      id:packItemKey(pack,style),name:style.label,styles:[{ id:'default',name:'Pack Style',asset:style.asset }],pack:pack.id,
    }))) : []
    const owned = app.state.items.filter(i => i.productId && i.slot === track.partKey && (i.wardrobeSoulId === soul.id || !i.wardrobeSoulId && i.owner === app.state.role)).map(i => ({
      id:'owned-' + i.id,name:i.name,styles:i.styles,instance:true,
    }))
    return { ...track,items:[...base,...packItems,...owned] }
  })
}
function selectionName(track, value) {
  return value && value !== 'none' ? track.items.find(i => i.id === value)?.name || value : 'Empty'
}
function currentSelection(soul) {
  return { look:soul.equipment, itemRefs:soul.equippedItems, styles:soul.equippedStyles || soul.styleRefs || {}, tints:soul.equippedTints || {} }
}
export function Wardrobe({ id, initialPack }) {
  const app = useApp()
  const s = ownerAsset(app.state,'soul',id)
  if (!s) return <main className="wrap narrow"><Back to="/so/mine">My Souls</Back><Notice>Soul unavailable.</Notice></main>
  const detail = '/so/soul/' + id
  const owner = app.state.connected && app.state.role === s.owner
  if (!owner || !s.original) return <main className="wrap narrow">
    <Back to={detail}>Soul details</Back><PageTitle title="Wardrobe" subtitle={s.name}/>
    {!owner ? <><Notice>Connect the current owner to view or change equipped appearance.</Notice><Button onClick={app.wallet}>Switch demo wallet</Button></>
      : s.price != null ? <Notice>Delist this Soul before setting up equipment. <Link to={detail}>Return to listing controls</Link></Notice>
      : <><Notice>Add aligned source PNGs and choose equipment Slots for this Soul.</Notice><Button to={'/so/wardrobe-setup/' + id}>Set up wardrobe</Button></>}
  </main>
  return <WardrobeControls key={s.id + '/' + s.epoch + '/' + initialPack} soul={s} initialPack={initialPack}/>
}
function WardrobeControls({ soul, initialPack }) {
  const app = useApp()
  const [mode,setMode] = useState('current')
  const [trial,setTrial] = useState(null)
  const [review,setReview] = useState(false)
  const [applyError,setApplyError] = useState('')
  const [picking,setPicking] = useState(null)
  const [movement,setMovement] = useState(null)
  const [removal,setRemoval] = useState(null)
  const [pack,setPack] = useState(initialPack?.startsWith('PACK-') ? initialPack : '')
  const [packOpen,setPackOpen] = useState(!!initialPack?.startsWith('PACK-'))
  const [walletKind,setWalletKind] = useState('all')
  useEffect(() => {
    setTrial(null); setReview(false); setPicking(null); setMovement(null); setRemoval(null)
  },[soul.revision])
  const tracks = getWardrobeTracks(soul,app)
  const slots = tracks.filter(t => t.equipment)
  const keys = slots.map(t => t.key)
  const targetItem = app.state.items.find(i => i.id === initialPack)
  const [slot,setSlot] = useState(targetItem?.slot || 'body')
  const current = currentSelection(soul)
  const selection = trial || current
  const track = slots.find(t => t.key === slot) || slots[0]
  const eligible = app.state.packs.filter(p => {
    if (isPaidPack(p)) return soulPackCompatible(p,soul) && (p.status === 'Published' || !!soulPackPass(soul,p.id))
    return p.status === 'Published' && sourceMatches(p,soul)
  })
  const targetPack = eligible.find(p => p.id === pack)
  const allowed = p => p && packUsableOnSoul(app.state,app.state.role,p,soul)
  const held = app.state.items.filter(i => i.owner === app.state.role && (!i.wardrobeSoulId || i.wardrobeSoulId === soul.id) && i.slot === track?.partKey && (walletKind === 'all' || i.type === walletKind))
  const source = makerRelease(app.state,soul.makerId,soul.makerVersion)
  const hasMakerAccess = makerAccess(app.state,app.state.role,soul.makerId,soul.makerVersion)
  const makerAccessPending = activeRequest(app.state,'maker-access/' + soul.makerId + '/' + soul.makerVersion)
  const currentItem = track && app.state.items.find(i => i.id === current.itemRefs[track.key])
  const currentPlacementIssue = currentItem && externalPlacementIssue(app.state,currentItem)
  let trialIssue = ''
  if (trial) {
    try { verifyEquipmentTarget(app.state,soul,trial) } catch(e) { trialIssue = e.message }
  }
  const width = soul.wardrobeDefinition?.width || 800, height = soul.wardrobeDefinition?.height || 800
  const sourcePending = activeRequest(app.state,'activate-source/' + soul.makerId)
  const empty = slots.every(t => !current.look[t.key] || current.look[t.key] === 'none')
  const pending = activeRequest(app.state,'equip/' + soul.id)
  const completed = app.state.requests.find(r => r.actor === app.state.role && r.key === 'equip/' + soul.id && r.status === 'complete')
  const movementPending = activeRequest(app.state,'moveWardrobeItem/' + soul.id)
  const attachedItems = app.state.items.filter(item => item.wardrobeSoulId === soul.id)
  const attachmentPending = activeRequest(app.state,'attachPack/' + soul.id)
  const selectedStyle = picking && picking.style
  const visibleSelection = track?.items.find(i => i.id === selection.look[track.key])
  const makerColors = soul.wardrobeDefinition?.colors?.filter(c => c.id !== 'default') || []
  const hasPresets = slots.some(p => p.key === 'body' && p.items.some(i => i.id === 'b')) && slots.some(p => p.key === 'gear' && p.items.some(i => i.id === 'b'))
  function sameSlot(a,b,key) {
    if (a.look[key] !== b.look[key] || a.itemRefs[key] !== b.itemRefs[key] || a.tints[key] !== b.tints[key]) return false
    const defaultStyle = tracks.find(track => track.key === key)?.items.find(item => item.id === a.look[key])?.styles[0]?.id
    return (a.styles[key] || defaultStyle) === (b.styles[key] || defaultStyle)
  }
  const changes = trial ? tracks.filter(t => !sameSlot(trial,current,t.key)) : []
  const singleSlot = changes.length === 1 ? changes[0] : null
  const locked = soul.price !== null || !!pending
  const required = soul.wardrobeDefinition?.explicitEquipment && track?.required
  function target(base,key,value,ref,style,tint) {
    const next = {
      look:{ ...base.look,[key]:value }, itemRefs:{ ...base.itemRefs }, styles:{ ...base.styles }, tints:{ ...base.tints },
    }
    delete next.itemRefs[key]; delete next.styles[key]; delete next.tints[key]
    if (ref) next.itemRefs[key] = ref
    if (style) next.styles[key] = style
    if (tint) next.tints[key] = tint
    return next
  }
  function select(key,value,ref,style,tint) {
    setApplyError('')
    const item = tracks.find(part => part.key === key)?.items.find(item => item.id === value)
    const implicitDefault = style && item?.styles[0]?.id === style
    setTrial(target(selection,key,value,ref,implicitDefault && !ref ? null : style,tint)); setMode('current')
  }
  function compare(next) {
    const fixed = tracks.filter(t => !t.equipment).map(t => t.key)
    const prepared = { look:{...next.look},itemRefs:{...next.itemRefs},styles:{...next.styles},tints:{...next.tints} }
    for (const key of fixed) {
      for (const type of Object.keys(prepared)) {
        if (current[type][key] !== undefined) prepared[type][key] = current[type][key]
        else delete prepared[type][key]
      }
    }
    setTrial(prepared); setMode('current')
  }
  function slotChange(track,next) {
    const describe = selection => {
      const key = track.key
      const item = track.items.find(item => item.id === selection.look[key])
      const style = item?.styles.find(style => style.id === selection.styles[key])
      const origin = selection.itemRefs[key] || packIdFor(selection.look[key]) || (item && 'Maker style')
      return [selectionName(track,selection.look[key]),origin,style?.name,selection.tints[key]].filter(Boolean).join(' · ')
    }
    const removed = current.itemRefs[track.key]
    return describe(current) + ' → ' + describe(next) + (removed && removed !== next.itemRefs[track.key] ? ' · ' + removed + ' stays in wardrobe storage' : '')
  }
  function equipmentPayload(next) {
    return { ...next, id:soul.id, name:soul.name, epoch:soul.epoch, revision:soul.revision, wardrobePolicy:1,
      changes:tracks.filter(t => !sameSlot(next,current,t.key)).map(t => t.name + ' · ' + slotChange(t,next)) }
  }
  function apply() {
    if (!changes.length || trialIssue || locked) return
    setApplyError('')
    soulMutation(app,soul,'equip','Apply equipment',equipmentPayload(trial),.02,setApplyError)
  }
  function revokedRemoval(next) {
    return Object.entries(current.itemRefs).some(([key,id]) => next.itemRefs[key] !== id
      && externalPlacementIssue(app.state,app.state.items.find(item => item.id === id) || {}))
  }
  function equipNow(next,verb,confirmed = false) {
    if (!confirmed && revokedRemoval(next)) {
      setRemoval({ next,verb })
      return
    }
    const payload = equipmentPayload(next)
    if (locked || !payload.changes.length) return
    try {
      app.update(s => {
        const key = 'equip/' + soul.id
        if (activeRequest(s,key)) throw new Error('Resume the existing equipment request first.')
        const r = makeRequest(s,{ key,kind:'equip',title:'Apply equipment',payload,
          phases:[phase(verb,.02,'equip')],returnTo:app.route })
        const done = advance(s,r.id,'confirm')
        if (done.status !== 'complete') throw new Error(done.error || 'Equipment could not be changed.')
      })
      setTrial(null); setPicking(null); setApplyError(''); setMode('current')
      app.flash('Equipment updated.')
    } catch (error) {
      setApplyError(error.message)
    }
  }
  function moveItem({ item, direction }) {
    if (locked || movementPending) return
    const title = direction === 'store' ? 'Store Item in Soul wardrobe' : 'Return Item to wallet'
    app.request({ key:'moveWardrobeItem/' + soul.id,kind:'moveWardrobeItem',title,returnTo:app.route,
      payload:{ id:soul.id,name:soul.name,epoch:soul.epoch,revision:soul.revision,itemId:item.id,itemRevision:item.marketRev,direction },
      phases:[phase(title,0,'moveWardrobeItem')] })
    setMovement(null)
  }
  function walletTarget(base,choice) {
    const { item,key,style,tint } = choice
    return target(base,key,item.productId ? 'owned-' + item.id : item.style,item.id,style,tint === 'original' ? null : tint)
  }
  const slotsView = slots.map(t => {
    const selected = t.items.find(item => item.id === current.look[t.key])
    const owned = app.state.items.find(item => item.id === current.itemRefs[t.key])
    const art = selected?.styles.find(style => style.id === current.styles[t.key])?.asset || owned?.cover || selected?.styles[0]?.asset
    return {key:t.key,name:t.name,itemName:owned?.name || selected?.name,art}
  })
  const snapshot = { soulId:soul.id, stateId:soul.stateId, owner:roles[soul.owner].address, ownershipEpoch:soul.epoch, listed:soul.price != null, equipment:soul.equipment, release:{writesEnabled:true} }
  const readback = () => { setTrial(null); app.act(() => {},'Current equipment read from the demo ledger.') }
  const composition = (s,label) => <Composition look={s.look} parts={tracks} label={label} width={width} height={height} styles={s.styles} tint={soul.tint} tints={s.tints} />
  return <main className="wrap wardrobe-page">
    <Back to={'/so/soul/' + soul.id + '/wardrobe'}>Soul details</Back>
    <PageTitle label={soul.wardrobeSource ? 'UPLOADED LAYERS' : 'ANIMACRAFT SOUL'} title="Wardrobe" subtitle={soul.name + ' · ' + soul.id} action={<Row><Button variant="outline" onClick={readback}><RefreshCcw size={15}/> Refresh</Button><Button variant="outline" to="/so/market/components">Component Market</Button></Row>} />
    {soul.price != null && <Notice>Equipment is read-only while this Soul is listed. <Link to={'/so/soul/' + soul.id}>Return to listing controls to delist</Link>.</Notice>}
    <section id="wardrobe-preview" className="panel stack wardrobe-current">
      <Row><div><h2>Current equipped appearance</h2><p className="muted">Original export, current equipment and preview belong to this same OC.</p></div><span className="spacer"/><Badge color="teal">Equipment revision {soul.revision}</Badge></Row>
      <Row><Button variant={mode === 'current' ? 'primary' : 'outline'} onClick={() => setMode('current')}>View current appearance</Button>
        <Button variant={mode === 'original' ? 'primary' : 'outline'} onClick={() => setMode('original')}>View original export</Button>
        {completed && <Button size="sm" variant="outline" to={'/request/' + completed.id}>Query last equipment receipt</Button>}
        {pending && soul.price == null && <Button size="sm" to={'/request/' + pending.id}>Resume equipment request</Button>}</Row>
        <EquipmentBoard slots={slotsView} activeSlot={track?.key} onSlot={setSlot} avatar={<>
        {mode === 'original' ? <figure className="wardrobe-figure"><Art src={soul.cover} alt="Original exported artwork"/><figcaption>Original exported artwork</figcaption></figure>
        : <div className={'wardrobe-figures ' + (trial ? 'compare' : '')}>
          <figure className="wardrobe-figure">{composition(current,'Current equipped appearance')}<figcaption><Badge color="success">Current</Badge> Confirmed equipment · revision {soul.revision}</figcaption></figure>
          {trial && <figure className="wardrobe-figure">{composition(trial,'Try-on appearance')}<figcaption><Badge color="gold">Try-on</Badge> Unsaved preview</figcaption></figure>}</div>}
      </>} actions={<>
        {trial && <div className="stack equipment-commit">
          {trialIssue ? <small>{trialIssue}</small> : !changes.length && <small>This selection already matches the equipped slot.</small>}
          <Row>
            <Button disabled={!changes.length || locked || !!trialIssue} onClick={() => equipNow(trial,'Equip or replace')}>
              {!changes.length ? 'Matches current' : changes.length > 1 ? 'Apply loadout' : current.look[singleSlot?.key] && current.look[singleSlot.key] !== 'none' ? 'Replace selected' : 'Equip selected'}
            </Button>
            <Button variant="outline" onClick={() => {setTrial(null);setApplyError('')}}>Cancel try-on</Button>
          </Row>
          <Button variant="ghost" disabled={locked || !changes.length} onClick={() => {setApplyError('');setReview(true)}}>Review &amp; apply look</Button>
        </div>}
        {applyError && <Notice variant="warning">{applyError}</Notice>}
      </>}>
        <h3>Inventory · {track?.name || 'Equipment'}</h3>
                {track && <>
          <div className="inline-item"><span><strong>Current · {selectionName(track,current.look[track.key])}</strong><small>{current.itemRefs[track.key] || (current.look[track.key] && current.look[track.key] !== 'none' ? packIdFor(current.look[track.key]) ? 'Pack Style' : 'Maker style' : 'No equipment in this slot')}</small></span>
            <Button size="sm" variant="outline" disabled={locked || !current.look[track.key] || current.look[track.key] === 'none' || required && current.look[track.key] === track.defaultItem && !current.itemRefs[track.key]} onClick={() => equipNow(target(current,track.key,required ? track.defaultItem : 'none'),required ? 'Restore default' : 'Unequip ' + track.name)}>{soul.wardrobeDefinition?.explicitEquipment && track.required ? 'Restore included default' : 'Unequip ' + track.name}</Button></div>
          {currentPlacementIssue && <Notice variant="warning">{currentPlacementIssue} This equipped style stays until you remove or replace it.</Notice>}
          <h3>Maker and attached Pack Styles</h3>
          <div className="item-grid">{track.items.filter(i => !i.instance && (!i.pack || allowed(eligible.find(p => p.id === i.pack)))).flatMap(item => item.styles.filter(publicStyle).map(style => <button className={'item-choice ' + (!selection.itemRefs[track.key] && item.id === selection.look[track.key] && (!selection.styles[track.key] || selection.styles[track.key] === style.id) ? 'active' : '')} key={item.id + '/' + style.id} aria-label={item.name + (item.styles.length > 1 ? ' · ' + style.name : '')} onClick={() => select(track.key,item.id,null,style.id)}>
            <Art src={style.asset} alt="" /><span>{item.name}{item.styles.length > 1 ? ' · ' + style.name : ''}</span><small>{!current.itemRefs[track.key] && item.id === current.look[track.key] && (!current.styles[track.key] || style.id === current.styles[track.key]) ? 'Equipped' : item.pack ? 'Pack' : 'Maker'}</small></button>))}</div>
          {visibleSelection && !visibleSelection.instance && makerColors.length > 0 && <Field label="Selected Style color" value={selection.tints[track.key] || ''} options={[[ '','Original' ],...makerColors.map(c => [c.value,c.name])]}
            onChange={tint => select(track.key,visibleSelection.id,null,selection.styles[track.key],tint)}/>}
          <h3>Wallet and wardrobe components</h3><Field label="Component source" value={walletKind} options={[[ 'all','All held Components' ],'Base Item','External Item']} onChange={setWalletKind}/>
          {held.map(i => {
            const used = app.state.souls.find(s => Object.values(s.equippedItems).includes(i.id))
            const elsewhere = !!used && (used.id !== soul.id || current.itemRefs[track.key] !== i.id)
            const eligibility = itemCompatibility(app.state,i,soul,track.key)
            const label = i.price !== null ? 'Listed' : elsewhere ? (used.id === soul.id ? 'Equipped in another slot' : 'Equipped on another Soul') : used ? 'Equipped here' : i.wardrobeSoulId ? 'Stored in wardrobe' : 'In wallet'
            return <div className="inline-item equipment-wallet-item" key={i.id}><span className="equipment-thumb"><Art src={i.cover} alt=""/></span><span><strong>{i.name}</strong><small>{i.type} · {i.id} · {label}</small>{eligibility && <small>{eligibility}</small>}</span>
              <Row><Button size="sm" variant="outline" disabled={!!eligibility || i.price !== null || elsewhere || locked || !hasMakerAccess} onClick={() => setPicking({ item:i,key:track.key,style:i.styles?.[0]?.id || 'default',tint:'original' })}>Select Style</Button><Button size="sm" variant="ghost" to={'/so/item/' + i.id}>Item details</Button>
                {!i.wardrobeSoulId && <Button size="sm" variant="outline" disabled={!!eligibility || i.price != null || locked || !!movementPending} onClick={() => setMovement({item:i,direction:'store'})}>Store in wardrobe</Button>}</Row></div>
          })}
          {!held.length && <p className="muted">This wallet holds no standalone Components for this slot.</p>}
          {tracks.some(t => !t.equipment) && <p className="muted">Fixed layers: {tracks.filter(t => !t.equipment).map(t => t.name).join(', ')}.</p>}

        </>}

        {!locked && <small className="muted">0.02 demo USDC per saved equipment change.</small>}
      </EquipmentBoard>
      {empty && <Notice>Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.</Notice>}
      <details className="preview-detail"><summary>Soul and source details</summary>
        <Meta rows={[[ 'OC identity',soul.ocId ],['Source Maker',source?.maker.status === 'Published' ? <Link to={'/ac/player/' + soul.makerId + '/v' + soul.makerVersion}>{soul.makerId} · V{soul.makerVersion}</Link> : soul.makerId + ' · V' + soul.makerVersion + ' · Private source'],['Soul / State',soul.id + ' / ' + soul.stateId]]}/>
      </details>
    </section>
    <section className="panel stack" aria-label="Soul wardrobe inventory">
      <h2>Soul wardrobe inventory</h2>
      <p className="muted">These Items follow this Soul when sold. Taking an Item off a slot puts it in wardrobe storage. Return an Item to your wallet to keep it before listing.</p>
      {movementPending && <Button variant="outline" to={'/request/' + movementPending.id}>Resume wardrobe inventory request</Button>}
      {attachedItems.length ? attachedItems.map(item => {
        const worn = Object.keys(current.itemRefs).find(key => current.itemRefs[key] === item.id)
        return <div className="inline-item" key={item.id}>
          <span><strong>{item.name}</strong><small>{item.id} · {worn ? 'Worn in ' + worn : 'Stored'}{item.soulBound ? ' · Permanently bound' : ''}</small></span>
          <Button size="sm" variant="outline" disabled={locked || !!movementPending || item.soulBound} onClick={() => setMovement({item,direction:'return'})}>Return to wallet</Button>
        </div>
      }) : <Notice>No standalone Items in this wardrobe.</Notice>}
    </section>
    {!hasMakerAccess && source && <section className="panel stack">
      <h2>Maker access · V{soul.makerVersion}</h2>
      <p>This wallet can remove existing equipment and restore required defaults. Adding Styles or attaching Packs needs access to the Soul’s bound Maker release.</p>
      {makerAccessPending ? <Button to={'/request/' + makerAccessPending.id}>Resume Maker access</Button>
        : <Button variant="outline" onClick={() => requestMakerAccess(app,soul.makerId,soul.makerVersion,source.data.accessFee)}>Get Maker access</Button>}
    </section>}
    {source?.maker.status === 'Private source' && <section className="panel stack">
      <Row><Badge>Private source</Badge><h3>Publish a reusable Maker version</h3></Row><p className="muted">Keep this wardrobe private or publish the exact bound release so other players can use the Maker. New drafts do not change this Soul's version.</p>
      {source.maker.owner === app.state.role && <Row>{sourcePending ? <Button to={'/request/' + sourcePending.id}>Resume source publication</Button> : <Button variant="outline" onClick={() => app.request({
        key:'activate-source/' + soul.makerId,kind:'activateWardrobeMaker',title:'Publish exact wardrobe source',payload:{makerId:soul.makerId,version:soul.makerVersion,soulId:soul.id,name:soul.name},
        phases:[phase('Review uploaded artwork release',.04),phase('Activate bound Maker version',.06,'activateWardrobeMaker')],
      })}>Publish wardrobe source</Button>}<Button variant="outline" to={'/ac/maker/' + soul.makerId + '/composable'}>Open in Creator Studio</Button></Row>}
    </section>}
    {source?.maker.status === 'Published' && source.maker.owner === app.state.role && <Row>
      <Button variant="outline" to={'/ac/items/' + soul.makerId + '/v' + soul.makerVersion}>Publish equipment in Item Studio</Button>
      <Button variant="outline" to={'/ac/packs/' + soul.makerId + '/v' + soul.makerVersion}>Author a Pack for this release</Button>
    </Row>}
    {hasPresets && <section className="panel stack"><Row><h2>Try a full look</h2><Badge>v3 visual reference extension</Badge></Row>
      <div className="look-grid">{looks.filter(([,look]) => tracks.filter(t => ['body','gear'].includes(t.key)).every(t => t.items.some(i => i.id === look[t.key]))).map(([name,look,src]) =>
        <button className="look-card" key={name} onClick={() => {
          const next = slots.filter(t => look[t.key] && look[t.key] !== current.look[t.key] && t.items.some(i => i.id === look[t.key]))
            .reduce((base,t) => target(base,t.key,look[t.key]),current)
          compare(next)
        }}>
          <Art src={src} alt="" /><span><strong>{name}</strong><small>Try on</small></span></button>)}</div>
    </section>}
    <div className="wardrobe-lower">
      <section className="panel stack">
        <h2>Pack content</h2>
        <p className="muted">Paid Pack is purchased for this Soul and follows it. Free and included Pack access keeps its wallet rules.</p>
        <Row><Button variant="outline" onClick={() => setPackOpen(!packOpen)}>{packOpen ? 'Close Pack access' : 'Browse Pack access'}</Button><Button variant="ghost" to="/so/market/packs">Find paid and free Packs</Button></Row>
        {packOpen && <>
          <Field label="Choose Expansion Pack" value={pack} options={[[ '', 'Select a Pack' ],...eligible.map(p => [p.id,p.name])]} onChange={setPack} />
          {targetPack && <div className="panel compact stack"><Row><strong>{targetPack.name}</strong><Badge color={allowed(targetPack) ? 'success' : 'muted'}>{soulPackPass(soul,pack) ? 'Pack owned · ' + soulPackPass(soul,pack).id : soul.attachedPacks.includes(pack) && allowed(targetPack) ? 'Attached' : allowed(targetPack) ? 'Access held' : 'Access required'}</Badge></Row>
            <p>{targetPack.description}</p>
            {attachmentPending && soul.price == null ? <Button variant="outline" to={'/request/' + attachmentPending.id}>Resume Pack attachment</Button> : !allowed(targetPack) ? <Button variant="outline" to={'/so/pack/' + pack + (isPaidPack(targetPack) ? '/' + soul.id : '')}>Open Pack offer</Button>
              : !soul.attachedPacks.includes(pack) ? <Button variant="outline" disabled={soul.price !== null || !hasMakerAccess} onClick={() => app.request({ key:'attachPack/' + soul.id,kind:'attachPack',title:'Attach Pack definition',returnTo:'/so/wardrobe/' + soul.id + '/' + pack,
                payload:{id:soul.id,name:soul.name,epoch:soul.epoch,revision:soul.revision,packId:pack},phases:[phase('Attach Pack definitions to this Soul',.02,'attachPack')] })}>Attach Pack definition</Button>
              : <div className="stack">{packStyles(targetPack).map(style => <div className="inline-item" key={style.id}><span><strong>{style.label}</strong><small>{style.slot}</small></span>
                <Button size="sm" variant="outline" onClick={() => setSlot(style.slot)}>Choose slot for this Style</Button></div>)}</div>}
          </div>}
          {!eligible.length && <Notice>No Packs target this exact Maker version.</Notice>}
        </>}
        <div className="divider"/>
        <LoadoutContext.Provider value={{ soul,trackKeys:keys }}><NativeLoadouts snapshot={snapshot} blocked={!!pending} canApply={soul.price == null} onApply={async content => {
          compare(content); setApplyError(''); setReview(true)
        }} /></LoadoutContext.Provider>
      </section>
    </div>
    {review && trial && <Modal title="Review equipment changes" label="WARDROBE" onClose={() => setReview(false)} wide>
      <Meta rows={[[ 'Soul ID',soul.id ],['OC ID',soul.ocId],['Current revision',soul.revision]]} />
      <div className="split"><div className="stack">{composition(trial,'Review appearance')}</div><div className="stack">
        {tracks.map(t => <div className="inline-item" key={t.key}><span><strong>{t.name}</strong><small>{slotChange(t,trial)}</small></span>{(trial.look[t.key] !== current.look[t.key] || trial.itemRefs[t.key] !== current.itemRefs[t.key] || trial.styles[t.key] !== current.styles[t.key] || trial.tints[t.key] !== current.tints[t.key]) && <Badge color="gold">Changed</Badge>}</div>)}
      </div></div>
      {!changes.length && <Notice>The preview matches the current equipment. There is no change to submit.</Notice>}
      {revokedRemoval(trial) && <Notice variant="warning">Removed equipment with revoked admission cannot be equipped again.</Notice>}
      {(trialIssue || applyError) && <Notice variant="warning">{trialIssue || applyError}</Notice>}
      <FormActions onBack={() => setReview(false)}><Button disabled={!changes.length || !!trialIssue || locked} onClick={apply}>Review equipment request</Button></FormActions>
    </Modal>}
    {movement && <Modal title={movement.direction === 'store' ? 'Store Item in Soul wardrobe' : 'Return Item to wallet'} onClose={() => setMovement(null)}>
      <Meta rows={[[ 'Soul ID',soul.id ],['Item ID',movement.item.id],['Item',movement.item.name]]} />
      <Notice>{movement.direction === 'store' ? 'This Item enters wardrobe storage and follows this Soul if sold.' : 'This Item returns to your wallet. If worn, it is removed from the slot.'}</Notice>
      {movement.direction === 'return' && externalPlacementIssue(app.state,movement.item) && <Notice variant="warning">This Item cannot be equipped again while its admission is revoked or its Product is unavailable.</Notice>}
      <FormActions onBack={() => setMovement(null)} back="Cancel"><Button onClick={() => moveItem(movement)}>Review inventory move</Button></FormActions>
    </Modal>}
    {removal && <Modal title="Confirm equipment removal" onClose={() => setRemoval(null)}>
      <Notice variant="warning">Removing this Item keeps it in the wardrobe, but it cannot be equipped again while admission is revoked or the Product is unavailable.</Notice>
      <FormActions onBack={() => setRemoval(null)} back="Cancel"><Button onClick={() => {
        equipNow(removal.next,removal.verb,true)
        setRemoval(null)
      }}>Confirm removal</Button></FormActions>
    </Modal>}
    {picking && <Modal title="Select component Style and color" onClose={() => setPicking(null)}>
      <Meta rows={[[ 'Component',picking.item.name ],['Item ID',picking.item.id],['Slot',picking.item.slot]]} />
      <Field label="Style" options={[[ '', 'Choose a Style' ],...(picking.item.styles || [{id:'default',name:picking.item.name}]).map(s => [s.id,s.name])]} value={picking.style} onChange={v => setPicking(p => ({ ...p,style:v }))} />
      <Field label="Color" options={[[ '', 'Choose a color' ],['original','Original'],...(picking.item.swatches || [{name:'Archive Violet',value:'#8d74ff'},{name:'Archive Teal',value:'#2db7a3'}]).map(c => [c.value,c.name])]} value={picking.tint} onChange={v => setPicking(p => ({ ...p,tint:v }))} disabled={!selectedStyle} />
      <small className="muted">Saving an equipment change costs 0.02 demo USDC.</small>
      {!picking.item.wardrobeSoulId && <Notice>Equipping transfers this Item into the Soul wardrobe. It follows this Soul when sold.</Notice>}
      {applyError && <Notice variant="warning">{applyError}</Notice>}
      <FormActions onBack={() => setPicking(null)} back="Cancel">
        <Button variant="outline" disabled={!picking.style || !picking.tint} onClick={() => { setTrial(walletTarget(selection,picking)); setMode('current'); setPicking(null) }}>Try component</Button>
        <Button disabled={locked || !picking.style || !picking.tint} onClick={() => equipNow(walletTarget(current,picking),current.itemRefs[picking.key] ? 'Replace component' : 'Equip component')}>
          {!picking.item.wardrobeSoulId ? 'Transfer & equip' : current.itemRefs[picking.key] ? 'Replace component' : 'Equip component'}
        </Button>
      </FormActions>
    </Modal>}
  </main>
}
