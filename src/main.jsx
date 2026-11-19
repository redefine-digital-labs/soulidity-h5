import {AccountMenu,AccountPage,PersonalProfile} from './account.jsx'
import { CommunityFeed, ForumPost } from './forum.jsx'
import { WorldProjects } from './world-projects'
import { wardrobeSetupPolicy } from './equipment'
import { SlotDirectory } from './slot-directory'
import { SoulSaleSummary } from './soul-sale-summary'
import { SoulSellerSummary, SoulSellerCosts } from './soul-sale-seller'
import { WardrobeDeliveryDetails } from './trade'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, BookOpen, ChevronDown, CircleHelp, Compass, Gem, Layers, LayoutGrid, LibraryBig, Plus, RotateCcw, ShieldCheck, Sparkles, Users, Wallet } from 'lucide-react'
import { ART, STORAGE_KEY, initialState, makeRequest, pathNames, roles, currency, advance, upgradeState, newSoul, ownerAsset, requestQuoteIssue } from './model'
import { clearLocal, download, encryptBackup, decryptBackup, packDemoSession, restoreDemoFiles } from './files'
import { Art, Badge, Back, Button, CheckField, Context, External, Field, FileField, FormActions, Link, Meta, Modal, Notice, PageTitle, Row, Tile, WalletIdentity } from './ui'
import { MakerLibrary, MakerEditor, PlayerBrowser, PublishedReleases, Player, PackStudio } from './animacraft'
import { Creation, CollectionDetail, stages } from './creation'
import { MySouls, SoulDetail, Wardrobe, Market, ItemDetail } from './soulidity'
import { Navbar } from './vendor/soulidity-navbar'
import { FlowBar } from './vendor/flow-bar'
import { ItemStart } from './item-start'
import { ItemProduct, ItemStudio, PackOffer, WardrobeSetup } from './equipment-ui'

import { equipmentSlots, isPaidPack, soulPackCompatible, soulPackPass } from './equipment'
import scenes from './journey-scenes.json'

const names = Object.entries(roles)
const defaultPath = '/ac/templates'
const initialSession = () => ({ ...initialState(), connected:false })
function readState() {
  const value = localStorage.getItem(STORAGE_KEY)
  if (!value) return initialSession()
  try {
    const s = JSON.parse(value)
    if (s.version === 1 && Array.isArray(s.requests)) return upgradeState(s)
  } catch {}
  return initialSession()
}
const currentPath = () => location.hash.slice(1).split('?')[0] || defaultPath
function enterJourney() {
  const url = new URL(location.href)
  const path = currentPath()
  const scene = scenes.find(scene => scene.id === url.searchParams.get('journey') && scene.route === path)
  const previewExample = scene?.id === '01-visitor' || /^\/so\/(soul|wardrobe)\/SOUL-DEMO-PREVIEW(?:\/|$)/.test(path)
  if (!scene && !previewExample) return
  const fresh = !localStorage.getItem(STORAGE_KEY)
  const state = readState()
  const addPreview = previewExample && !ownerAsset(state,'soul','SOUL-DEMO-PREVIEW')
  if (addPreview) {
    const source = initialState().souls[0]
    const listing = newSoul('SOUL-DEMO-PREVIEW', {
      name:'TINY Trail Scout',description:'A trail scout from the Neon Archive.',cover:source.cover,
      origin:source.origin,makerId:source.makerId,makerVersion:source.makerVersion,
      sourceCreator:source.sourceCreator,look:source.original,tracks:source.tracks,wardrobeDefinition:source.wardrobeDefinition,
    },'creator')
    for (const slot of equipmentSlots(listing.tracks,listing.wardrobeDefinition)) {
      if (slot.equipment) listing.equipment[slot.key] = 'none'
    }
    state.souls.push({ ...listing,price:14,marketRev:1,showcaseOpen:true })
  }
  if (!scene) {
    if (addPreview) localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return
  }
  if (fresh && scene.id === '16-content-reader') {
    ownerAsset(state,'soul','SOUL-WAYFINDER').accessPrices.character = { price:2, hours:24 }
  }
  state.role = scene.wallet
  state.connected = true
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  url.searchParams.delete('journey')
  history.replaceState(null,'',url)
}

