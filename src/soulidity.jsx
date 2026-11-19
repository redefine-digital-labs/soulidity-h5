import { AddPrivateSlot } from './add-private-slot'
import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bookmark, Box, ChevronRight, Copy, Download, Layers, Plus, RefreshCcw, Search, SlidersHorizontal, Wallet } from 'lucide-react'
import { ART, activeRequest, basicLook, canRead, currency, defaultParts, lookB, names, ownerAsset, phase, roles, setShowcase, showcaseSource, splitPrice, verifyEquipmentTarget } from './model'
import { download, getFile, storeFile } from './files'
import { Art, Back, Badge, Button, CheckField, Composition, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, SoulPortrait, TextContent, Tile, useApp } from './ui'
import { FilterTabs } from './vendor/filter-tabs'
import { TabStrip } from './vendor/tab-strip'
import { NativeLoadouts } from './vendor/native-loadouts'
import { validatePersonaSpriteDraft } from './vendor/persona-sprite'
import { assetRoute, BookmarkButton, TradeActions, typeLabel } from './trade'
import { LoadoutContext } from './loadout-adapter'
import { EquipmentBoard } from './equipment-board'
import { workshopPath } from './item-start'
import { adoptSlot, publicSlotSpecs, referenceStyle, shareSlot, slotPath } from './slot-spec'
import { RecoveryBackup } from './main'
import { requestMakerAccess, WardrobePolicyNotice, wayfinderLayers } from './equipment-ui'
import { soulAppearance } from './soul-sale-snapshot'
import { releaseStatus } from './maker-lifecycle'
import { packGiftReceipt } from './pack-contents'
import { wardrobeSetupPolicy, isSlot, starterSelection, equipmentSlots, externalPlacementIssue, heldPackPass, isPaidPack, itemCompatibility, makerAccess, makerRelease, packIdFor, packItemKey, packOwned, packPlayerPath, slotItemPartMatches, packStyles, packUsableOnSoul, publicStyle, selectionExcluded, soulPackCompatible, soulPackPass, sourceMatches } from './equipment'

function Tabs({ values, active, onChange }) {
  return <TabStrip className="product-tabs" tabs={values.map(([id,label]) => ({ id,label }))} activeId={active} onChange={onChange} />
}
function AssetTile({ asset, type, badge, children, to = assetRoute(type,asset.id) }) {
  return <Tile to={to} src={asset.cover} artwork={type==='soul' && <SoulPortrait soul={asset}/>} title={asset.name} subtitle={asset.description || asset.id} badge={badge || typeLabel[type]}>
    <span className="asset-caption">{asset.price != null ? <strong>{currency(asset.price)}</strong> : <code>{asset.id}</code>}</span>{children || <Link className="small-link" to={to}>View <ChevronRight size={14}/></Link>}
  </Tile>
}
const marketTabs = [['souls','Souls'],['collections','Collections'],['components','Components'],['packs','Packs']]
const marketTypes = { souls: 'soul', collections: 'collection', components: 'item', packs:'pack' }
export function Market({ section, packId }) {
  const app = useApp()
  const tab = marketTypes[section] ? section : 'souls'
  const type = marketTypes[tab]
  const returnPack = tab === 'souls' && app.state.packs.find(pack => pack.id === packId)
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
    {tab === 'components' && <Row><Notice>Buy a listed Item to receive it in your wallet. Try it on a compatible Soul here, then wear it from that Soul’s wardrobe.</Notice>
      <Button variant="outline" to="/ac/slots">Equipment slots</Button></Row>}
    {tab === 'packs' && <Notice>Buy or claim a wardrobe Pack for a compatible Soul you hold. Its access follows that Soul. A portable gift can be taken back to the wallet before sale.</Notice>}
    {returnPack && <Notice>These Souls support {returnPack.name}. Buy a Soul, then continue from its receipt to purchase the Pack separately. <Link to={'/so/pack/' + returnPack.id}>Return to Pack</Link></Notice>}
    <div className="tiles">{matching.map(a => type === 'pack' ? <Tile key={a.id} to={'/so/pack/' + a.id} title={a.name} subtitle={a.description} badge={a.price ? currency(a.price) : a.accessKind === 'INCLUDED_WITH_MAKER' ? 'Included' : 'Free claim'} /> : <AssetTile key={a.id} asset={a} type={type} badge={a.type} to={returnPack ? '/so/soul/' + a.id + '/info/' + returnPack.id : undefined} />)}</div>
    {!matching.length && <section className="panel empty"><Search size={25}/><h3>{returnPack ? 'No compatible Souls are listed' : 'No matching listings'}</h3>
      <p>{returnPack ? 'Create a Soul with this Pack’s Maker release, then return to buy the Pack.' : 'Change the search or filters to see other assets.'}</p>
      {returnPack && <Button to={'/ac/player/' + returnPack.makerId + '/v' + (returnPack.makerVersion ?? 1) + '/' + returnPack.id}>Create a compatible Soul</Button>}
    </section>}
  </main>
}
const holdingTabs = [['souls','Owned'],['collections','Collections'],['components','Components'],['packs','Pack access'],['activity','Activity'],['bookmarks','Bookmarks']]
function PortfolioRow({ asset, artwork, summary, status, actions, note }) {
  return <article className="panel portfolio-row">
    <div className="portfolio-identity">
      <div className="portfolio-thumb" aria-hidden="true">{artwork || <Art src={asset.cover}/>}</div>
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
  const policy = wardrobeSetupPolicy(useApp().state,soul)
  const listed = soul.price != null
  const detail = assetRoute('soul',soul.id)
  return <PortfolioRow asset={soul} artwork={<SoulPortrait soul={soul}/>} summary={soul.origin}
    status={soul.original ? <Badge color="success">Wardrobe enabled</Badge> : !listed && <Badge>Held</Badge>}
    actions={<>
      <Button size="sm" variant="outline" to={detail}>Manage</Button>
      <Button size="sm" variant="outline" to={detail + (listed ? '/listing' : '/sell')}>{listed ? 'Manage listing' : 'Sell'}</Button>
    </>}
    note={listed && (soul.original ? 'Equipment is read-only while listed. Delist in Manage listing to edit.' : ['fixed','unknown'].includes(policy.mode) ? policy.message : 'Delist in Manage listing to set up Wardrobe.')}/>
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
      action={<Row><Button variant="outline" to="/ac/slots">Equipment slots</Button><Button variant="outline" onClick={app.wallet}><Wallet size={15}/> {connected ? roles[role].name : 'Connect demo wallet'}</Button><Button to="/so/create/create"><Plus size={15}/> Create Soul</Button></Row>} />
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
        {!!soulPacks.length && <div className="tiles">{soulPacks.map(({soul,pass,pack}) => <Tile key={pass.id} title={pack?.name || pass.packId} badge="Soul-bound Pack" subtitle={soul.name + ' · ' + soul.id + ' · ' + pass.id} to={isPaidPack(pack) ? packPlayerPath(pack,soul.id) : '/so/wardrobe/' + soul.id + '/' + pass.packId} />)}</div>}
        {!!packs.length && <div className="tiles">{packs.map(p => <Tile key={p.id} title={p.name} badge="Player production access" subtitle={heldPackPass(app.state,role,p.id)?.id || (p.creator === role ? 'Author access' : 'Included with Maker access')} to={'/so/pack/' + p.id} />)}</div>}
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
  const [preview,setPreview] = useState(null)
  const item = ownerAsset(app.state,'item',id)
  if (!item) return <main className="wrap"><Notice>Component unavailable.</Notice><Button to="/so/market/components">Components</Button></main>
  const own = item.owner === app.state.role && app.state.connected
  const placementIssue = externalPlacementIssue(app.state,item)
  const wardrobe = own && app.state.souls.find(soul => soul.owner === app.state.role && soul.id === item.wardrobeSoulId)
  const heldSouls = app.state.connected ? app.state.souls.filter(soul => soul.owner === app.state.role) : []
  function fitIssue(soul) {
    if (!soul.equipment) return 'Wardrobe has not been enabled.'
    if (soul.price != null) return 'Delist this Soul before equipping it.'
    if (placementIssue) return placementIssue
    if (!makerAccess(app.state,app.state.role,soul.makerId,soul.makerVersion)) return 'Get access to this Soul’s Maker release.'
    const tracks = equipmentSlots(soul.tracks || defaultParts(),soul.wardrobeDefinition)
    return tracks.some(track => track.equipment && !itemCompatibility(app.state,item,soul,track.key)) ? '' : 'No compatible slot for this Item’s specification.'
  }
  const checked = heldSouls.map(soul=>({soul,issue:fitIssue(soul)}))
  const compatible = checked.filter(row=>!row.issue).map(row=>row.soul)
  const incompatible = checked.filter(row=>row.issue)
  const host = item.wardrobeSoulId && app.state.souls.find(s=>s.id===item.wardrobeSoulId)
  const wornAt = host && Object.entries(host.equippedItems || {}).find(([,itemId])=>itemId===id)?.[0]
  const custody = host ? host.name+' · '+(wornAt ? 'Worn in '+wornAt : 'Wardrobe storage') : roles[item.owner].name+' · Wallet'
  const target = preview?.item === id && preview.wallet === app.state.role && compatible.find(soul => soul.id === preview.soul)
  const tracks = target && getWardrobeTracks(target,app)
  const positions = tracks && tracks.filter(track => track.equipment && !itemCompatibility(app.state,item,target,track.key))
  const position = positions && (positions.find(track => track.key === preview.position) || positions[0])
  const originalStyles = position && position.items.find(option => option.id === item.style)?.styles
  const styles = item.styles?.length ? item.styles : originalStyles?.length ? originalStyles : [{ id:'default',name:'Original',asset:item.cover }]
  const style = styles.find(s => s.id === preview?.style) || styles[0]
  function showPreview(soul) {
    setPreview({item:id,wallet:app.state.role,soul:soul.id})
  }
  const previewKey = item.productId ? 'owned-' + id : item.style
  const previewParts = position && tracks.map(track => track.key === position.key
    ? {...track,items:[...track.items.filter(option => option.id !== previewKey),{id:previewKey,name:item.name,styles}]} : track)
  return <main className="wrap">
    <Back to="/so/market/components">Component market</Back>
    <section className="panel asset-head">
      {position ? <Composition label={'Try-on preview of ' + item.name + ' on ' + target.name}
        parts={previewParts} look={{...target.equipment,[position.key]:previewKey}} styles={{...(target.equippedStyles || target.styleRefs),[position.key]:style.id}}
        width={target.wardrobeDefinition?.width || 800} height={target.wardrobeDefinition?.height || 800} tint={target.tint}
        tints={{...target.equippedTints,[position.key]:null}} /> : <Art src={item.cover} alt={item.name} />}
      <div className="stack"><Row><Badge color="teal">{item.type}</Badge><Badge>{item.wardrobeSoulId ? 'In Soul wardrobe' : 'Standalone Component'}</Badge></Row>
      <h1>{item.name}</h1><Meta rows={[[ 'Item ID',item.id ],['Location',custody],['Slot',item.slot],['Issued Style',item.styleName || item.styles?.[0]?.name || item.name],['Holder',roles[item.owner].name],['Source',item.makerId ? item.makerId + ' · V' + item.makerVersion : item.packId || 'Maker Base'],['Product',item.productId ? <Link to={'/ac/product/' + item.productId}>{item.productId}</Link> : 'Demo Component'],...(item.packId ? [['Origin Pack',<Link to={'/so/pack/' + item.packId}>{item.packId}</Link>]] : [])]} />
      {compatible.length > 0 && !wardrobe && <div className="stack">
        {position ? <>
          <p><strong>{target.name}</strong> · {target.id} · {position.name} · Preview only</p>
          {compatible.length > 1 && <Field label="Preview on Soul" options={compatible.map(s => [s.id,s.name + ' · ' + s.id])}
            value={target.id} onChange={v => showPreview(compatible.find(s => s.id === v))} />}
          {positions.length > 1 && <Field label="Preview position" options={positions.map(t => [t.key,t.name])} value={position.key} onChange={v => setPreview({...preview,position:v})} />}
          {styles.length > 1 && <Field label="Preview style" options={styles.map(s => [s.id,s.name])} value={style.id} onChange={v => setPreview({...preview,style:v})} />}
          <Button variant="outline" onClick={() => setPreview(null)}>Show Item only</Button>
        </> : <Button variant="outline" onClick={() => showPreview(compatible[0])}>Try on my Soul</Button>}
      </div>}
      <TradeActions asset={item} type="item" /><BookmarkButton type="item" id={id} /></div>
    </section>
    <section className="panel stack"><h2>Equipment compatibility</h2>
      {item.makerId && item.slot && <Button variant="outline" to={slotPath(item.makerId,item.makerVersion || 1,item.slot)}>View slot specification</Button>}
      {incompatible.length>0 && <details><summary>Unavailable for {incompatible.length} owned {incompatible.length===1?'Soul':'Souls'}</summary>
        {incompatible.map(({soul,issue})=><p key={soul.id}><strong>{soul.name}</strong> · {issue}</p>)}</details>}
      {item.price!=null && <p className="muted">Previewing a listing is free. A listed Item can be worn after purchase or delisting.</p>}
      {placementIssue && <Notice variant="warning">{placementIssue} Ownership and trading are separate from Wardrobe eligibility.</Notice>}
      {!own ? <Notice>{!app.state.connected ? 'Connect your wallet to check your Souls for a match.' : compatible.length
        ? compatible.map(s => s.name + ' · ' + s.id).join(', ') + ' can wear this Item.'
        : 'This wallet has no unlisted Soul with access to a matching equipment slot.'} Buying delivers the Item to your wallet.</Notice>
        : item.price != null ? <Notice>Delist this Component above before equipping it.</Notice>
        : wardrobe ? <Button variant="outline" to={'/so/wardrobe/' + wardrobe.id + '/' + item.id}>Open its Soul wardrobe <ArrowRight size={15}/></Button>
        : !placementIssue && (compatible.length ? compatible.map(s => <Button variant="outline" key={s.id} to={'/so/wardrobe/' + s.id + '/' + item.id}>{s.name} · Wardrobe <ArrowRight size={15}/></Button>)
          : <Notice>This wallet needs an unlisted Soul with the matching Maker release, Maker access and wardrobe Part before it can equip this Component.</Notice>)}
      </section>
  </main>
}
const soulTabs = [['info','Overview'],['wardrobe','Wardrobe'],['packs','Packs'],['character','Soul Character'],['memory','Memory'],['skills','Skills'],['sprite','Sprite'],['access','Access']]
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
  const returnPack = app.state.packs.find(pack => pack.id === packId && soulPackCompatible(pack,s))
  const showcaseOpen = s?.showcaseOpen === true
  const canTry = showcase && showcaseOpen && s.price != null
    && (!Number(showcase.accessFee) || app.state.connected && makerAccess(app.state,app.state.role,s.makerId,s.makerVersion))
  const preview = canTry ? showcase : null
  useEffect(() => {
    if (section === 'wardrobe' || section === 'packs') previewPanel.current?.scrollIntoView({block:'start'})
  },[id,section])
  useEffect(() => {
    const panel = tradePanel.current
    if (!tradeEntry || !panel) return
    panel.scrollIntoView({block:'center'})
    if (!panel.querySelector('dialog[open]')) panel.focus({preventScroll:true})
  },[id,section,tradeEntry,owner])
  if (!s) return <main className="wrap"><Notice>Soul unavailable. Check the original receipt or open My Souls.</Notice><Button to="/so/mine">My Souls</Button></main>
  const policy=wardrobeSetupPolicy(app.state,s)
  const setupAllowed=['release','upload'].includes(policy.mode)
  const closed=['fixed','unknown'].includes(policy.mode)
  const wardrobeStatus=closed ? (policy.mode==='fixed' ? 'Fixed appearance' : 'Slots unverified') : 'Wardrobe not enabled'
  const passes=Object.values(s.packPasses || {})
  const canBrowsePacks=owner || s.price!=null
  const tabs=soulTabs.filter(([key])=>key!=='packs' || (canBrowsePacks && (bound || passes.length)))
  const tab = tabs.some(([id]) => id === section) ? section : 'info'
  const wardrobePath = '/so/soul/' + s.id + '/wardrobe'
  const latestVersion = bound?.maker.versions.at(-1)?.number
  const showcaseBadge = <Badge color={showcaseOpen ? 'teal' : 'muted'}>{showcaseOpen ? 'Showcase open' : 'Showcase closed'}</Badge>
  return <main className="wrap">
    <Back to={returnPack ? '/so/market/souls/' + returnPack.id : owner ? '/so/mine' : '/so/market'}>{owner ? 'My Souls' : 'Market'}</Back>
    {returnPack && <Notice>This Soul supports {returnPack.name}. After purchase, continue from the receipt to choose this Soul for the Pack. <Link to={'/so/pack/' + returnPack.id}>Return to Pack</Link></Notice>}
    <section className="panel asset-head"><SoulPortrait soul={s}/>
      <div className="stack"><Row><Badge color="teal">{s.origin}</Badge><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Wardrobe enabled' : wardrobeStatus}</Badge>{tab !== 'wardrobe' && s.original && (owner || s.price != null) && showcaseBadge}{s.activeSprite && <Badge color="success">Active Sprite</Badge>}{s.collectionId && <Link className="small-link" to={'/so/collection/' + s.collectionId}>Collection member <ChevronRight size={13}/></Link>}</Row>
        <h1>{s.name}</h1><p>{s.description}</p><Meta rows={[[ 'Soul ID',<code data-testid="detail-soul">{s.id}</code> ],['OC ID',s.ocId],['Current owner',roles[s.owner].name]]} />
        <Row>{tab !== 'wardrobe' && s.original && owner && <Button to={'/so/wardrobe/' + s.id}><Layers size={16}/> {s.price == null ? 'Open Wardrobe' : 'View Wardrobe'}</Button>}
          {tab !== 'wardrobe' && setupAllowed && owner && s.price === null && <Button to={'/so/wardrobe-setup/' + s.id}><Layers size={16}/> Set up wardrobe</Button>}
          {tab !== 'wardrobe' && preview && !owner && <Button variant="outline" to={wardrobePath}><Layers size={16}/> Try on styles</Button>}
          <BookmarkButton id={s.id} type="soul" /></Row>
        {owner && s.price != null && <p className="muted">{s.original ? 'Equipment is read-only while listed. Delist to edit.' : closed ? policy.message : 'Delist to set up Wardrobe.'}</p>}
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
    <Tabs values={tabs} active={tab} onChange={t => app.nav('/so/soul/' + s.id + '/' + t + (returnPack ? '/' + returnPack.id : ''))} />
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
        <div className="panel compact stack"><Row><Layers size={17}/><h3>Wardrobe &amp; equipment</h3><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Wardrobe enabled' : wardrobeStatus}</Badge></Row>
          {s.original ? <><p className="muted">{s.wardrobeSource==='Uploaded layers'?'The owner enabled these equipment slots for this uploaded Soul.':'Its Maker release defines the equipment slots.'} Wardrobe stays enabled for the life of this Soul.</p><Link to={wardrobePath}>{owner ? 'Open Wardrobe' : 'View Wardrobe status'}</Link></>
            : closed ? <WardrobePolicyNotice policy={policy}/> : <><p className="muted">{policy.message}</p>
              {owner ? s.price !== null ? <Button variant="outline" to={wardrobePath}>Preview wardrobe setup</Button> : <Button variant="outline" to={'/so/wardrobe-setup/' + s.id}>Set up equipment layers</Button>
                : s.price !== null ? <p className="muted">This Soul has no wardrobe. Its new holder can set one up after purchase.</p> : <Button variant="outline" onClick={app.wallet}>Connect current owner</Button>}</>}
        </div>
      </>}
      {tab === 'packs' && <>
        <h2>Unlocked Packs</h2>
        {passes.length ? <><p className="muted">{owner ? 'Reopen a Pack any time with this Soul. Pack access stays with it when sold.' : 'These Packs are included with this Soul.'}</p>
          {passes.map(pass=>{
            const pack=app.state.packs.find(p=>p.id===pass.packId)
            const receipt=owner && app.state.requests.find(r=>r.id===pass.purchaseRequest && r.actor===app.state.role && r.status==='complete')
            return <div key={pass.packId} className="panel compact stack"><Row><strong>{pack?.name || pass.packId}</strong><Badge color="success">Unlocked</Badge></Row>
              <small>{bound?.data.name || pass.makerId} · V{pass.makerVersion ?? s.makerVersion}</small>
              {owner && pack && <Row>{isPaidPack(pack) && <Button to={packPlayerPath(pack,s.id)}>Open Pack Maker</Button>}
                <Button variant="outline" to={'/so/wardrobe/'+s.id+'/'+pack.id}>Open Soul wardrobe</Button></Row>}{receipt && <Link className="small-link" to={'/request/'+receipt.id}>View original receipt</Link>}</div>
          })}</> : <Notice>This Soul has no unlocked Packs yet.</Notice>}
        {owner && bound && releaseStatus(bound.maker,s.makerVersion)==='Active' && app.state.packs.some(p=>p.status==='Published' && !p.offerPaused && soulPackCompatible(p,s) && !soulPackPass(s,p.id)) &&
          <Button variant="outline" to={'/ac/player/'+s.makerId+'/v'+s.makerVersion+'/packs/'+s.id}>Browse compatible Packs</Button>}
      </>}
      {tab === 'wardrobe' && <>
        <Row><Layers size={19}/><h2>Wardrobe &amp; equipment</h2><Badge color={s.original ? 'success' : 'muted'}>{s.original ? 'Permanently enabled' : wardrobeStatus}</Badge></Row>
        {s.original && owner ? <WardrobeControls embedded soul={s} initialPack={packId} /> : !s.original && s.id==='SOUL-WAYFINDER' && policy.mode==='upload'
          ? <WayfinderDressingRoom soul={s} receiptId={packId} />
          : closed ? <WardrobePolicyNotice policy={policy}/> : <>
            {setupAllowed && <p>{policy.message}</p>}
            {preview && <ListedWardrobePreview data={preview}/>}
            {s.original && latestVersion > s.makerVersion && <p>This Soul uses its original V{s.makerVersion} equipment slots.</p>}
            {owner && !s.original && <Button to={'/so/wardrobe-setup/'+s.id}>Set up wardrobe</Button>}
            {s.price != null && <TradeActions asset={s} type="soul" wardrobeIntent/>}
            {!owner && s.price == null && <Button variant="outline" onClick={app.wallet}>Connect current owner</Button>}
          </>}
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
function InventoryTabs({value,onChange,wallet,stored}) {
  return <div className="inventory-tabs" role="group" aria-label="Equipment location">
    {[['styles','Styles'],['wallet','Wallet items ('+wallet+')'],['stored','Wardrobe storage ('+stored+')']].map(([key,label])=>
      <Button key={key} size="sm" variant={key===value?'primary':'outline'} aria-pressed={key===value} onClick={()=>onChange(key)}>{label}</Button>)}
  </div>
}
function WayfinderDressingRoom({soul,receiptId}) {
  const app=useApp(), state=app.state
  const owner=state.connected && state.role===soul.owner
  const data=wayfinderLayers()
  const slots=data.parts.filter(p=>isSlot(p,data))
  const defaults=starterSelection(data.parts)
  const receipt=state.requests.find(r=>r.id===receiptId && r.status==='complete' && r.actor===state.role && r.results.assetId===soul.id)
  const [picks,setPicks]=useState(()=>({...defaults,...(owner && receipt?.payload.fitting)}))
  const [active,setActive]=useState('gear')
  const [review,setReview]=useState(false)
  const part=slots.find(p=>p.key===active)
  const [inventory,setInventory]=useState(receipt?.payload.inventoryView || 'styles')
  const walletItems=state.connected ? state.items.filter(i=>i.owner===state.role && !i.wardrobeSoulId) : []
  const fitting=Object.fromEntries(slots.map(p=>[p.key,picks[p.key]]))
  const pending=activeRequest(state,'wardrobe-setup/'+soul.id)
  const display=slots.map(p=>{
    const item=p.items.find(i=>i.id===picks[p.key])
    return {key:p.key,name:p.name,itemName:item?.name,art:item?.styles[0]?.asset}
  })
  const changed=slots.some(p=>picks[p.key]!==defaults[p.key])
  const setupAction=soul.price != null ? <><small>The listing includes the original artwork. Try on any style before {owner?'delisting':'buying'}.</small>
        <TradeActions asset={soul} type="soul" wardrobeIntent fitting={fitting} inventoryView={inventory}/></>
      : owner ? pending ? <Button to={'/request/'+pending.id}>Resume wardrobe setup</Button>
        : <Button onClick={()=>setReview(true)}>Enable wardrobe and wear</Button>
      : <Button onClick={app.wallet}>Connect current owner</Button>
  return <div className="wardrobe-page stack">
  <p className="muted">Direct upload · The current holder can permanently enable equipment slots on this Soul.</p>
  <InventoryTabs value={inventory} onChange={setInventory} stored={0} wallet={walletItems.length}/>
  {inventory!=='styles' && <section className="panel compact stack" aria-label="Inventory before setup">
    <h3>{inventory==='wallet'?'Your wallet':'Wardrobe storage'}</h3>
    {inventory==='wallet' && (walletItems.length ? walletItems.map(i=><div key={i.id} className="inline-item">
      <span className="equipment-thumb"><Art src={i.cover}/></span><span><strong>{i.name}</strong><small>{i.styleName || i.style} · {i.price!=null?'Listed':'In your wallet'}</small></span></div>)
      : <p>{state.connected?'Your wallet has no independent Items.':'Connect your wallet to see your Items.'}</p>)}
    <p>{inventory==='stored'?'This Soul has no stored Items yet. ':''}Enable this wardrobe to move compatible Items between your wallet and this Soul. Included styles stay on this Soul.</p>
    {setupAction}
  </section>}
  <EquipmentBoard slots={display} activeSlot={active} onSlot={setActive}
    avatar={<figure className="wardrobe-figure"><Composition parts={data.parts} look={picks} width={data.width} height={data.height} label="Wayfinder outfit preview"/>
      <figcaption>Try-on preview · confirm to update the Soul portrait</figcaption></figure>}
    actions={<div className="stack">
      <Button size="sm" variant="outline" onClick={()=>setPicks(defaults)}>Restore original outfit</Button>
      {inventory==='styles' && (changed && soul.price!=null ? <Button onClick={()=>setReview(true)}>Review outfit</Button> : setupAction)}
    </div>}>
    <h3>Styles · {part.name}</h3>
    <div className="item-grid">{part.items.map(i=><WardrobeStyle key={i.id} item={i} style={i.styles[0]} selected={picks[active]===i.id}
      source="TINY woman" onSelect={()=>setPicks({...picks,[active]:i.id})}/>)}</div>
  </EquipmentBoard>
  {owner && <Button size="sm" variant="outline" to={'/so/wardrobe-setup/'+soul.id}>Customize wardrobe setup</Button>}
  {review && (owner || soul.price!=null) && <Modal title={soul.price!=null?'Review outfit':'Enable wardrobe and wear'} onClose={()=>setReview(false)} wide>
    <div className="outfit-comparison"><figure><SoulPortrait soul={soul}/><figcaption>Current Soul portrait</figcaption></figure>
      <figure><Composition parts={data.parts} look={picks} width={data.width} height={data.height} label="Outfit to confirm"/><figcaption>After confirmation</figcaption></figure></div>
    {soul.price!=null ? <><p>{owner?'Delist to save this look on your Soul.':'Purchase this Soul before saving the look.'} Your selections carry over to wardrobe setup.</p>{setupAction}</> : <>
    <p>Confirm this outfit to enable the wardrobe permanently and update {soul.name} in My Souls and the market. You can revisit the original cover in Wardrobe.</p>
    <Meta rows={display.map(p=>[p.name,p.itemName])}/>
    <FormActions onBack={()=>setReview(false)} back="Cancel"><Button onClick={()=>app.request({key:'wardrobe-setup/'+soul.id,kind:'enableWardrobe',title:'Enable wardrobe and wear',
      payload:{id:soul.id,name:soul.name,epoch:soul.epoch,data,initialOutfit:fitting,inventoryView:inventory},
      phases:[phase('Review layer storage',.04),phase('Enable wardrobe and wear',.06,'enableWardrobe')]})}>Continue to wallet review</Button></FormActions></>}
  </Modal>}
  </div>
}
function WardrobeStyle({item,style,source,selected,onSelect}) {
  const label=item.name+(item.styles.length>1?' · '+style.name:'')
  return <button className={'item-choice '+(selected?'active':'')} aria-pressed={!!selected} aria-label={'Try on '+label} onClick={onSelect}>
    <Art src={style.asset} alt=""/><span>{label}</span><small>{source} · Included Style</small></button>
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
      <p className="muted">This preview uses public styles from the bound Maker release.</p>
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
    const owned = app.state.items.filter(i => i.productId && slotItemPartMatches(i,soul,track.partKey) && (i.wardrobeSoulId === soul.id || !i.wardrobeSoulId && i.owner === app.state.role)).map(i => ({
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
  const policy = wardrobeSetupPolicy(app.state,s)
  if (!owner || !s.original) return <main className="wrap narrow">
    <Back to={detail}>Soul details</Back><PageTitle title="Wardrobe" subtitle={s.name}/>
    {['fixed','unknown'].includes(policy.mode) ? <WardrobePolicyNotice policy={policy}/> : !owner ? <><Notice>Connect the current owner to view or change equipped appearance.</Notice><Button onClick={app.wallet}>Switch demo wallet</Button></>
      : s.price != null ? <Button to={detail+'/wardrobe'}>Preview wardrobe setup</Button>
      : <><Notice>{policy.message}</Notice><Button to={'/so/wardrobe-setup/' + id}>Set up wardrobe</Button></>}
  </main>
  return <WardrobeControls key={s.id + '/' + s.epoch + '/' + initialPack} soul={s} initialPack={initialPack}/>
}
function WardrobeSlotSpecification({soul,track,tracks,locked}) {
  const app = useApp()
  const [review,setReview] = useState('')
  const [choice,setChoice] = useState('')
  const source = makerRelease(app.state,soul.makerId,soul.makerVersion)
  if (!source) return null
  const localKey = track.partKey
  const local = source.data.parts.find(p => p.key === localKey)
  const adopted = soul.adoptedSlots?.[localKey] || local?.adoptedSpec
  const shared = source.maker.sharedSlots?.[soul.makerVersion]?.includes(localKey)
  const isPrivate = source.maker.status === 'Private source' && soul.wardrobeSource === 'Uploaded layers'
  const candidates = review === 'adopt' ? publicSlotSpecs(app.state).filter(c => !c.part.packId && !(c.makerId===soul.makerId && c.version===soul.makerVersion)) : []
  const identify = c => slotPath(c.makerId,c.version,c.part.key)
  const selected = candidates.find(c => identify(c)===choice) || candidates[0]
  const art = selected && referenceStyle(selected.part)
  const fit = selected && selected.data.width===source.data.width && selected.data.height===source.data.height
    && Number(selected.part.capacity||1)===Number(local?.capacity||1)
  const previewParts = selected && art ? tracks.map(p => p.key!==track.key ? p : {...p,items:[{id:'reference',name:selected.part.name,styles:[art]}]}) : null
  function confirmChange() {
    app.act(s => {
      if (review==='share') shareSlot(s,soul.id,localKey,app.state.role)
      else adoptSlot(s,soul.id,localKey,selected.makerId,selected.version,selected.part.key,app.state.role)
    },review==='share' ? 'Slot specification is public.' : 'Slot specification adopted.')
    setReview('')
  }
  return <section className="stack slot-specification" aria-label="Selected slot specification">
    <Row><Button size="sm" to={workshopPath(adopted?.makerId || soul.makerId,adopted?.version || soul.makerVersion,adopted?.partKey || localKey,soul.id)}>Create Item for this slot</Button><Button size="sm" variant="outline" to={slotPath(soul.makerId,soul.makerVersion,localKey)}>View slot specification</Button>
      {adopted && <Button size="sm" variant="outline" to={slotPath(adopted.makerId,adopted.version,adopted.partKey)}>View adopted specification</Button>}
      {isPrivate && !shared && <Button size="sm" variant="outline" disabled={locked} onClick={()=>setReview('share')}>Share slot specification</Button>}
      {isPrivate && !adopted && <Button size="sm" variant="outline" disabled={locked} onClick={()=>setReview('adopt')}>Adopt a public specification</Button>}</Row>
    {shared && <small>Public slot · {track.name}</small>}
    {adopted && <small>Compatible with {adopted.makerId} · V{adopted.version} · {adopted.partKey}</small>}
    {review && <Modal title={review==='share'?'Share slot specification':'Adopt a public specification'} onClose={()=>setReview('')}>
      {review==='share' ? <><p>Publish the slot name, canvas, layer order and reference artwork. Other authors can make matching Items from this specification.</p>
        <Meta rows={[[ 'Soul',soul.id ],['Slot',track.name],['Canvas',source.data.width+' × '+source.data.height]]}/></>
        : <><Field label="Public specification" options={candidates.map(c=>[identify(c),c.part.name+' · '+c.makerId+' · V'+c.version])} value={selected?identify(selected):''} onChange={setChoice}/>
          {selected ? <><Meta rows={[[ 'Target slot',track.name ],['Canvas',selected.data.width+' × '+selected.data.height],['Capacity',selected.part.capacity||1]]}/>
            {fit && previewParts && <Composition label="Adopted slot try-on" look={{...soul.equipment,[track.key]:'reference'}} parts={previewParts} width={source.data.width} height={source.data.height}/>}
            {fit ? <p>Matching Items can use this slot. Pack access follows the Soul’s own Maker release.</p> : <Notice variant="warning">Choose a specification with the same canvas size and slot capacity.</Notice>}</> : <Notice>No public specifications available.</Notice>}</>}
      <Row><Button variant="outline" onClick={()=>setReview('')}>Cancel</Button>
        <Button disabled={locked || review==='adopt' && !fit} onClick={confirmChange}>{review==='share'?'Share this slot':'Confirm adoption'}</Button></Row>
    </Modal>}
  </section>
}
function WardrobeControls({ soul, initialPack, embedded = false }) {
  const app = useApp()
  const wardrobePath=embedded ? '/so/soul/'+soul.id+'/wardrobe/' : '/so/wardrobe/'+soul.id+'/'
  const [mode,setMode] = useState('current')
  const [trial,setTrial] = useState(null)
  const [review,setReview] = useState(null)
  const [applyError,setApplyError] = useState('')
  const [picking,setPicking] = useState(null)
  const [movement,setMovement] = useState(null)
  const [pack,setPack] = useState(initialPack?.startsWith('PACK-') ? initialPack : '')
  const [packOpen,setPackOpen] = useState(!!initialPack?.startsWith('PACK-'))
  const initialItem = app.state.items.find(i=>i.id===initialPack)
  const [inventory,setInventory] = useState(['wallet','stored'].includes(initialPack) ? initialPack :
    initialItem && !Object.values(soul.equippedItems).includes(initialItem.id) ? initialItem.wardrobeSoulId===soul.id?'stored':'wallet' : 'styles')
  useEffect(() => {
    setTrial(null); setReview(null); setPicking(null); setMovement(null)
  },[soul.revision])
  const tracks = getWardrobeTracks(soul,app)
  const slots = tracks.filter(t => t.equipment)
  const keys = slots.map(t => t.key)
  const targetItem = app.state.items.find(i => i.id === initialPack)
  const [slot,setSlot] = useState(initialPack?.startsWith('slot-') ? initialPack.slice(5) : (targetItem && slots.find(t => !itemCompatibility(app.state,targetItem,soul,t.key))?.key) || targetItem?.slot || 'body')
  const current = currentSelection(soul)
  const selection = trial || current
  const track = slots.find(t => t.key === slot) || slots[0]
  const eligible = app.state.packs.filter(p => soulPackCompatible(p,soul) && (p.status === 'Published' || !!soulPackPass(soul,p.id)))
  const targetPack = eligible.find(p => p.id === pack)
  const claimedGift = packGiftReceipt(app.state,soul,soulPackPass(soul,pack))
  const allowed = p => p && packUsableOnSoul(app.state,app.state.role,p,soul)
  const walletItems = app.state.items.filter(item => item.owner === app.state.role && !item.wardrobeSoulId)
  const storedItems = app.state.items.filter(item => item.wardrobeSoulId === soul.id
    && !Object.values(current.itemRefs).includes(item.id))
  const source = makerRelease(app.state,soul.makerId,soul.makerVersion)
  const hasMakerAccess = makerAccess(app.state,app.state.role,soul.makerId,soul.makerVersion)
  const makerAccessPending = activeRequest(app.state,'maker-access/' + soul.makerId + '/' + soul.makerVersion)
  const currentItem = track && app.state.items.find(i => i.id === current.itemRefs[track.key])
  const currentPlacementIssue = currentItem && externalPlacementIssue(app.state,currentItem)
  let trialIssue = ''
  if (trial) {
    try { verifyEquipmentTarget(app.state,soul,{...trial,wardrobePolicy:1}) } catch(e) { trialIssue = e.message }
  }
  const sourcePending = activeRequest(app.state,'activate-source/' + soul.makerId)
  const empty = slots.every(t => !current.look[t.key] || current.look[t.key] === 'none')
  const pending = activeRequest(app.state,'equip/' + soul.id)
  const completed = app.state.requests.find(r => r.actor === app.state.role && r.key === 'equip/' + soul.id && r.status === 'complete')
  const movementPending = activeRequest(app.state,'moveWardrobeItem/' + soul.id)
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
  const locked = soul.price !== null || !!pending || !!movementPending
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
      const origin = selection.itemRefs[key] ? 'Wardrobe Item' : packIdFor(selection.look[key]) ? 'Pack style' : item && 'Maker style'
      return [selectionName(track,selection.look[key]),origin,style?.name,selection.tints[key]].filter(Boolean).join(' · ')
    }
    const removed = current.itemRefs[track.key]
    return describe(current) + ' → ' + describe(next) + (removed && removed !== next.itemRefs[track.key] ? ' · ' + (app.state.items.find(item => item.id === removed)?.name || 'Previous Item') + ' stays in wardrobe storage' : '')
  }
  function equipmentPayload(next) {
    return { ...next, id:soul.id, name:soul.name, epoch:soul.epoch, revision:soul.revision, wardrobePolicy:1,
      changes:tracks.filter(t => !sameSlot(next,current,t.key)).map(t => t.name + ' · ' + slotChange(t,next)) }
  }
  function restrictedRemovals(next) {
    return Object.entries(current.itemRefs).filter(([key,id]) => {
      const item = app.state.items.find(item => item.id === id)
      return externalPlacementIssue(app.state,item || {}) && !sameSlot(current,next,key)
    }).map(([,id]) => app.state.items.find(item => item.id === id))
  }
  function walletTransfers(next) {
    return app.state.items.filter(item => Object.values(next.itemRefs).includes(item.id) && !item.wardrobeSoulId)
  }
  function reviewOutfit(next, action = 'Wear and save') {
    setApplyError('')
    setReview({ next,action })
  }
  function saveOutfit() {
    const payload = equipmentPayload(review.next)
    if (locked || !payload.changes.length) return
    setApplyError('')
    app.request({key:'equip/' + soul.id,kind:'equip',title:review.action,onError:setApplyError,
      payload,returnTo:wardrobePath+'slot-'+track.key,
      phases:[phase(review.action,.02,'equip')]})
  }
  function moveItem({ item,direction }) {
    if (locked) return
    const title = direction === 'store' ? 'Move to wardrobe' : 'Return to wallet'
    app.request({
      key:'moveWardrobeItem/' + soul.id,kind:'moveWardrobeItem',title,
      returnTo:wardrobePath+'slot-'+track.key,
      payload:{ id:soul.id,name:soul.name,epoch:soul.epoch,revision:soul.revision,
        itemId:item.id,itemRevision:item.marketRev,direction },
      phases:[phase(title,0,'moveWardrobeItem')],
    })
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
  function composition(selection,label) {
    return <Composition {...soulAppearance(app.state,soul,selection)} label={label} />
  }
  function objectDetails(item) {
    return <details className="component-object-details">
      <summary>Object details</summary>
      <Meta rows={[[ 'Item ID',item.id ],['Location',item.wardrobeSoulId || 'Wallet'],['Style',item.styleName || item.styles?.[0]?.name || item.name],
        ['Maker release',(item.makerId || soul.makerId) + ' · V' + (item.makerVersion || soul.makerVersion)],
        ['Part',item.slot],...(item.productId ? [['Product',item.productId]] : [])]}/>
      <Link to={'/so/item/' + item.id}>Open Item details</Link>
    </details>
  }
  function inventoryItem(item, inWardrobe) {
    const destination = (track && !itemCompatibility(app.state,item,soul,track.key) ? track : slots.find(t=>!itemCompatibility(app.state,item,soul,t.key))) || slots.find(t=>slotItemPartMatches(item,soul,t.partKey))
    const hasItemAccess = hasMakerAccess || item.originSoulId === soul.id && soulPackPass(soul,item.originPackId)?.giftItemId === item.id
    const used = app.state.souls.find(other => Object.values(other.equippedItems).includes(item.id))
    const elsewhere = !!used && (used.id !== soul.id || current.itemRefs[track.key] !== item.id)
    const issue = destination ? itemCompatibility(app.state,item,soul,destination.key) : 'No matching equipment slot.'
    const reason = item.price != null ? 'Listed for sale. Delist this Item before using it.'
      : elsewhere ? 'Worn on ' + used.name + '. Remove it there before using it here.'
      : issue
    return <article className="component-card" data-item-id={item.id} key={item.id}>
      <Row><span className="equipment-thumb"><Art src={item.cover} alt=""/></span>
        <span><strong>{item.name}</strong><small>{item.styleName || item.styles?.[0]?.name || item.name} · {inWardrobe ? 'Stored in this Soul’s wardrobe' : 'In your wallet'}</small></span></Row>
      {reason && <p className="component-restriction">{reason}</p>}
      <Row>
        <Button size="sm" variant="outline" disabled={!!reason || locked || !hasItemAccess}
          onClick={() => {setSlot(destination.key);setPicking({item,key:destination.key,style:item.styleId || item.styles?.[0]?.id || 'default',tint:'original'})}}>Try on</Button>
        {inWardrobe
          ? !item.soulBound && <Button size="sm" variant="outline" disabled={locked}
              onClick={() => setMovement({item,direction:'return'})}>Return to wallet</Button>
          : <Button size="sm" variant="outline" disabled={!!reason || locked}
              onClick={() => setMovement({item,direction:'store'})}>Move to wardrobe</Button>}
      </Row>
      {item.soulBound && <small>Permanently bound to this Soul.</small>}
      {objectDetails(item)}
    </article>
  }
  const currentName = track && (currentItem?.name || selectionName(track,current.look[track.key]))
  const reviewChanges = review ? tracks.filter(part => !sameSlot(review.next,current,part.key)) : []
  let reviewIssue = ''
  if (review) {
    try { verifyEquipmentTarget(app.state,soul,equipmentPayload(review.next)) } catch (error) { reviewIssue = error.message }
  }
  const Container = embedded ? 'div' : 'main'
  return <Container className={embedded ? 'wardrobe-page' : 'wrap wardrobe-page'}>
    {!embedded && <Back to={'/so/soul/' + soul.id}>Soul details</Back>}
    {embedded ? <Row><AddPrivateSlot soul={soul}/><Button variant="outline" to="/so/market/components">Find equipment</Button></Row> :
    <PageTitle title="Wardrobe" subtitle={soul.name}
      action={<Row><AddPrivateSlot soul={soul}/><Button variant="outline" to={'/so/soul/' + soul.id + '/wardrobe'}>Public Showcase</Button>
        <Button variant="outline" to="/so/market/components">Find equipment</Button></Row>}/>}
    {soul.price != null && <Notice>Listed for sale. Your current outfit and wardrobe will go with this Soul.
      <Link to={'/so/soul/' + soul.id + '/listing'}> Manage listing to delist and edit.</Link></Notice>}
    {pending && <Notice><Button to={'/request/' + pending.id}>Resume outfit request</Button></Notice>}
    {movementPending && <Notice><Button to={'/request/' + movementPending.id}>Resume wardrobe move</Button></Notice>}
    <section id="wardrobe-preview" className="panel stack wardrobe-current">
      <Row><h2>Current outfit</h2><span className="spacer"/>
        <Button size="sm" variant="outline" onClick={readback}>Refresh</Button></Row>
      <InventoryTabs value={inventory} onChange={setInventory} stored={storedItems.length} wallet={walletItems.length}/>
          {inventory === 'stored' && <section className="stack" aria-label="Wardrobe storage">
            <h3>Wardrobe storage</h3>
            <p className="muted">Stored equipment goes with this Soul when sold.</p>
            {Object.entries(current.itemRefs).map(([key,id])=><Button key={key} size="sm" variant="outline" onClick={()=>{setSlot(key);setInventory('styles')}}>View worn Item · {app.state.items.find(i=>i.id===id)?.name || id}</Button>)}
            {storedItems.map(item => inventoryItem(item,true))}
            {!storedItems.length && <Notice>No independent Items in storage.</Notice>}
          </section>}
          {inventory === 'wallet' && <section className="stack" aria-label="Wallet equipment">
            <h3>Your wallet</h3>
            <p className="muted">These stay in your wallet until you move them into this Soul’s wardrobe or wear and save.</p>
            {walletItems.map(item => inventoryItem(item,false))}
            {!walletItems.length && <Notice>Your wallet has no independent Items.
              <Link to="/so/market/components"> Find equipment.</Link></Notice>}
          </section>}
      <Row><Button variant={mode === 'current' ? 'primary' : 'outline'} onClick={() => setMode('current')}>Current outfit</Button>
        <Button variant={mode === 'original' ? 'primary' : 'outline'} onClick={() => setMode('original')}>Original cover</Button></Row>
      <EquipmentBoard slots={slotsView} activeSlot={track?.key} onSlot={setSlot} avatar={<>
        {mode === 'original'
          ? <figure className="wardrobe-figure"><Art src={soul.cover} alt="Original Soul cover"/>
              <figcaption>Original cover · saved when this Soul was created</figcaption></figure>
          : <div className={'wardrobe-figures ' + (trial ? 'compare' : '')}>
              <figure className="wardrobe-figure">{composition(current,'Current outfit')}
                <figcaption><Badge color="success">Wearing</Badge></figcaption></figure>
              {trial && <figure className="wardrobe-figure">{composition(trial,'Try-on preview')}
                <figcaption><Badge color="gold">Try-on preview</Badge> Not saved</figcaption></figure>}
            </div>}
      </>} actions={<>
        {trial && <div className="stack equipment-commit" aria-label="Try-on actions">
          {trialIssue && <Notice variant="warning">{trialIssue}</Notice>}
          {!changes.length && <small>This matches your current outfit.</small>}
          <Row><Button disabled={locked || !changes.length || !!trialIssue} onClick={() => reviewOutfit(trial)}>Wear and save</Button>
            <Button variant="outline" onClick={() => {setTrial(null);setApplyError('')}}>Cancel try-on</Button></Row>
          <small>Wear and save costs 0.02 demo USDC. Trying on is free.</small>
        </div>}
        {applyError && <Notice variant="warning">{applyError}</Notice>}
      </>}>
        {track && <>
          <WardrobeSlotSpecification key={track.partKey} soul={soul} track={track} tracks={tracks} locked={locked}/>
          <section className="stack current-slot" aria-label="Wearing in selected slot">
            <h3>Wearing · {track.name}</h3>
            <strong>{currentName}</strong>
            {currentItem && <small>{currentItem.id} · {currentItem.styleName || currentItem.styles?.[0]?.name || currentItem.name}</small>}
            <small>{currentItem ? 'In this Soul’s wardrobe' : current.look[track.key] && current.look[track.key] !== 'none'
              ? packIdFor(current.look[track.key]) ? 'Pack style' : 'Included Maker style' : 'No equipment worn here'}</small>
            {currentPlacementIssue && <Notice variant="warning">{currentPlacementIssue} Your current wear continues.
              You can remove it to storage or return it to your wallet. This legacy restriction blocks another placement.</Notice>}
            <Row>
              {currentItem && <Button size="sm" variant="outline" disabled={locked || !!currentPlacementIssue || !hasMakerAccess && soulPackPass(soul,currentItem.originPackId)?.giftItemId !== currentItem.id}
                onClick={() => setPicking({item:currentItem,key:track.key,style:current.styles[track.key]
                  || currentItem.styleId || currentItem.styles?.[0]?.id || 'default',tint:current.tints[track.key] || 'original'})}>Try on</Button>}
              <Button size="sm" variant="outline" disabled={locked || !current.look[track.key] || current.look[track.key] === 'none'
                || required && current.look[track.key] === track.defaultItem && !currentItem}
                onClick={() => reviewOutfit(target(current,track.key,required ? track.defaultItem : 'none'),
                  required ? 'Restore included default' : 'Remove to wardrobe')}>
                {required ? 'Restore included default' : 'Remove to wardrobe'}
              </Button>
              {currentItem && !currentItem.soulBound && <Button size="sm" variant="outline" disabled={locked}
                onClick={() => setMovement({item:currentItem,direction:'return'})}>Return to wallet</Button>}
            </Row>
            {currentItem && objectDetails(currentItem)}
          </section>
          {inventory === 'styles' && <section className="stack" aria-label="Available styles">
            <h3>Styles · {track.name}</h3>
            <p className="muted">Included Maker and Pack Styles stay with their source. To move an independently owned Item between Souls, return it to your wallet first.</p>
            <div className="item-grid">{track.items.filter(item => !item.instance
              && (!item.pack || allowed(eligible.find(pack => pack.id === item.pack)))).flatMap(item =>
              item.styles.filter(publicStyle).map(style =>
                <WardrobeStyle key={item.id+'/'+style.id} item={item} style={style}
                  selected={!selection.itemRefs[track.key] && item.id===selection.look[track.key] && (!selection.styles[track.key] || selection.styles[track.key]===style.id)}
                  source={item.pack ? 'Pack' : soul.wardrobeSource==='Uploaded layers' ? 'Soul' : 'Maker'}
                  onSelect={()=>select(track.key,item.id,null,style.id)}/>))}</div>
            {visibleSelection && !visibleSelection.instance && makerColors.length > 0 &&
              <Field label="Preview color" value={selection.tints[track.key] || ''} options={[[ '','Original' ],...makerColors.map(c => [c.value,c.name])]}
                onChange={tint => select(track.key,visibleSelection.id,null,selection.styles[track.key],tint)}/>}
          </section>}
          {tracks.some(part => !part.equipment) && <details><summary>Fixed layers</summary>
            <p>{tracks.filter(part => !part.equipment).map(part => part.name).join(', ')}</p></details>}
        </>}
      </EquipmentBoard>
      {empty && <Notice>No equipment worn. Your wardrobe remains enabled.</Notice>}
      <details className="preview-detail"><summary>Soul and outfit details</summary>
        <Meta rows={[[ 'Soul ID',soul.id ],['OC identity',soul.ocId],['Equipment revision',soul.revision],
          ['Source Maker',soul.makerId + ' · V' + soul.makerVersion]]}/>
        {completed && <Button size="sm" variant="outline" to={'/request/' + completed.id}>Last outfit receipt</Button>}
      </details>
    </section>
    {!hasMakerAccess && source && <section className="panel stack">
      <h2>Maker access · V{soul.makerVersion}</h2>
      <p>This wallet can remove existing equipment and restore required defaults. Claimed Pack styles and this Soul’s portable gift are available. Get Maker access for additional Maker styles.</p>
      {makerAccessPending ? <Button to={'/request/' + makerAccessPending.id}>Resume Maker access</Button>
        : <Button variant="outline" onClick={() => requestMakerAccess(app,soul.makerId,soul.makerVersion,source.data.accessFee)}>Get Maker access</Button>}
    </section>}
    {source?.maker.status === 'Private source' && <section className="panel stack">
      <Row><Badge>Private source</Badge><h3>Publish a reusable Maker version</h3></Row><p className="muted">Keep this wardrobe private or publish the exact bound release so other players can use the Maker. New drafts do not change this Soul's version.</p>
      {source.maker.owner === app.state.role && <Row>{sourcePending ? <Button to={'/request/' + sourcePending.id}>Resume source publication</Button> : <Button variant="outline" onClick={() => app.request({
        key:'activate-source/' + soul.makerId,kind:'activateWardrobeMaker',title:'Publish exact wardrobe source',payload:{epoch:soul.epoch,makerId:soul.makerId,version:soul.makerVersion,soulId:soul.id,name:soul.name},
        phases:[phase('Review uploaded artwork release',.04),phase('Activate bound Maker version',.06,'activateWardrobeMaker')],
      })}>Publish wardrobe source</Button>}<Button variant="outline" to={'/ac/maker/' + soul.makerId + '/composable'}>Open in Creator Studio</Button></Row>}
    </section>}
    {source?.maker.status === 'Published' && source.maker.owner === app.state.role && <Row>
      <Button variant="outline" to={'/ac/items/' + soul.makerId + '/v' + soul.makerVersion}>Publish equipment in Item Studio</Button>
      <Button variant="outline" to={'/ac/packs/' + soul.makerId + '/v' + soul.makerVersion}>Author a Pack for this release</Button>
    </Row>}
    {hasPresets && <section className="panel stack"><Row><h2>Try on an outfit</h2></Row>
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
        <h2>Packs for this Soul</h2>
        <p className="muted">A claimed Pack and its slots follow this Soul. Any portable gift still in its wardrobe goes with it at sale.</p>
        <Row><Button variant="outline" onClick={() => setPackOpen(!packOpen)}>{packOpen ? 'Close Pack access' : 'Browse Pack access'}</Button><Button variant="ghost" to="/so/market/packs">Find paid and free Packs</Button></Row>
        {packOpen && <>
          <Field label="Choose Pack" value={pack} options={[[ '', 'Select a Pack' ],...eligible.map(p => [p.id,p.name])]} onChange={setPack} />
          {targetPack && <div className="panel compact stack"><Row><strong>{targetPack.name}</strong><Badge color={allowed(targetPack) ? 'success' : 'muted'}>{soulPackPass(soul,pack) ? 'Pack owned' : soul.attachedPacks.includes(pack) && allowed(targetPack) ? 'Attached' : allowed(targetPack) ? 'Access held' : 'Access required'}</Badge></Row>
            <p>{targetPack.description}</p>
            {claimedGift && <div className="inline-item"><Art className="pack-gift-art" src={claimedGift.cover} alt=""/><span><strong>Portable gift · {claimedGift.name} · {claimedGift.styleName}</strong><small>{claimedGift.id} · {claimedGift.status}</small></span>
              {claimedGift.included && <Button size="sm" variant="outline" onClick={() => {
                const item=app.state.items.find(i => i.id === claimedGift.id)
                setSlot(item.slot);setInventory('stored')
                document.querySelector('.equipment-inventory')?.scrollIntoView({block:'start'})
              }}>Open gift slot</Button>}</div>}
            <details><summary>Pack object details</summary><Meta rows={[[ 'Pack ID',targetPack.id],
              ['Maker release',targetPack.makerId + ' · V' + targetPack.makerVersion],
              ...(soulPackPass(soul,pack) ? [['Pass ID',soulPackPass(soul,pack).id],['Target Soul',soul.id]] : [])]}/></details>
            {attachmentPending && soul.price == null ? <Button variant="outline" to={'/request/' + attachmentPending.id}>Resume Pack attachment</Button> : !allowed(targetPack) ? <Button variant="outline" to={'/so/pack/' + pack + '/' + soul.id}>Open Pack offer</Button>
              : !soul.attachedPacks.includes(pack) ? <Button variant="outline" disabled={soul.price !== null || !hasMakerAccess} onClick={() => app.request({ key:'attachPack/' + soul.id,kind:'attachPack',title:'Attach Pack definition',returnTo:'/so/wardrobe/' + soul.id + '/' + pack,
                payload:{id:soul.id,name:soul.name,epoch:soul.epoch,revision:soul.revision,packId:pack},phases:[phase('Attach Pack definitions to this Soul',.02,'attachPack')] })}>Attach Pack definition</Button>
              : <div className="stack">{packStyles(targetPack).map(style => <div className="inline-item" key={style.id}><span><strong>{style.label}</strong><small>{style.slot}</small></span>
                <Button size="sm" variant="outline" onClick={() => setSlot(style.slot)}>Choose slot for this Style</Button></div>)}</div>}
          </div>}
          {!eligible.length && <Notice>No Packs target this exact Maker version.</Notice>}
        </>}
        <div className="divider"/>
      </section>
      <section className="panel stack" id="private-outfits">
        <details>
          <summary>Private saved outfits</summary>
          <p>Save named outfits to try on later. Public Showcase is managed from Soul details.</p>
        <LoadoutContext.Provider value={{ soul,trackKeys:keys }}><NativeLoadouts snapshot={snapshot} blocked={!!pending} canApply={soul.price == null} onApply={async content => {
          compare(content); setApplyError('')
        }} /></LoadoutContext.Provider>
        </details>
      </section>
    </div>
    {review && <Modal title={review.action} label="WARDROBE" onClose={() => setReview(null)} wide>
      <div className="split"><div className="stack">{composition(review.next,'Reviewed outfit')}</div>
        <div className="stack">
          <h3>{soul.name}</h3><p>This outfit updates the Soul portrait in My Souls, on its page, and when listed.</p>
          {reviewChanges.map(part => <div className="inline-item" key={part.key}><span><strong>{part.name}</strong>
            <small>{slotChange(part,review.next)}</small></span></div>)}
          <p>Fee · 0.02 demo USDC</p>
          {walletTransfers(review.next).length > 0 && <Notice>
            {walletTransfers(review.next).map(item => item.name).join(', ')} will move from your wallet into this Soul’s wardrobe and be worn.
            They will go with this Soul if sold.</Notice>}
          {review.action === 'Remove to wardrobe' && <Notice>{currentItem ? 'The Item stays in this Soul’s wardrobe storage and goes with the Soul if sold.'
            : 'This style is removed from the current outfit. It remains available under its source rules.'}</Notice>}
          {restrictedRemovals(review.next).map(item => <Notice key={item.id} variant="warning">
            {item.name}: {externalPlacementIssue(app.state,item)} You cannot wear it again while this restriction applies.</Notice>)}
        </div>
      </div>
      <details><summary>Object details</summary><Meta rows={[[ 'Soul ID',soul.id ],['Current revision',soul.revision],
        ...Object.entries(review.next.itemRefs).map(([key,id]) => [key,id])]} /></details>
      {(reviewIssue || applyError) && <Notice variant="warning">{reviewIssue || applyError}</Notice>}
      <FormActions onBack={() => setReview(null)} back="Cancel">
        <Button disabled={!reviewChanges.length || !!reviewIssue || locked} onClick={saveOutfit}>Continue to wallet review</Button>
      </FormActions>
    </Modal>}
    {movement && <Modal title={movement.direction === 'store' ? 'Move to wardrobe' : 'Return to wallet'} onClose={() => setMovement(null)}>
      <h3>{movement.item.name}</h3><p>{soul.name} · Fee 0.00 demo USDC</p>
      <Notice>{movement.direction === 'store'
        ? 'This Item moves from your wallet into this Soul’s storage. It will go with the Soul if sold. You can wear it separately later.'
        : 'The same Item returns to your wallet. You can wear it on another compatible Soul or list it separately.'}</Notice>
      {movement.direction === 'return' && tracks.filter(t=>current.itemRefs[t.key]===movement.item.id).map(t=>
        <p key={t.key}>{t.name} · {soul.wardrobeDefinition?.explicitEquipment && t.required ? 'Restores '+selectionName(t,t.defaultItem)+' as the included default.' : 'The position will be empty.'}</p>)}
      {movement.direction === 'return' && externalPlacementIssue(app.state,movement.item) && <Notice variant="warning">
        {externalPlacementIssue(app.state,movement.item)} You cannot wear it again while this restriction applies.</Notice>}
      <details><summary>Object details</summary><Meta rows={[[ 'Soul ID',soul.id ],['Item ID',movement.item.id]]}/></details>
      <FormActions onBack={() => setMovement(null)} back="Cancel"><Button disabled={locked}
        onClick={() => moveItem(movement)}>Continue to wallet review</Button></FormActions>
    </Modal>}
    {picking && <Modal title="Try on" onClose={() => setPicking(null)}>
      <h3>{picking.item.name}</h3>
      <p>{picking.item.wardrobeSoulId ? 'Stored in this Soul’s wardrobe.' : 'In your wallet.'} Trying on is free and keeps the current location.</p>
      <p>Issued Style · <strong>{picking.item.styleName || picking.item.styles?.[0]?.name || picking.item.name}</strong></p>
      <Field label="Color" options={[[ '', 'Choose a color' ],['original','Original'],
        ...(picking.item.swatches || [{name:'Archive Violet',value:'#8d74ff'},{name:'Archive Teal',value:'#2db7a3'}]).map(color => [color.value,color.name])]}
        value={picking.tint} onChange={value => setPicking(choice => ({...choice,tint:value}))} disabled={!selectedStyle}/>
      {objectDetails(picking.item)}
      <FormActions onBack={() => setPicking(null)} back="Cancel">
        <Button disabled={!picking.style || !picking.tint} onClick={() => {
          setTrial(walletTarget(selection,picking)); setMode('current'); setPicking(null)
        }}>Try on</Button>
      </FormActions>
    </Modal>}
  </Container>
}