function App() {
  const [state, setState] = useState(readState)
  const [route, setRoute] = useState(currentPath)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const timer = useRef(null)
  const nav = (path, replace = false) => {
    if (replace) history.replaceState(null, '', '#' + path)
    else if (currentPath() !== path) history.pushState(null, '', '#' + path)
    setRoute(path)
    setModal(null)
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    const onRoute = () => { setRoute(currentPath()); setModal(null); window.scrollTo(0, 0) }
    const onStorage = e => { if (e.key === STORAGE_KEY || e.key === null) setState(readState()) }
    window.addEventListener('hashchange', onRoute)
    window.addEventListener('popstate', onRoute)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('hashchange', onRoute)
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  useEffect(() => {
    const now = Date.now()
    const expiries = state.souls.flatMap(soul => soul.grants.map(grant => Date.parse(grant.expiry)))
      .filter(expiry => expiry > now)
    if (!expiries.length) return
    const timer = setTimeout(() => setState(readState()),Math.min(Math.min(...expiries) - now + 1,2147483647))
    return () => clearTimeout(timer)
  },[state])
  function flash(message) {
    setToast(message)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 4200)
  }
  function update(fn) {
    const next = readState()
    const result = fn(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setState(next)
    return result
  }
  function act(fn, success) {
    try { const result = update(fn); if (success) flash(success); return result } catch (e) { flash(e.message); return null }
  }
  function request({ onError, ...spec }) {
    if (!state.connected) { setModal('wallet'); return null }
    try {
      const r = update(s => {
        if (s.role !== state.role) throw new Error('The connected wallet changed. Review this action again.')
        return makeRequest(s,{ ...spec, returnTo:spec.returnTo || route })
      })
      nav('/request/' + r.id)
      return r
    } catch (error) {
      if (onError) onError(error.message)
      else flash(error.message)
      return null
    }
  }
  const [, brand, view, id, extra, detail] = route.split('/')
  const requestRecord = brand === 'request' ? state.requests.find(r => r.id === view) : null
  const isAC = brand === 'ac' || requestRecord?.returnTo?.startsWith('/ac')
  useEffect(() => { document.documentElement.dataset.theme = !isAC && state.visualTheme && state.visualTheme!=='auto' ? state.visualTheme : isAC ? 'animacraft' : 'soulidity' }, [isAC,state.visualTheme])
  const app = { state, route, nav, update, act, flash, request, readState, wallet: () => setModal('wallet') }
  const ac = {
    templates: id === 'releases' ? <PublishedReleases /> : <PlayerBrowser />, studio: <MakerLibrary />, maker: <MakerEditor key={id + extra} id={id} />, packs: <PackStudio key={id + '/' + extra + '/' + state.role} id={id} pinned={extra} />,
    player: <Player key={route} id={id} pinned={extra} initialPack={detail} targetId={route.split('/')[6]} />, slots:<SlotDirectory key={route} id={id} version={extra} partKey={detail}/>, items:(!id || ['public','character'].includes(id)) ? <ItemStart key={route} mode={id}/> : <ItemStudio key={route} id={id} pinned={extra} slotKey={detail} characterId={route.split('/')[6]} />, product:<ItemProduct key={id + '/' + state.role} id={id} />, pack:<PackOffer key={id + extra} id={id} targetId={extra} />, docs: <Resource page="ac-docs" />,
  }
  const so = {
    home: <Home />, person:<PersonalProfile id={id}/>, account:<AccountPage key={id+state.role+state.connected} tab={id}/>, market: <Market section={id} packId={extra} />, mine: <MySouls section={id} />, soul: <SoulDetail id={id} section={extra} packId={detail} />,
    wardrobe: <Wardrobe id={id} initialPack={extra} />, 'wardrobe-setup': <WardrobeSetup key={id + '/' + state.role} id={id} />, pack:<PackOffer key={id + extra} id={id} market targetId={extra} />, create: <Creation key={id + '/' + extra} kind={id} target={extra} />,
    collection: <CollectionDetail id={id} />, item: <ItemDetail id={id} />, community: id === 'worlds' ? <WorldProjects key={route + state.role} worldId={extra} action={detail}/> : id==='forum' && extra==='posts' ? <ForumPost key={route+state.role+state.connected} id={detail}/> : <CommunityFeed key={route} section={id==='forum'?(extra||''):undefined} resources={resources.community[2]} />,
    docs: <Resource page="so-docs" />, linked: id==='profile' ? (state.connected?<PersonalProfile id={state.role}/>:<AccountPage tab="profile"/>) : <Resource page={id} />,
  }
  let content = brand === 'ac' ? ac[view] : brand === 'so' ? so[view] : brand === 'request' ? <RequestPage key={view} record={requestRecord} /> : brand === 'requests' ? <Recovery /> : null
  if (!content) content = <main className="wrap narrow"><PageTitle title="Page unavailable" subtitle="Open a journey entry to continue." /><Button to={defaultPath}>Go to Templates</Button></main>
  return <Context.Provider value={app}>
    <a className="skip" href="#main-content" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
    <Header ac={isAC} onSettings={() => setModal('settings')} />
    <div id="main-content" key={brand === "so" && view === "market" ? "market" : state.role + "/" + state.connected} tabIndex={-1}>{content}</div>
    <Footer ac={isAC} />
    {toast && <div className="toast" role="status">{toast}</div>}
    {modal === 'wallet' && <Modal title="Demo wallet" label="Simulation only" onClose={() => setModal(null)}>
      <p className="muted">Switch between the sample roles. Each wallet has its own balance, assets, drafts and pending requests.</p>
      <div className="wallet-list">{names.map(([key, role]) => <button type="button" key={key} className={state.connected && state.role === key ? 'active' : ''} onClick={() => {
        act(s => { s.role = key; s.connected = true }, role.name + ' connected')
        setModal(null)
      }}><div><WalletIdentity role={key} /><small>{role.caption}</small></div><span>{currency(state.balances[key])}</span></button>)}</div>
      {state.connected && <FormActions><Button variant="outline" onClick={() => { act(s => { s.connected = false }, 'Demo wallet disconnected'); setModal(null) }}>Disconnect</Button></FormActions>}
    </Modal>}
    {modal === 'settings' && <Modal title="Journey controls" label="Prototype v1.4" onClose={() => setModal(null)}>
      <Notice>All balances, requests and content in this preview are browser-local simulations.</Notice>
      <div className="list"><Button variant="outline" to="/requests">Saved requests and recovery</Button><Button variant="outline" to="/so/linked/guide">Journey guide</Button>
      <Button variant="danger" onClick={() => setModal('reset')}><RotateCcw size={15} /> Reset demo</Button></div>
    </Modal>}
    {modal === 'reset' && <Modal title="Reset the demo?" onClose={() => setModal('settings')}>
      <p>This clears this preview’s saved creations, holdings, requests and uploaded local files in this browser.</p>
      <FormActions onBack={() => setModal('settings')} back="Keep demo"><Button variant="danger" onClick={async () => {
        try { await clearLocal(); localStorage.removeItem(STORAGE_KEY); setState(initialSession()); nav(defaultPath, true); flash('Demo reset') }
        catch (e) { flash(e.message) }
      }}>Reset demo</Button></FormActions>
    </Modal>}
  </Context.Provider>
}
function Header({ ac, onSettings }) {
  const { route, state, wallet } = React.useContext(Context)
  const menu = useRef(null)
  useEffect(() => { if (menu.current) menu.current.open = false }, [route])
  const walletControl = <button type="button" className={"wallet-button"+(!ac && state.connected?" wallet-compact":"")} title={state.connected?"Switch demo wallet":undefined} onClick={wallet}><Wallet size={15} /><span>{state.connected ? roles[state.role].name : 'Connect demo wallet'}</span></button>
  return <>
    {ac ? <header className="site-header"><div className="header-inner">
      <Link to="/ac/templates" className="brand"><span className="brand-mark" /><span><strong>Animacraft</strong><small>The Fully Onchain Character Maker &amp; Creator</small></span></Link>
      <nav className="top-links" aria-label="Animacraft sections">
        {[['Templates','/ac/templates'],['Creator Studio','/ac/studio'],['Docs','/ac/docs']].map(([label,path]) =>
          <Link key={path} to={path} className={route.startsWith(path) ? 'active' : ''}>{label}</Link>)}
      </nav>
      <Row className="header-actions">
        <Link className="brand-switch" to="/so/home">Soulidity <ArrowRight size={13} /></Link>
        {walletControl}
        <details className="header-menu mypage-menu" ref={menu}><summary>MyPage <ChevronDown size={12}/></summary><div className="header-pop">
          <Link to="/ac/studio">Creator Studio</Link><Link to="/ac/items">Item Studio</Link><Link to="/so/mine">My Souls</Link><Link to="/so/linked/profile">Social profile</Link>
          <Link to="/so/community">Community</Link><Link to="/so/market">Market</Link></div></details>
      </Row>
    </div></header> : <Navbar connected={state.connected} onConnectClick={wallet} actions={<>
      <Link className="brand-switch so-switch" to="/ac/templates">Animacraft <ArrowRight size={13}/></Link>
      {walletControl}<AccountMenu/>
    </>} />}
    <div className="demo-bar"><div><ShieldCheck size={14} /><strong>Interactive prototype</strong><span className="demo-caption">Simulated wallet · Browser-local state</span><Link to="/requests">Saved requests</Link><button type="button" onClick={onSettings}>Demo controls</button></div></div>
  </>
}
function Footer({ ac }) {
  return <footer className="footer"><div><strong>{ac ? 'Animacraft' : 'Soulidity'}</strong><span>Journey Preview · v1.4</span></div>
    <Row><Link to="/so/linked/guide">Demo guide</Link><Link to="/ac/templates">Animacraft</Link><Link to="/so/home">Soulidity</Link><Link to="/so/docs">Resources</Link></Row></footer>
}
function Home() {
  const paths = [
    ['Create Soul','Build a Soul from original artwork, a persona and founding memory.','/so/create/create',Sparkles],
    ['Import Soul','Map an existing character file and add Living Content.','/so/create/import',LibraryBig],
    ['Personal Join','Add a Soul layer to an NFT held by the current wallet.','/so/create/join',Layers],
    ['Create Collection','Launch an empty Collection or issue members in batches.','/so/create/collection',LayoutGrid],
    ['Animacraft','Create a Maker or complete a character in Player.','/ac/templates',Compass],
    ['My Souls','Find assets, current equipment, saved outfits and earnings.','/so/mine',Wallet],
  ]
  return <main className="wrap so-home">
    <section className="so-hero"><span className="eyebrow"><span className="dot"/> THE LIVING ASSET PROTOCOL</span>
      <h1>Redefine<br/><span>the Soul</span></h1>
      <p>Give your character a persistent identity, living content, and an appearance that can evolve with you.</p>
      <Row><Button size="lg" variant="landing" to="/so/market">Browse the Market <ArrowRight size={16} /></Button><Button size="lg" variant="outline" to="/so/create/create">Create a Soul</Button></Row>
    </section>
    <div className="home-stats">{[['4','Creation paths'],['7','Original render layers'],['4','Demo wallet roles'],['2','Connected products']].map(([count,label]) => <div key={label}><strong>{count}</strong><span>{label}</span></div>)}</div>
    <div className="home-paths">{paths.map(([title,subtitle,to,Icon]) => <Tile key={title} title={title} subtitle={subtitle} to={to} icon={Icon} />)}</div>
    <div className="related"><Link to="/so/community"><Users size={19}/> Community <ArrowRight size={16}/></Link><Link to="/so/docs"><BookOpen size={19}/> Documentation <ArrowRight size={16}/></Link></div>
  </main>
}
const resources = {
  equipment: ['Slots, styles and ownership','Follow an asset from its author to a Soul, its wardrobe or a wallet.', [
    ['Maker versions','The author defines the slots. Mint inherits that version and its included appearance.','/ac/maker/MAKER-TINY/composable'],
    ['Uploaded OC','The current holder can permanently enable a wardrobe and choose which slot specifications to share.','/so/mine'],
    ['Pack for one Soul','An unlocked slot and built-in style stay with the selected Soul. A separately numbered gift can return to its holder’s wallet.','/so/pack/PACK-SIGNAL'],
    ['Item with Style','One instance, one fixed Style. Preview, issue to a wallet or offer the instance for sale.','/ac/items'],
    ['Market and resale','Buy compatible equipment for a wallet or check the locked wardrobe contents of a listed Soul.','/so/market'],
  ]],
  'ac-docs': ['Animacraft Docs','Maker and Player guides', [
    ['Slots, styles and ownership','Compare included styles, Pack rights and portable Items.','/so/linked/equipment'],
    ['Creator Studio','Publish a Maker or an Item with Style.','/ac/studio'],
    ['Player','Review license, select styles and Complete an OC.','/ac/templates'],
    ['Packs','Create Packs for a published Maker.','/ac/packs/MAKER-TINY'],
  ]],
  'so-docs': ['Resources','Soulidity docs and product handoffs', [
    ['Wardrobe ownership','See which assets move with a Soul or wallet.','/so/linked/equipment'],['Creation','Prepare artwork and Living Content.','/so/create/create'],['Trading','Review a price, payment and delivery.','/so/market'],
    ['Desktop & integrations','Use external desktop and integrations entry points.','/so/linked/desktop'],['Journey guide','Walk the local demo paths.','/so/linked/guide'],
  ]],
  community: ['Community','Discover the characters and their creators', [
    ['TINY Archive Couriers · Collection','Browse the TINY Archive Couriers and open a member.','/so/collection/COLL-ARCHIVE'],
    ['Explore Souls','Browse Souls, Collections and Components.','/so/market'],['Social Profile','Read the profile handoff.','/so/linked/profile'],
  ]],
  guide: ['Journey guide','Run each branch in the same browser with the relevant wallet role.', [
    ['1 · Maker Creator','Publish a new Maker, then open it in Player.','/ac/studio'],
    ['2 · OC Owner','Switch in the wallet, Complete an OC, then follow the same Soul into My Souls.','/ac/templates'],
    ['3 · Wardrobe','Start with the sample TINY Starfarer or open your completed OC. Try body and gear separately, apply, name and save.','/so/wardrobe/SOUL-DEMO-TINY'],
    ['Uploaded Wayfinder','See the owner, buyer and wardrobe-setup entry on the same Soul detail.','/so/soul/SOUL-WAYFINDER'],
    ['Publish equipment','Open Composable Items or Item Studio, publish a Product and issue an independently owned Item.','/ac/items'],
    ['Paid Packs','Buy a compatible paid Pack for an existing Soul.','/so/market/packs'],
    ['4 · Creation branches','Use OC Owner for Create, Import and Collection. Switch to NFT Holder for Personal Join.','/so/home'],
    ['5 · Market Buyer','Use Market Buyer to try a purchase and use Saved requests to resume.','/so/market'],
    ['Role journeys','Walk the same ledger as an uploader, author, buyer or new owner.','/so/linked/roles'],
  ]],
  roles: ['Role journeys','Choose a goal and switch the demo wallet at the top of the page.', [
    ['Maker author','Start blank, upload layers, and define fixed Parts, Slots and defaults.','/ac/studio'],
    ['Uploaded Soul owner','Open the existing Wayfinder, delist or buy, and set up the same Soul.','/so/soul/SOUL-WAYFINDER'],
    ['Independent equipment author','Publish for a compatible Slot and issue an Item to a wallet.','/ac/items'],
    ['Pack author','Publish an exact compatible release with separate access and completion policies.','/ac/packs/MAKER-TINY'],
    ['Player','Open the pinned Maker, choose compatible styles, then Complete.','/ac/templates'],
    ['Pack buyer','Choose a compatible Soul you already own, buy a paid Pack for it, then open its wardrobe.','/so/market/packs'],
    ['Equipment buyer or seller','Inspect compatibility, price, custody and occupancy.','/so/market/components'],
    ['NFT or Collection owner','Use a distinct creation route and resume its own requests.','/so/home'],
  ]],
  desktop: ['Desktop & Integrations','Product handoff', [
    ['Sprite binding','Add a real sheet and valid config in the Soul Sprite tab, then set the active version.','/so/soul/SOUL-DEMO-TINY/sprite'],
  ]],
  profile: ['Social profile','Product handoff', [['My Souls','Review local holdings and role-specific activity.','/so/mine']]],
}
function Resource({ page }) {
  const [title, subtitle, cards] = resources[page] || resources['so-docs']
  const ac = page === 'ac-docs'
  return <main className="wrap"><PageTitle title={title} subtitle={subtitle} label={ac ? 'ANIMACRAFT' : 'SOULIDITY'} />
    {page === 'equipment' && <section className="panel stack"><h2>Moving an Item</h2><Meta rows={[
      ['Unequip','Keeps the instance in this Soul’s wardrobe. A required slot returns to its included default.'],
      ['Return to wallet','Removes a transferable instance from the wardrobe, even when worn. Its ID and Style stay the same.'],
      ['Sell Soul','The buyer gets the Pack rights, stored Items and current outfit. A worn Item counts once. Delist before changing the contents.'],
    ]}/><External to="./item-custody/index.html">View tested journeys and screenshots</External></section>}
    {(page === 'guide' || page === 'roles') && <External to="./journeys/index.html">Role journeys</External>}
    <div className="home-paths">{cards.map(([title,subtitle,to]) => <Tile key={title} title={title} subtitle={subtitle} to={to} icon={BookOpen} />)}</div>
    {page === 'roles' && <section className="panel stack">
      <h2>What can change</h2>
      <Meta rows={[
        ['Soul holder','Cancel a draft or try-on. Once enabled, Wardrobe is permanent. The holder can replace equipment, remove it and manage their own saved looks.'],
        ['Maker author','Publish a new release and define the Wardrobe Slots available to equipment authors.'],
        ['Equipment author','Pause and resume a Product. Archive permanently. These controls stop new issuance. Issued instances retain their Style and can still be worn and traded.'],
        ['Pack author','Pause and resume new Pack purchases. A wardrobe Pack pass follows its Soul.'],
        ['Soul seller and buyer','The purchased Soul appears in the buyer’s Owned list with its original artwork and identity.'],
        ['Component buyer','An independently owned Item can change wallets. Use the fixed Style on a compatible enabled slot.'],
      ]}/>
    </section>}
    <section className="panel stack"><h3>Official product handoff</h3><p className="muted">These links open the product in a new tab. Preview wallet state stays here. Desktop installation uses the product service.</p>
      <Row>{ac ? <External to="https://animacraft.soulidity.ai/#docs">Animacraft Docs</External> : <><External to="https://soulidity.ai/resources">Soulidity Resources</External><Link to="/so/community">Community</Link><External to="https://soulidity.ai/download">Desktop download</External></>}</Row></section>
  </main>
}
function resultLinks(record, state) {
  const r = record.results
  const packId = record.returnTo?.match(/^\/ac\/player\/[^/]+\/v\d+\/([^/]+)$/)?.[1]
    || record.returnTo?.match(/^\/so\/soul\/[^/]+\/[^/]+\/([^/]+)$/)?.[1]
  const pack = packId && state.packs.find(candidate => candidate.id === packId)
  const soul = ownerAsset(state,'soul',r.soulId || (record.payload.type === 'soul' && r.assetId))
  const canContinue = pack && isPaidPack(pack) && (soulPackPass(soul,pack.id) || pack.status === 'Published' && !pack.offerPaused)
    && state.connected && soul?.owner === state.role && soul.price == null && soulPackCompatible(pack,soul)
  const packLinks = canContinue ? [['Continue to Pack offer','/so/pack/' + pack.id + '/' + soul.id]] : []
  if (r.productId) return [...(r.assetId ? [['Open issued Item','/so/item/' + r.assetId],['Wallet Components','/so/mine/components']] : []),
    ['Open Item Product','/ac/product/' + r.productId],['Return to original page',record.returnTo]]
  if (record.kind === 'packAccess' && r.soulId) {
    return [...(isPaidPack(state.packs.find(p=>p.id===r.heldPackId)) ? [['Open Pack Maker','/ac/player/'+record.payload.makerId+'/v'+record.payload.makerVersion+'/'+r.heldPackId+'/'+r.soulId]] : []),['Open Soul wardrobe','/so/wardrobe/' + r.soulId + '/' + r.heldPackId],['View Pack offer','/so/pack/' + r.heldPackId + '/' + r.soulId]]
  }
  if (r.heldPackId || r.managedPackId) {
    const playerPurchase = record.kind === 'packAccess' && record.returnTo?.startsWith('/ac/player/')
    return [[playerPurchase ? 'Return to V' + record.payload.makerVersion + ' Player' : 'Return to original page',record.returnTo],
      ['Open Pack release','/so/pack/' + (r.heldPackId || r.managedPackId)],['My Pack access','/so/mine/packs']]
  }
  if (record.kind === 'moveWardrobeItem' && r.soulId) return [['Open Wardrobe',(record.returnTo?.startsWith('/so/soul/') ? '/so/soul/'+r.soulId+'/wardrobe/' : '/so/wardrobe/'+r.soulId+'/')+r.movedItemId],['Wallet Components','/so/mine/components']]
  if (record.kind === 'enableWardrobe' && r.soulId) return [['Open Wardrobe','/so/soul/' + r.soulId + '/wardrobe'+(['wallet','stored'].includes(record.payload.inventoryView)?'/'+record.payload.inventoryView:'')],['View same Soul','/so/soul/' + r.soulId]]
  if (record.kind === 'activateWardrobeMaker' && r.makerId) return [['Open Item Studio','/ac/items/' + r.makerId + '/v' + r.version],['View same Soul','/so/soul/' + r.soulId],['Return to Wardrobe',record.returnTo]]
  if (r.packId) return [['Open Pack release','/ac/pack/' + r.packId],['Open Packs','/ac/packs/' + record.payload.makerId],['Creator Studio','/ac/studio']]
  if (record.kind==='makerLifecycle') return [['Manage Maker','/ac/maker/'+r.makerId+'/manage'],['Creator Studio','/ac/studio']]
  if (r.makerId) return [['Open in Player','/ac/player/' + r.makerId + (r.version ? '/v' + r.version : '')],['Manage Maker','/ac/maker/' + r.makerId]]
  if (r.collectionId) return [['View Collection','/so/collection/' + r.collectionId],['My Souls','/so/mine/collections'], ...(r.soulId ? [['View member Soul','/so/soul/' + r.soulId]] : [])]
  if (r.soulId) {
    if (record.kind === 'buyContent') return [['Read unlocked content',record.returnTo],['Return to original page',record.returnTo],['View Soul','/so/soul/' + r.soulId]]
    if (record.kind === 'grant' && record.payload.scopes.includes('append-memory')) return [['Open Memory','/so/soul/' + r.soulId + '/memory'],['Return to original page',record.returnTo]]
    if (record.kind === 'memory') return [['Open Memory','/so/soul/' + r.soulId + '/memory'],['Return to original page',record.returnTo]]
    if (record.kind === 'complete') {
      return [
        ...packLinks,
        ['Open in Soulidity','/so/soul/' + r.soulId],['My Souls','/so/mine'],
        ['Return to Player',record.returnTo],['Back to Maker','/ac/maker/' + record.payload.makerId],
      ]
    }
    return [['View Soul','/so/soul/' + r.soulId],...(record.payload.uploadedWardrobe ? [['Open Wardrobe','/so/wardrobe/' + r.soulId]] : []),['My Souls','/so/mine'],['Return to original page',record.returnTo]]
  }
  if (record.payload.wardrobeIntent && ['delist','buy'].includes(record.kind) && r.assetId) {
    const soul = state.souls.find(s => s.id === r.assetId)
    if (soul && soul.owner === record.actor && soul.price == null && ['enabled','upload','release'].includes(wardrobeSetupPolicy(state,soul).mode)) return [
      [soul.original ? 'Open Wardrobe' : 'Continue wardrobe setup',record.payload.fitting ? '/so/soul/'+soul.id+'/wardrobe/'+record.id : (soul.original ? '/so/wardrobe/' : '/so/wardrobe-setup/') + soul.id],
      ['Manage Soul','/so/soul/' + soul.id],['My Souls','/so/mine']]
  }
  if (record.kind === 'buy' && r.delivery === 'soul') return [...packLinks,['Manage Soul','/so/soul/' + r.assetId],['My Souls','/so/mine'],...(r.wardrobeDelivery ? [['Open Wardrobe','/so/wardrobe/' + r.assetId]] : [])]
  if (r.assetId) return [...packLinks,['View ' + (r.delivery === 'collection' ? 'Collection Right' : 'asset'), '/so/' + (record.payload.type === 'collection' ? 'collection' : record.payload.type) + '/' + r.assetId], ['My Souls','/so/mine']]
  return [['Return to original page',record.returnTo]]
}
export function RecoveryBackup({ record }) {
  const app = React.useContext(Context)
  const [pass, setPass] = useState('')
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [portable, setPortable] = useState(false)
  const [restoring, setRestoring] = useState(null)
  async function run(fn) {
    setBusy(true)
    try { await fn() } catch (e) { app.flash(e.message) } finally { setBusy(false) }
  }
  return <details className="backup"><summary>Encrypted backup and recovery</summary>
    <p className="muted">Export the original request and receipts. For a fresh browser, optionally include the encrypted demo ledger and local attachments for all demo roles.</p>
    <Field label="Backup passphrase" value={pass} onChange={setPass} type="password" autoComplete="off" hint="At least 8 characters" />
    {record && <CheckField label="Include demo ledger for a fresh browser" checked={portable} onChange={setPortable} />}
    {record && <Button variant="outline" disabled={busy || pass.length < 8} onClick={() => run(async () => {
      const data = portable ? { request:record, ...await packDemoSession(app.state) } : { request:record }
      download(record.id + '.demo-recovery.json', await encryptBackup(data,pass))
      app.flash('Encrypted demo recovery downloaded.')
    })}>Download encrypted recovery</Button>}
    <FileField label="Select encrypted recovery" accept=".json" onFile={f => { if (f.size > 30 * 1024 * 1024) throw new Error('Backup exceeds 30 MB.'); setFile(f) }} current={file?.name} />
    <Button variant="outline" disabled={busy || !file || pass.length < 8} onClick={() => run(async () => {
      const data = await decryptBackup(await file.text(),pass)
      const { request,state } = data
      if (!app.state.connected || request?.actor !== app.state.role) throw new Error('Connect the preparing demo wallet.')
      const same = r => r.id === request.id && r.actor === request.actor && r.createdAt === request.createdAt
      const saved = app.state.requests.find(same)
      if (saved) return app.nav('/request/' + saved.id)
      const fresh = !app.state.people && !app.state.worlds && !app.state.forumProfiles && app.state.seq === 100 && !Object.keys(app.state.drafts).length && !Object.keys(app.state.players).length
      if (!fresh || state?.version !== 1 || !Array.isArray(state.requests) || !state.requests.some(same)) throw new Error('Open this backup on the original ledger or include the demo ledger and open it in a fresh browser.')
      setRestoring(data)
    })}>Restore original request</Button>
    {restoring && <Modal title="Restore this demo session?" onClose={() => setRestoring(null)}>
      <p>Bring the encrypted ledger and local attachments into this fresh browser. The original request keeps its ID, confirmed phases and signed reference.</p>
      <FormActions onBack={() => setRestoring(null)} back="Cancel"><Button disabled={busy} onClick={() => run(async () => {
        await restoreDemoFiles(restoring.files)
        app.update(s => {
          if (s.people || s.worlds || s.forumProfiles || s.seq !== 100 || Object.keys(s.drafts).length || Object.keys(s.players).length) throw new Error('This browser now has demo work. Use a fresh browser profile.')
          Object.assign(s,restoring.state,{ role:s.role, connected:true })
        })
        app.nav('/request/' + restoring.request.id)
      })}>Restore encrypted session</Button></FormActions>
    </Modal>}
  </details>
}
function RequestPage({ record: r }) {
  const app = React.useContext(Context)
  const [outcome, setOutcome] = useState('confirm')
  const [queried, setQueried] = useState(false)
  const [confirm, setConfirm] = useState('')
  useEffect(() => { setOutcome('confirm'); setQueried(false); setConfirm('') }, [r?.id])
  if (!r) return <main className="wrap narrow"><PageTitle title="Saved request unavailable" /><Button to="/requests">Saved requests</Button></main>
  const canAct = app.state.connected && app.state.role === r.actor
  if (!canAct) return <main className="wrap narrow">
    <PageTitle title="Saved request"/>
    <Notice variant="warning"><button className="text-button" onClick={app.wallet}>Switch to the preparing demo wallet</button> to continue.</Notice>
    <Button variant="outline" to="/requests">Saved requests</Button>
  </main>
  const final = r.status === 'complete'
  const soulPurchase = r.kind === 'buy' && r.payload.type === 'soul'
  const soulListing = r.payload.type === 'soul' && ['list','reprice','delist'].includes(r.kind)
  const soulTrade = soulListing || soulPurchase
  const step = r.phases[r.cursor]
  const p = r.payload
  const product = p.productId && app.state.products.find(row => row.id === p.productId)
  const labels = {
    review: step?.title, cancelled: 'Review cancelled', rejected: 'Signature declined', unknown: 'Result unknown',
    failed: 'Confirmed failure', archived: 'Request archived', complete: 'Confirmed',
  }
  const command = cmd => {
    const next = app.act(s => advance(s, r.id, cmd))
    if (next && next.id !== r.id) app.nav('/request/' + next.id)
    if (cmd === 'query' && next) setQueried(true)
    if (cmd === 'resume' && next?.status === 'unknown') app.flash('The original signature is still pending. Query it to recover the receipt.')
    if (['confirm','resume','query'].includes(cmd)) setOutcome('confirm')
  }
  const links = final ? resultLinks(r,app.state) : []
  const flow = stages[r.kind]
  const staleListing = r.status === 'failed' && r.errorCode === 'STALE_EQUIPMENT_QUOTE'
  const staleQuote = !final && !['archived','unknown'].includes(r.status) && requestQuoteIssue(app.state,r)
  const currentAsset = staleQuote && r.kind === 'buy' && ownerAsset(app.state,p.type,p.id)
  const issuedTo = final && r.kind === 'issueItem' && roles[p.recipient]?.name
  const currentPack = staleQuote && r.kind === 'packAccess' && app.state.packs.find(pack => pack.id === p.packId)
  return <>{flow && <FlowBar steps={flow.map(label => ({label}))} currentStep={flow.length - (final ? 1 : 2)} className="product-flow" />}<main className="wrap narrow request-page">
    <Back to={r.returnTo}>Return to original page</Back>
    <PageTitle title={final ? r.title + ' · Success' : r.title} label={final ? 'RECEIPT' : 'WALLET REVIEW'} subtitle={roles[r.actor].name} />
    <section className="panel stack">
      <Row><Badge color={final ? 'success' : r.status === 'unknown' ? 'gold' : 'purple'}>{labels[r.status]}</Badge><span className="muted">{r.cursor} of {r.phases.length} confirmed</span></Row>
      {!soulTrade && (p.soulName || p.name) && <h2>{p.soulName || p.name}</h2>}
      {soulPurchase ? <SoulSaleSummary
        presentation={final ? r.results.assetSnapshot || p.assetSnapshot : p.assetSnapshot}
        name={p.name} price={p.price} split={p.split} seller={p.seller}
        delivery={final ? r.results.wardrobeDelivery || p.wardrobeDelivery : p.wardrobeDelivery} historical={final}/>
        : soulListing ? <SoulSellerSummary presentation={p.assetSnapshot} delivery={p.wardrobeDelivery} name={p.name} seller={p.seller} historical={final}>
          {r.kind !== 'delist' && <Meta rows={[[ 'Listing price',currency(p.price) ]]}/>}
          <SoulSellerCosts split={p.split} earnings={p.sellerEarnings} action={r.kind} fee={r.phases[0].amount} confirmed={final}/>
        </SoulSellerSummary> : <WardrobeDeliveryDetails delivery={p.wardrobeDelivery} presentation={p.assetSnapshot}/>}

      <details className="preview-detail"><summary>Object and request details</summary><div className="stack compact">
      <Meta rows={[[ 'Request',r.id ],...(p.id ? [['Object ID',p.id]] : []),...(p.soulId ? [['Target Soul ID',p.soulId]] : []),...(p.equipmentRevision != null ? [['Reviewed equipment revision',p.equipmentRevision]] : [])]} />
      {r.results.soulId && <Meta rows={[[ 'Soul ID', <code data-testid="result-soul">{r.results.soulId}</code> ], ['OC ID', app.state.souls.find(a => a.id === r.results.soulId)?.ocId || '—']]} />}
      {r.results.collectionId && <Meta rows={[[ 'Collection ID',r.results.collectionId ],
        ...(r.kind === 'collection' && p.members?.length ? [
          ['Completed member batches',(r.results.members || []).length + ' of ' + p.members.length],
          ['Remaining members',p.members.slice(r.results.members?.length || 0).map(m => m.name).join(', ') || '—'],
        ] : [])]} />}
      {!!r.results.members?.length && <div className="stack"><strong>Issued members</strong>
        {r.results.members.map((id,index) => <Link key={id} to={'/so/soul/' + id}>{p.members?.[index]?.name || 'Member'} · {id}</Link>)}
      </div>}
      {r.results.assetId && <Meta rows={[[ 'Delivered asset', r.results.assetId ], ['Asset type', r.results.delivery || p.type ]]} />}
      {r.results.makerId && <Meta rows={[[ 'Maker ID', r.results.makerId ], ['Published version', r.results.version ]]} />}
      {r.results.packId && <Meta rows={[[ 'Pack', r.results.packId ]]} />}
      {r.results.passId && <Meta rows={[[ 'Pack access pass',r.results.passId ],['Pack release',r.results.heldPackId],...(r.results.giftItemId ? [['Portable Item delivered',r.results.giftItemId+' · '+r.results.giftStyle]] : []),[r.results.soulId ? 'Bound Soul' : 'Original payer',r.results.soulId || roles[r.actor].name]]} />}
      {r.results.movedItemId && <Meta rows={[[ 'Item',r.results.movedItemId ],['Location',p.direction === 'store' ? 'Soul wardrobe' : 'Wallet Components']]} />}
      {r.results.productId && <Meta rows={[[ 'Item Product',r.results.productId ],...(issuedTo ? [['Issued to',issuedTo]] : [])]} />}
      {p.nftId && <Meta rows={[[ 'Original NFT',p.nftId ]]}/>}
      {product && <Meta rows={[[ 'Item Product',p.productId ],['Maker release',product.makerId + ' · V' + product.makerVersion],['Reviewed revision',p.productRevision]]}/>}
      {r.kind === 'packAccess' && <Meta rows={[[ 'Pack release',p.packId ],...(p.makerId ? [['Maker release',p.makerId + ' · V' + p.makerVersion]] : [])]}/>}
      </div></details>
      {issuedTo && p.recipient !== r.actor && <Notice>Connect {issuedTo} in My Souls → Components to open the delivered Item from that wallet. This receipt remains with {roles[r.actor].name}.</Notice>}
      {p.split && !soulTrade && <Meta rows={Object.entries(p.split).map(([key,val]) => [{price:r.kind === 'buy' ? 'Buyer pays' : 'Asking price',seller:'Sale proceeds',creator:'Soul creator royalty',source:'Maker royalty',collection:'Collection royalty',protocol:'Protocol fee'}[key] || key, currency(val)])} />}
      {staleQuote && <Notice variant="warning">{staleQuote} This phase has no confirmed payment. {currentAsset?.price != null && 'Current price: ' + currency(currentAsset.price) + '.'}{currentPack?.offerPaused && ' New claims are paused.'}</Notice>}
      {r.error && r.error !== staleQuote && <Notice variant="warning">{r.error}</Notice>}
      {!final && r.status !== 'archived' && <>
        {r.kind === 'enableWardrobe' && <Notice variant="warning">This confirms permanent Wardrobe access for the current Soul. The owner can still change its equipped items.</Notice>}
        {p.uploadedWardrobe && <Notice variant="warning">Confirming issuance permanently enables Wardrobe for this Soul. Current selections remain editable by the owner.</Notice>}
        <Meta rows={[[ 'Current phase', step?.title ], ['Fee / payment', currency(step?.amount || 0)], ['Wallet balance', currency(app.state.balances[r.actor])]]} />
        {product && <Meta rows={[[ 'Target Part',product.slot],...(p.recipient ? [['Recipient',roles[p.recipient]?.name || p.recipient]] : [])]}/>}
        {r.kind === 'complete' && <div className="inline-item request-oc"><Art src={p.cover} alt="Reviewed OC artwork"/><span><strong>{p.name}</strong><small>{p.makerId} · V{p.makerVersion}</small></span></div>}
        {r.kind === 'memory' && <details open><summary>Memory to append</summary><pre>{p.text}</pre></details>}
        {r.kind === 'packAccess' && <Meta rows={[[ 'Payment type',p.soulId ? 'One-time Pack purchase for this Soul' : 'Player production access'],...(p.soulId ? [['Target Soul',p.soulName || 'Selected Soul']] : [])]}/>}
        {r.kind === 'packAccess' && p.soulId && <Notice>The pass stays with this Soul when it is sold. Use its wardrobe to select Pack styles.</Notice>}
        {p.scope && <Meta rows={[[ 'Content scope',p.scope ],...(r.kind === 'buyContent' ? [['Duration',p.hours ? p.hours + ' hours' : 'No expiry']] : [])]}/>}
        {p.scopes && <Meta rows={[[ 'Scopes',p.scopes.join(', ') ],...(p.address ? [['Wallet',p.address],['Expiry',p.expiry || 'No expiry']] : [])]}/>}
        {!!p.packQuote?.length && <Meta rows={p.packQuote.map(row => [row.name,currency(row.amount)])} />}
        {p.changes?.length > 0 && <Meta rows={p.changes.map(change => ['Slot update ' + (p.changes.indexOf(change) + 1),change])} />}
        {p.remove?.length > 0 && <Notice variant="warning">Equipment to be removed on listing: {p.remove.join(', ')}. Standalone Items return to the seller’s inventory.</Notice>}
      </>}
        {r.status === 'review' && !staleQuote && <>
          <details className="preview-detail"><summary>Preview response controls</summary>
          <Field label="Simulated wallet response" value={outcome} onChange={setOutcome} options={[
            ['confirm','Approve and confirm'],['rejected','Decline signature'],['unknown','Sign · result unknown'],['failed','Simulate confirmed failure'],
          ]} />
          </details>
          <FormActions onBack={() => command('cancelled')} back="Cancel review"><Button onClick={() => command(outcome)}>Approve and continue</Button></FormActions>
        </>}
        {(staleListing || staleQuote) && <Button onClick={() => {
          command('archive')
          app.nav(r.returnTo)
        }}>{staleListing ? 'Refresh listing review' : 'Review updated quote'}</Button>}
        {!staleListing && !staleQuote && ['cancelled','rejected','unknown','failed'].includes(r.status) && <>
          <Notice variant={r.status === 'unknown' ? 'warning' : 'info'}>{r.status === 'unknown'
            ? 'This signed request is pending readback. Query this exact request to recover its receipt.'
            : 'Your review is saved. Confirmed phases stay recorded and will be skipped when you resume.'}</Notice>
          {r.signed && <p>Original signed reference <code>{r.signed}</code></p>}
          <Row><Button onClick={() => command('query')}>Query original transaction</Button>
            <Button variant="outline" onClick={() => command('resume')}>{r.status === 'unknown' ? 'Retry same request' : 'Resume original request'}</Button></Row>
          {queried && <small role="status">Queried {r.id}. {r.cursor} phase(s) confirmed.</small>}
          <Row><Button variant="ghost" onClick={() => setConfirm('archive')}>Stop retrying request</Button>
            {r.kind.toLowerCase().includes('loadout') && <Button variant="ghost" onClick={() => setConfirm('rebase')}>Rebase on current library</Button>}</Row>
        </>}
      {final && <Row>{links.map(([label, path], i) => <Button key={label} to={path} variant={i ? 'outline' : 'primary'}>{label} <ArrowRight size={14}/></Button>)}</Row>}
      <details><summary>Review phases and receipts</summary><ol className="phases">{r.phases.map((p,i) => <li key={i}><span>{p.title}</span><code>{r.receipts[i]?.ref || 'Pending'}</code><span>{currency(p.amount)}</span></li>)}</ol></details>
      <RecoveryBackup record={r} />
    </section>
    {confirm && <Modal title={confirm === 'archive' ? 'Stop retrying this request?' : 'Rebase this library request?'} onClose={() => setConfirm('')}>
      <p>Confirmed phases remain recorded. A signed unknown request must be queried first.</p>
      <FormActions onBack={() => setConfirm('')} back="Keep request"><Button onClick={() => { command(confirm); setConfirm('') }}>Confirm {confirm === 'archive' ? 'stop retrying' : 'rebase'}</Button></FormActions>
    </Modal>}
  </main></>
}
function Recovery() {
  const app = React.useContext(Context)
  const records = app.state.connected ? app.state.requests.filter(r => r.actor === app.state.role) : []
  return <main className="wrap narrow"><PageTitle title="Saved requests" label="SIMULATED WALLET" subtitle="Find the original request by wallet role and resume its current phase." action={<Button variant="outline" onClick={app.wallet}><Wallet size={15}/> Switch wallet</Button>} />
    <section className="panel stack">{records.length ? records.map(r => <Link className="request-row" to={'/request/' + r.id} key={r.id}><span><strong>{r.title}</strong><small>{r.id} · {r.cursor}/{r.phases.length} confirmed</small></span><Badge color={r.status === 'complete' ? 'success' : 'purple'}>{r.status}</Badge></Link>) : <Notice>No saved requests for this wallet.</Notice>}
      <RecoveryBackup /></section></main>
}
enterJourney()
createRoot(document.getElementById('root')).render(<App />)
