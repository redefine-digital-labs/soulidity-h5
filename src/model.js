import { releaseStatus,transitionMaker } from './maker-lifecycle.js'
import { issueProductInstance, pinLegacyItemStyles, validSupplyCap } from './item-issuance.js'
import { mintOffer, mintOfferIssue } from './mint-offer.js'
import { canAuthorSlot, slotCatalogData } from './slot-spec.js'
import { packGiftIssue, packGiftProduct, packGiftReceipt } from './pack-contents.js'
import { soulSaleSnapshot } from './soul-sale-snapshot.js'
import { hasDeclaredSlots, definitionErrors, equipmentSlots, isSlot, isPaidPack, itemCompatibility, legacyRevocationIssue, makerAccess, makerRelease, makerWardrobeLocked, packCompletionQuote, packDraftErrors, packIdFor, packItemKey, packOwned, packStyles, packUsableOnSoul, partOf, publicStyle, selectionExcluded, soulPackCompatible, soulPackPass, sourceMatches, starterSelection, syncMakerWardrobeDraft, wardrobeSetupPolicy, wardrobeDefinition } from './equipment.js'
import { ocSamples } from './samples.js'

export const STORAGE_KEY = 'ac-so-journey-v1'
export const roles = {
  creator: { name: 'Maker Creator', address: '0x' + 'ca'.repeat(32), caption: 'Publishes Makers and Packs' },
  player: { name: 'OC Owner', address: '0x' + 'a1'.repeat(32), caption: 'Player Complete, direct creation, Import and Collection' },
  nft: { name: 'NFT Holder', address: '0x' + 'b2'.repeat(32), caption: 'Holds TINY Starfarer Original for Personal Join' },
  buyer: { name: 'Market Buyer', address: '0x' + 'd4'.repeat(32), caption: 'Purchases Souls, Components and Collection Rights' },
}
export const pathNames = {
  create: 'Create Soul', import: 'Import Soul', join: 'Personal Join', collection: 'Create Collection',
  member: 'Add Collection member', complete: 'Player Complete',
}
export const ART = {
  a: './assets/oc/oc-look-a.png', b: './assets/oc/oc-look-b.png',
  c: './assets/oc/oc-look-c.png', way: './assets/oc/oc-wayfinder.png',
}
export const slots = ['background', 'body', 'face', 'mouth', 'eye', 'hair', 'gear']
export const basicLook = { background: 'default', body: 'a', face: 'default', mouth: 'default', eye: 'default', hair: 'default', gear: 'a' }
export const lookB = { ...basicLook, body: 'b', gear: 'b' }
export const names = {
  background: { default: 'Neon Archive' }, body: { a: 'Archive Courier A', b: 'Arctic Vanguard B', c: 'Archive Armor C' },
  face: { default: 'Starfarer face' }, mouth: { default: 'Composed' }, eye: { default: 'Bright teal' },
  hair: { default: 'Split fringe' }, gear: { a: 'Archive Visor A', b: 'Phantom Scope B', c: 'Expedition Gear C' },
}
export const originalNft = { id: 'NFT-STARFARER-001', name: 'TINY Starfarer Original', owner: 'nft', cover: ART.a }
export const itemSeeds = [
  { id: 'ITEM-BODY-B', kind: 'item', makerId:'MAKER-TINY', makerVersion:1, name: 'Arctic Vanguard B', type: 'Base Item', slot: 'body', style: 'b', cover: './assets/layers/body-b.png', owner: 'creator', creator: 'creator', price: 3.5, marketRev: 1 },
  { id: 'ITEM-GEAR-C', kind: 'item', makerId:'MAKER-TINY', makerVersion:1, name: 'Expedition Gear C', type: 'External Item', slot: 'gear', style: 'c', cover: './assets/layers/gear-c.png', owner: 'creator', creator: 'creator', price: 2.5, marketRev: 1, packId: 'PACK-ARCHIVE' },
]
const subjectPrefix = { maker: 'MAKER', soul: 'SOUL', collection: 'COLL', pack: 'PACK', loadout: 'LOOK', sprite: 'SPRITE', grant: 'GRANT', request: 'REQ' }
const clone = structuredClone
const retiredApproval = kind => kind === 'itemAdmission' || kind === 'admitPack'
const retiredApprovalMessage = 'Published wardrobe slots accept compatible third-party equipment directly.'
export function idFor(state, kind) {
  state.seq += 1
  return `${subjectPrefix[kind] || kind.toUpperCase()}-${String(state.seq).padStart(5, '0')}`
}
export function itemLayer(slot, key) {
  if (!key || key === 'none') return null
  return key === 'default' ? `./assets/layers/base-${slot}.png` : `./assets/layers/${slot}-${key}.png`
}
export function defaultParts() {
  return slots.map(key => ({
    key, name: key[0].toUpperCase() + key.slice(1), required: !['body','gear'].includes(key), visible: true,
    items: Object.entries(names[key]).map(([id, name]) => ({
      id, name, description: '', styles: [{ id: 'default', name: 'Default', asset: itemLayer(key, id), x: 0, y: 0, scale: 1, rotation: 0, opacity: 100, blend: 'source-over', visible: true, condition: '' }],
    })),
  }))
}
export function makerDraft(id, name, width = 800, height = 800, starter = 'Character starter') {
  const tiny = starter === 'TINY example'
  const skeleton = [['background','Background'],['back-hair','Back Hair'],['skin-base','Skin & Base'],['outfit','Outfit'],['eyes','Eyes'],['mouth','Mouth'],['front-hair','Front Hair'],['accessory','Accessory']]
  const parts = starter === 'Blank canvas' ? [] : skeleton.map(([key,name]) => ({
    key,name,required:['skin-base','eyes'].includes(key),visible:true,wardrobeMode:'FIXED',capacity:1,defaultItem:key+'-default',
    items:[{id:key+'-default',name:'Default',description:'',styles:[{id:'default',name:'Default',asset:'',visible:true}]}]
  }))
  return {
    id, name, width, height, description: tiny ? 'Make your own archive courier in the Neon Archive.' : '', world: tiny ? 'Neon Archive' : '', tags: tiny ? 'oc, archive' : '',
    license: 'Personal use', parts: !tiny ? parts : defaultParts().map(part => ({...part,wardrobeMode:['body','gear'].includes(part.key) ? 'SLOT' : 'FIXED',capacity:1,defaultItem:part.items[0]?.id})),
    colors: [{ id: 'default', name: 'Original', value: '#77c7c2' }], rules: [],
    composable: tiny, explicitEquipment: true, itemAssetization: tiny, accessFee: 0, completeFee: 0, royalty: 5, sourceRoyalty: 2, resaleRoyalty: 5,
    persona: tiny ? 'Curious, composed and warm. Preserve the authorship and context of every story.' : '',
    memory: tiny ? 'First expedition through the Neon Archive.' : '', draftAt: null,
  }
}
const signalStyle={id:'amber',label:'Amber signal',slot:'back-signal',asset:'./assets/wardrobe-demo/signal-amber.png'}
const signalProduct={id:'PRODUCT-SIGNAL',name:'Signal beacon',type:'External Item',author:'creator',controller:'creator',status:'Active',revision:1,issued:0,supplyCap:100,
  makerId:'MAKER-TINY',makerVersion:1,slot:'back-signal',styles:[{id:'teal',name:'Teal signal',visible:true,asset:'./assets/wardrobe-demo/signal-teal.png'}]}
const signalPack={
  gift:{productId:signalProduct.id,styleId:'teal'},
  id:'PACK-SIGNAL', name:'Signal Back Pack', makerId:'MAKER-TINY', makerVersion:1, creator:'creator',
  price:5, accessKind:'PAID', status:'Published', slots:['back-signal'], styles:[signalStyle],
  description:'Adds a Back slot and an amber signal layer to the selected TINY V1 Soul.',
  extensionPart:{key:'back-signal',name:'Back signal',packId:'PACK-SIGNAL',wardrobeMode:'SLOT',capacity:1,visible:true,required:false,
    items:[{id:'signal-reference',name:'Signal reference',styles:[{id:'default',visible:true,asset:signalStyle.asset}]}]},
}

export function initialState() {
  const starter = makerDraft('MAKER-TINY', 'TINY man', 800, 800, 'TINY example')
  starter.packSlotReservations = [clone(signalPack.extensionPart)]
  const sample = newSoul('SOUL-DEMO-TINY', {
    name: 'TINY Starfarer', description: 'An archive courier from the Neon Archive.', cover: ART.a,
    origin: 'Animacraft', ocId: 'OC-DEMO-TINY', makerId: starter.id, makerVersion: 1, creator: 'player',
    sourceCreator: 'creator', royalty: 5, sourceRoyalty: 2, world: 'Neon Archive', look: basicLook, tracks:starter.parts, wardrobeDefinition:wardrobeDefinition(starter),
    ...ocSamples[0], tags: 'oc, archive',
  }, 'player')
  const other = newSoul('SOUL-WAYFINDER', {
    name: 'TINY Wayfinder', cover: ART.way, description: 'A route-finding companion in the Neon Archive.',
    origin: 'Direct create', world: 'Neon Archive', royalty: 5, collectionId:'COLL-ARCHIVE', collectionRoyalty:5, creator: 'creator', tags: 'oc, archive', ...ocSamples[1],
  }, 'creator')
  other.price = 12
  other.marketRev = 1
  return {
    version: 1, seq: 100, role: 'creator', connected: true,
    makers: [{ id: starter.id, owner: 'creator', status: 'Published', draft: clone(starter), versions: [{ number: 1, data: starter, at: '2026-10-30T12:00:00Z' }], history: [] }],
    packs: [{ id: 'PACK-ARCHIVE', name: 'Archive Expedition Pack', makerId: starter.id, makerVersion:1, creator: 'creator', price: 4, slots: ['gear'], edition: 'c', description: 'Expedition Gear C for the TINY wardrobe.', status: 'Published' },clone(signalPack)],
    souls: [sample, other], items: itemSeeds.map(item => ({...item,styleId:'default',styleName:'Default',styles:[{id:'default',name:'Default',asset:item.cover}]})),
    collections: [{ id: 'COLL-ARCHIVE', name: 'TINY Archive Couriers', cover: ART.way, description: 'Archive couriers of the Neon Archive.', capacity: 6, floor: 4, royalty: 5,
      owner: 'creator', creator: 'creator', tradable: true, price: 18, marketRev: 1, members: [other.id] }],
    products: [clone(signalProduct)], packUsage: {}, requests: [], players: {}, drafts: {}, balances: { creator: 100, player: 100, nft: 100, buyer: 100 }, revenue: {}, activities: [], bookmarks: {}, entitlements: {}, withdrawals: {},
  }
}
export function newSoul(id, p, owner) {
  const look = p.look ? clone(p.look) : null
  return {
    ...clone(p), id, stateId: 'STATE-' + id.slice(5), ocId: p.ocId || 'OC-' + id.slice(5),
    owner, creator: p.creator || owner, epoch: 0, price: null, marketRev: 0,
    original: look, equipment: look && clone(look), revision: 1, equippedItems: {}, equippedStyles: p.styleRefs || {}, equippedTints: {}, attachedPacks: clone(p.attachedPacks || []),
    packPasses: {}, showcaseOpen: false, loadouts: [], libraryRevision: 0, sprites: [], activeSprite: null,
    memories: p.memory ? [{ id: 'founding', text: p.memory }] : [], grants: [], accessPrices: {}, skills: p.skills || null,
  }
}
export function upgradeState(s) {
  if (!s.packs.some(p=>p.id===signalPack.id)) s.packs.push(clone(signalPack))
  s.products ||= []
  pinLegacyItemStyles(s)
  if (!s.products.some(p => p.id === signalProduct.id)) s.products.push(clone(signalProduct))
  const seedPack = s.packs.find(p => p.id === signalPack.id)
  seedPack.gift ||= clone(signalPack.gift)
  const tiny = s.makers.find(m => m.id === 'MAKER-TINY')
  const tinyV1 = tiny?.versions.find(v => v.number === 1)
  if (tinyV1) tinyV1.data.packSlotReservations ??= [clone(signalPack.extensionPart)]
  if (tiny && tiny.versions.length === 1) tiny.draft.packSlotReservations ??= [clone(signalPack.extensionPart)]
  s.packUsage ||= {}
  s.earnings ||= []
  for (const pack of s.packs) {
    if (pack.status === 'Awaiting Maker admission') pack.status = 'Published'
  }
  for (const request of s.requests) {
    if (retiredApproval(request.kind) && inProgress(request)) {
      request.status = 'archived'
      request.error = retiredApprovalMessage
    }
    if (request.kind === 'publishItemProduct' && inProgress(request)) {
      for (const step of request.phases.slice(request.cursor)) {
        if (step.title === 'Certify the stored PNG styles') step.title = 'Record the stored PNG references'
      }
    }
  }
  for (const seed of itemSeeds) {
    const item = s.items.find(row => row.id === seed.id)
    if (item && !item.makerId) Object.assign(item,{ makerId:seed.makerId,makerVersion:seed.makerVersion })
  }
  const wayfinder = s.souls.find(soul => soul.id === 'SOUL-WAYFINDER')
  const archive = s.collections.find(collection => collection.id === 'COLL-ARCHIVE')
  if (wayfinder && !wayfinder.collectionId && archive?.members.includes(wayfinder.id)) {
    wayfinder.collectionId = archive.id
    wayfinder.collectionRoyalty = archive.royalty
  }
  // Old equipment had only a placement reference. Recover actual custody from
  // a single, still-owned placement. Ambiguous records keep their original data.
  if (!s.soulWardrobeCustody) {
    for (const item of s.items) {
      if (item.wardrobeSoulId || item.price != null) continue
      const placements = s.souls.filter(soul => Object.values(soul.equippedItems || {}).includes(item.id))
      if (placements.length === 1 && placements[0].owner === item.owner) item.wardrobeSoulId = placements[0].id
    }
    s.soulWardrobeCustody = 1
  }
  for (const maker of s.makers) syncMakerWardrobeDraft(maker)
  for (const soul of s.souls) {
    if (!soul.original || soul.equipment) continue
    // Repair a v1.1 empty binding without changing this Soul's enabled source.
    const tracks = equipmentSlots(soul.tracks || defaultParts(),soul.wardrobeDefinition)
    soul.equipment = Object.fromEntries(tracks.map(t => [
      t.key, t.equipment ? soul.wardrobeDefinition?.explicitEquipment && t.required ? t.defaultItem : 'none' : soul.original[t.key] || 'none',
    ]))
    soul.equippedStyles = Object.fromEntries(tracks.filter(t => !t.equipment && soul.styleRefs?.[t.key]).map(t => [t.key,soul.styleRefs[t.key]]))
    soul.revision++
  }
  return s
}
export function ownerAsset(s, type, id) {
  return s[{ soul: 'souls', item: 'items', collection: 'collections' }[type]]?.find(a => a.id === id)
}
const inProgress = r => !['complete', 'archived'].includes(r.status)
export const activeRequest = (s, key, actor = s.role) => s.connected ? s.requests.find(r => r.actor === actor && r.key === key && inProgress(r)) : undefined
export function wardrobeDelivery(state, soul) {
  if (!soul.equipment) return null
  return {
    revision: soul.revision,
    epoch: soul.epoch,
    items: state.items.filter(item => item.wardrobeSoulId === soul.id).map(item => ({
      id:item.id, name:item.name, bound:!!item.soulBound, position:Object.keys(soul.equippedItems).find(key => soul.equippedItems[key] === item.id) || null,
    })),
    passes: Object.values(soul.packPasses || {}).map(pass => ({
      id:pass.id, packId:pass.packId, ...(pass.giftItemId ? {gift:packGiftReceipt(state,soul,pass)} : {}), name:state.packs.find(pack => pack.id === pass.packId)?.name || pass.packId,
    })),
    worn: equipmentSlots(soul.tracks || defaultParts(),soul.wardrobeDefinition).filter(track =>
      track.equipment && soul.equipment[track.key] && soul.equipment[track.key] !== 'none').map(track => ({
        id:track.key, part:track.name, selection:soul.equippedItems[track.key] || soul.equipment[track.key],
      })),
  }
}

function includesPaidPack(state,payload) {
  return [payload.selections,payload.look,payload.attachedPacks].some(selection =>
    Object.values(selection || {}).some(value => isPaidPack(state.packs.find(pack => pack.id === packIdFor(value)))))
}

function packQuoteIssue(state, p, actor) {
  const pack = state.packs.find(row => row.id === p.packId)
  if (!pack || pack.status !== 'Published' || pack.offerPaused
    || (isPaidPack(pack) || p.split?.price !== undefined) && p.split?.price !== pack.price
    || (isPaidPack(pack) || p.offerRev !== undefined) && p.offerRev !== (pack.offerRev || 0)) return 'Pack quote changed. Open a fresh Pack offer.'
  if (pack.accessKind === 'INCLUDED_WITH_MAKER' && !makerAccess(state,actor,pack.makerId,pack.makerVersion))
    return 'Acquire Maker access before claiming this included Pack for a Soul.'
  if (!p.soulId && !isPaidPack(pack) && (p.purpose === 'production' || p.purpose == null)) return ''
  const soul = ownerAsset(state,'soul',p.soulId)
  if (!soul || soul.owner !== actor || soul.epoch !== p.ownershipEpoch) return 'Choose an eligible Soul held by the paying wallet. Ownership may have changed.'
  if (!soulPackCompatible(pack,soul) || p.makerId !== soul.makerId || p.makerVersion !== soul.makerVersion) return 'This Pack requires the exact compatible Maker release and wardrobe.'
  if (soul.price != null) return 'Delist this Soul before buying a Pack for it.'
  if (soulPackPass(soul,pack.id)) return 'This Soul already has this Pack. Open its wardrobe to use it.'
  return packGiftIssue(state,pack.gift,pack.makerId,pack.makerVersion,pack.slots,pack.creator)
}

function tradeDeliveryIssue(state,asset,p) {
  if (p.type === 'item' && asset.wardrobeSoulId) return 'Return this Item from the Soul wardrobe before listing or trading it separately.'
  if (p.type === 'soul' && asset.equipment && JSON.stringify(p.wardrobeDelivery) !== JSON.stringify(wardrobeDelivery(state,asset))) {
    return 'The wardrobe delivery changed. Open a fresh review for this Soul.'
  }
  return ''
}

export function requestQuoteIssue(state, { kind,payload:p,actor }) {
  if (retiredApproval(kind)) return retiredApprovalMessage
  if (kind === 'enableWardrobe') {
    const soul = ownerAsset(state,'soul',p.id)
    if (!soul || soul.owner !== actor || soul.epoch !== p.epoch || soul.price != null || soul.original)
      return 'Wardrobe setup requires the current holder and an unlisted Soul without a wardrobe.'
    const policy = wardrobeSetupPolicy(state,soul)
    if (policy.mode === 'release' && (!p.useRelease || p.data || p.initialOutfit)) return policy.message
    if (policy.mode === 'upload' && (!p.data || p.useRelease)) return 'Supply aligned artwork for this uploaded Soul.'
    if (!['release','upload'].includes(policy.mode)) return policy.message
  }
  if (kind === 'buy') {
    const a = ownerAsset(state,p.type,p.id)
    if (!a || a.owner === actor || a.owner !== p.seller || a.price == null || a.price !== p.price || a.marketRev !== p.marketRev) return 'Listing changed. Open a fresh quote.'
  }
  if (kind === 'buy' || kind === 'list') {
    const asset = ownerAsset(state,p.type,p.id)
    if (asset) {
      const issue = tradeDeliveryIssue(state,asset,p)
      if (issue) return issue
    }
  }
  if (kind === 'packAccess') return packQuoteIssue(state,p,actor)
  if (kind === 'complete' && includesPaidPack(state,p)) return 'Complete the Soul first, then buy a paid Pack for that exact Soul.'
  if (kind === 'complete') {
    const offer = mintOffer(state,p.makerId,p.makerVersion)
    const issue = mintOfferIssue(offer,p)
    if (issue) return issue
  }
  if (kind === 'buyContent') {
    const a = ownerAsset(state,'soul',p.id)
    const offer = a?.accessPrices[p.scope]
    if (!offer || offer.price !== p.split?.price || offer.hours !== p.hours || a.epoch !== p.epoch || a.owner === actor) return 'The access quote changed.'
  }
  if (['issueItem','itemProductLifecycle'].includes(kind)) {
    const product = state.products.find(row => row.id === p.productId)
    if (!product || product.revision !== p.productRevision) return 'Product definition changed. Review the current version.'
    if (kind === 'issueItem') return legacyRevocationIssue(product)
  }
  return ''
}
function equipmentMutationTargets(record) {
  const p = record.payload
  if (['equip','attachPack','enableWardrobe','moveWardrobeItem'].includes(record.kind)) {
    return ['soul/' + p.id,...Object.values(p.itemRefs || {}).map(id => 'item/' + id),...(p.itemId ? ['item/' + p.itemId] : [])]
  }
  if (record.kind === 'packAccess' && p.soulId) return ['soul/' + p.soulId]
  if (['list','reprice','delist','buy'].includes(record.kind) && ['soul','item'].includes(p.type)) {
    return [p.type + '/' + p.id,...(p.unequip ? ['soul/' + p.unequip.soulId] : [])]
  }
  return []
}
function assertNoUnknownEquipmentConflict(state,record) {
  const keys = equipmentMutationTargets(record)
  if (!keys.length) return
  const conflicting = state.requests.find(r => r.id !== record.id && r.status === 'unknown'
    && equipmentMutationTargets(r).some(key => keys.includes(key)))
  if (conflicting) throw new Error('A signed request is pending for this asset. Query the original request with its preparing wallet first.')
}
export const MAX_MAKER_FEE = 1000
export function validMakerFee(value) {
  return Number.isFinite(value) && value >= 0 && value <= MAX_MAKER_FEE && value === Math.round(value * 100) / 100
}
export const MAKER_FEE_RANGE = 'Use 0–1,000 demo USDC with up to two decimal places.'

function verifyMakerFees(data) {
  if (!validMakerFee(data?.accessFee)) throw new Error('Access fee is invalid. ' + MAKER_FEE_RANGE)
  if (!validMakerFee(data?.completeFee)) throw new Error('Player Complete fee is invalid. ' + MAKER_FEE_RANGE)
}
export function makeRequest(s, { key, kind, title, payload, phases, returnTo }) {
  if (!s.connected) throw new Error('Connect a demo wallet to continue.')
  if (retiredApproval(kind)) throw new Error(retiredApprovalMessage)
  const current = activeRequest(s, key)
  if (current) {
    if (kind === 'issueItem' && ['recipient','styleId','distribution','price'].some(field => current.payload[field] !== payload[field])) {
      throw new Error('A different issuance is already saved. Review or stop it before changing the recipient, Style or price.')
    }
    return current
  }
  assertNoUnknownEquipmentConflict(s,{ kind,payload })
  if (kind === 'publishMaker') verifyMakerFees(payload.data)
  if (['packAccess','complete','enableWardrobe'].includes(kind)) {
    const issue = requestQuoteIssue(s,{ kind,payload,actor:s.role })
    if (issue) throw new Error(issue)
  }
  const asset = payload.type === 'soul' && ownerAsset(s,'soul',payload.id)
  const snapshot = asset && ['list','reprice','delist','buy'].includes(kind)
    ? asset.listingPresentation || soulSaleSnapshot(s,asset) : null
  const record = { id: idFor(s, 'request'), actor: s.role, key, kind, title,
    payload: clone(snapshot ? { ...payload,assetSnapshot:snapshot } : payload), phases: clone(phases),
    returnTo, cursor: 0, results: {}, status: 'review', attempts: 1, queries: 0, receipts: [], createdAt: new Date().toISOString() }
  s.requests.unshift(record)
  return record
}
export const phase = (title, amount = 0, action = 'fee', data) => ({ title, amount, action, data })
export function creationPhases(kind, payload) {
  const storage = phase('Review storage cost', 0.04)
  if (kind === 'collection') {
    return [storage, phase('Issue Collection and right', 0.06, 'createCollection'),
      ...payload.members.map((member, index) => phase(`Issue member ${index + 1} of ${payload.members.length} · ${member.name}`, 0.03, 'createMember', index))]
  }
  return [storage, phase(kind === 'join' ? 'Issue Soul layer' : 'Create Soul', 0.06, kind === 'member' ? 'addMember' : 'createSoul')]
}
const rounded = n => Math.round((n + Number.EPSILON) * 10000) / 10000
export function splitPrice(asset, type, price = asset.price) {
  const creator = type === 'soul' ? rounded(price * Number(asset.royalty || 0) / 100) : 0
  const source = type === 'soul' ? rounded(price * Number(asset.sourceRoyalty || 0) / 100) : 0
  const collection = type === 'soul' ? rounded(price * Number(asset.collectionRoyalty || 0) / 100) : 0
  const protocol = rounded(price * .025)
  return { price, creator, source, collection, protocol, seller: rounded(price - creator - source - collection - protocol) }
}
export const currency = n => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 }) + ' demo USDC'
const credit = (s, who, n, source) => {
  if (!who || !n) return
  s.revenue[who] = rounded((s.revenue[who] || 0) + n)
  if (source && roles[who]) s.earnings.unshift({ wallet:who, amount:n, ...source })
}
function spend(s, actor, amount) {
  if (!Number.isFinite(amount) || amount < 0 || s.balances[actor] < amount) throw new Error('Insufficient demo balance or invalid quote.')
  s.balances[actor] = rounded(s.balances[actor] - amount)
}
function verifyOwner(asset, actor, version) {
  if (!asset || asset.owner !== actor || (version !== undefined && asset.marketRev !== version)) throw new Error('Ownership or listing has changed. Query the receipt, then refresh your quote.')
}
export function showcaseSource(state, soul) {
  if (!soul?.original) return null
  const source = makerRelease(state,soul.makerId,soul.makerVersion)
  if (source?.maker.status !== 'Published') return null
  const hasPublicStyle = source.data.parts.some(part => part.visible !== false && isSlot(part,source.data)
    && part.items.some(item => item.styles.some(publicStyle)))
  return hasPublicStyle ? source.data : null
}
export function setShowcase(state, { id, epoch, actor, open }) {
  const soul = ownerAsset(state,'soul',id)
  if (!soul || !state.connected || state.role !== actor || soul.owner !== actor || soul.epoch !== epoch) {
    throw new Error('Connect the current owner to change this Showcase.')
  }
  if (open && !showcaseSource(state,soul)) throw new Error('Opening a Showcase requires a published wardrobe source with public styles.')
  soul.showcaseOpen = open
}
function bindWardrobe(s, soul, data, actor) {
  const errors = definitionErrors(data)
  if (!data?.composable || errors.length) throw new Error(errors[0] || 'Enable and configure the wardrobe first.')
  if (!data.parts.some(part => !isSlot(part,data) && part.items.some(item => item.styles.some(publicStyle)))) throw new Error('Add a fixed base layer to preserve the uploaded character.')
  const id = idFor(s, 'maker')
  const draft = { ...makerDraft(id,soul.name + ' Wardrobe Source'), ...data, id, name:soul.name + ' Wardrobe Source', cover:soul.cover }
  s.makers.unshift({ id, owner:actor, status:'Private source', draft:clone(draft), versions:[{ number:1, data:clone(draft), at:new Date().toISOString() }], history:[] })
  const look = starterSelection(data.parts)
  Object.assign(soul, { makerId:id, makerVersion:1, wardrobeSource:'Uploaded layers', wardrobeDefinition:wardrobeDefinition(draft),
    tracks:clone(data.parts), original:clone(look), equipment:look, equippedStyles:{}, revision:Math.max(soul.revision,1) })
  delete soul.uploadedWardrobe
  return id
}
function appendSoul(s, p, actor, collection = null) {
  if (collection && collection.members.length >= collection.capacity) throw new Error('This Collection is already full.')
  if (p.nftId && (originalNft.owner !== actor || s.souls.some(a => a.nftId === p.nftId))) throw new Error('This original NFT already has a Soul layer or belongs to another wallet.')
  const id = idFor(s, 'soul')
  const soul = newSoul(id, collection ? { ...p, collectionId: collection.id, collectionRoyalty: collection.royalty } : p, actor)
  if (p.uploadedWardrobe) bindWardrobe(s,soul,p.uploadedWardrobe,actor)
  if (p.listPrice) {
    if (soul.equipment) throw new Error('Issue the wardrobe-enabled Soul before preparing a separate listing.')
    soul.price = Number(p.listPrice); soul.marketRev++
  }
  s.souls.unshift(soul)
  if (collection) collection.members.push(id)
  return id
}
function clearEquipmentSlot(soul,key) {
  soul.equipment[key] = 'none'
  delete soul.equippedItems[key]
  delete soul.equippedStyles?.[key]
  delete soul.equippedTints?.[key]
}
export function verifyEquipmentTarget(s,a,p,actor = s.role) {
  if (!a.equipment || a.price !== null) throw new Error('Wardrobe actions require an unlisted compatible Soul.')
  const used = new Set()
  const tracks = equipmentSlots(a.tracks || defaultParts(),a.wardrobeDefinition)
  const access = makerAccess(s,actor,a.makerId,a.makerVersion)
  for (const track of tracks) {
    const key = track.key
    const id = p.itemRefs?.[key]
    const value = p.look[key] || 'none'
    const styleKey = p.styles?.[key]
    const unchanged = (a.equipment[key] || 'none') === value && (a.equippedItems[key] || '') === (id || '') && (a.equippedStyles?.[key] || '') === (styleKey || '')
      && (a.equippedTints?.[key] || '') === (p.tints?.[key] || '')
    if (!track.equipment) {
      if (!unchanged) throw new Error(track.name + ' is fixed in the base appearance.')
      continue
    }
    if (id && used.has(id)) throw new Error('This Item already occupies another slot.')
    if (id) used.add(id)
    if (unchanged) continue
    const pack = !id && packIdFor(value) && s.packs.find(pack => pack.id === packIdFor(value))
    const item = id && ownerAsset(s,'item',id)
    const packAccess = pack && packUsableOnSoul(s,actor,pack,a) || item?.originSoulId === a.id && soulPackPass(a,item.originPackId)?.giftItemId === id
    if (value !== 'none' && !access && !packAccess && !(track.required && value === track.defaultItem && !id && !styleKey && !p.tints?.[key])) {
      throw new Error('Acquire Maker access for this bound release before adding or changing equipment.')
    }
    if (id) {
      const item = ownerAsset(s,'item',id)
      verifyOwner(item,actor)
      if (item.wardrobeSoulId && item.wardrobeSoulId !== a.id) throw new Error('This Item belongs to another Soul wardrobe.')
      if (!item.wardrobeSoulId && p.wardrobePolicy !== 1) throw new Error('Review the transfer of this wallet Item into the Soul wardrobe.')
      const error = itemCompatibility(s,item,a,key)
      if (error) throw new Error(error)
      if (item.price !== null || s.souls.some(other => other.id !== a.id && Object.values(other.equippedItems).includes(id))) throw new Error('A listed or occupied Item cannot be used in this slot.')
      if (value !== (item.productId ? 'owned-' + id : item.style) || item.styles?.length && !item.styles.some(style => style.id === styleKey)) throw new Error('The Item style does not belong to this component.')
      if (p.tints?.[key] && item.swatches && !item.swatches.some(c => c.value === p.tints[key])) throw new Error('This Component does not offer that color.')
    } else if (packIdFor(value)) {
      if (!pack || !sourceMatches(pack,a) || !packUsableOnSoul(s,actor,pack,a) || !a.attachedPacks.includes(pack.id)
        || !packStyles(pack).some(style => style.slot === track.partKey && packItemKey(pack,style) === value)) throw new Error('Open and attach the eligible Pack before selecting its Style.')
    } else if (value === 'none') {
      if (a.wardrobeDefinition?.explicitEquipment && track.required) throw new Error(track.name + ' requires its included default or another eligible style.')
    } else {
      const item = track.items.find(i => i.id === value)
      if (!item?.styles.some(style => publicStyle(style) && (!styleKey || style.id === styleKey))) throw new Error('This Maker style is unavailable for ' + track.name + '.')
    }
  }
  if (Object.keys(p.look).some(key => !tracks.some(t => t.key === key)) || Object.keys(p.itemRefs || {}).some(key => !tracks.some(t => t.key === key))) throw new Error('The equipment target contains an unknown slot.')
  const selected = new Set(Object.entries(p.look).map(([key,value]) => key.split('@')[0] + ':' + value))
  if (a.wardrobeDefinition?.rules?.some(([left,right]) => selected.has(left) && selected.has(right))) throw new Error('The Maker excludes this equipment combination.')
}
function commitPhase(s, r, step) {
  upgradeState(s)
  const p = r.payload
  const actor = r.actor
  if (r.kind === 'enableWardrobe' || step.action === 'enableWardrobe') {
    const issue = requestQuoteIssue(s,{kind:'enableWardrobe',payload:p,actor})
    if (issue) throw Error(issue)
  }
  if (r.kind === 'publishMaker') verifyMakerFees(p.data)
  spend(s, actor, step.amount)
  switch (step.action) {
    case 'fee': return
    case 'makerLifecycle': {
      transitionMaker(s,p,actor);r.results.makerId=p.makerId;r.results.version=p.version;return
    }
    case 'publishMaker': {
      const m = s.makers.find(x => x.id === p.makerId && x.owner === actor)
      if (!m || m.versions.length !== p.priorVersion) throw new Error('The Maker version changed.')
      if (m.status === 'Private source') throw new Error('Activate the exact source version from its Soul first.')
      if (makerWardrobeLocked(m) && !p.data.composable) throw new Error('Wardrobe is permanent for this Maker. Publish a composable version.')
      const errors = definitionErrors(p.data)
      if (selectionExcluded(p.data,starterSelection(p.data.parts))) throw new Error('The default selection conflicts with a Maker exclusion rule.')
      if (errors.length) throw new Error(errors[0])
      const predecessor=m.versions.at(-1)
      if(predecessor && (releaseStatus(m,predecessor.number)!=='Archived' || m.successorOf!==predecessor.number))throw Error('Archive the predecessor and create a next version draft before publishing.')
      delete m.successorOf
      m.versions.push({ number: m.versions.length + 1, lifecycle:'Active', data: p.data, at: new Date().toISOString() })
      m.status = 'Published'
      syncMakerWardrobeDraft(m)
      r.results.makerId = m.id
      r.results.version = m.versions.length
      return
    }
    case 'activateWardrobeMaker': {
      const m = makerRelease(s,p.makerId,p.version)
      const soul = ownerAsset(s,'soul',p.soulId)
      if (!m || m.maker.owner !== actor || m.maker.status !== 'Private source' || soul?.owner !== actor
        || soul.price !== null || soul.makerId !== p.makerId || soul.makerVersion !== p.version
        || (p.epoch != null && p.epoch !== soul.epoch))
        throw new Error('Publishing requires the original source author to hold this unlisted Soul. Review its current ownership.')
      m.maker.status = 'Published'
      r.results.makerId = m.maker.id
      r.results.version = m.release.number
      r.results.soulId = p.soulId
      return
    }
    case 'enableWardrobe': {
      const soul = ownerAsset(s,'soul',p.id)
      verifyOwner(soul,actor)
      if (soul.epoch !== p.epoch || soul.price !== null || soul.original) throw new Error('This Soul is listed, transferred or already has a wardrobe.')
      if (p.useRelease) {
        const data = makerRelease(s,soul.makerId,soul.makerVersion).data
        const definition = {...wardrobeDefinition(data),explicitEquipment:true}
        const look = {...starterSelection(data.parts),...soul.selections}
        if (selectionExcluded(data,look)) throw Error('The saved outfit conflicts with its Maker release.')
        Object.assign(soul,{original:clone(look),equipment:look,tracks:clone(data.parts),wardrobeDefinition:clone(definition)})
        soul.revision++
        r.results.soulId = soul.id
        return
      }
      const outfit = starterSelection(p.data.parts)
      for (const [key,item] of Object.entries(p.initialOutfit || {})) {
        const part = p.data.parts.find(p=>p.key===key)
        if (!part || !isSlot(part,p.data) || !part.items.some(i=>i.id===item && i.styles.some(publicStyle))) throw Error('Choose an included style for this slot.')
        outfit[key]=item
      }
      if (selectionExcluded(p.data,outfit)) throw Error('This outfit conflicts with a wardrobe rule.')
      bindWardrobe(s,soul,p.data,actor)
      soul.equipment=outfit
      r.results.soulId = soul.id
      return
    }
    case 'publishPack': {
      const m = makerRelease(s,p.makerId,p.makerVersion)
      if (!m || releaseStatus(m.maker,p.makerVersion)!=='Active') throw new Error('Publish an active Maker release before publishing its Pack.')
      if (!m.data.composable) throw new Error('This Maker release uses fixed appearance.')
      const eligibleSlots = m.data.parts.filter(part => isSlot(part,m.data)).map(part => part.key)
      const reservation = p.reservationKey && m.data.packSlotReservations?.find(part => part.key === p.reservationKey)
      if (p.extensionPart || p.reservationKey && !reservation) throw new Error('Choose a reserved expansion slot declared by this Maker release.')
      if (reservation) eligibleSlots.push(reservation.key)
      if (p.styles) {
        const errors = packDraftErrors(p,eligibleSlots)
        if (errors.length) throw new Error(errors[0])
      } else if (!p.slots?.length || p.slots.some(slot => !eligibleSlots.includes(slot))) {
        throw new Error('Choose a compatible wardrobe Slot.')
      }
      const slots = p.styles ? [...new Set([...p.styles.map(style => style.slot),...(reservation ? [reservation.key] : []),
        ...(p.gift ? [packGiftProduct(s,p.gift)?.slot] : [])])] : p.slots
      if (slots.some(key => !eligibleSlots.includes(key))) throw new Error('The Pack targets an unavailable slot.')
      const giftError = packGiftIssue(s,p.gift,p.makerId,m.release.number,slots,actor)
      if (giftError) throw new Error(giftError)
      const id = idFor(s, 'pack')
      s.packs.unshift({ ...p, id, slots,...(reservation ? { extensionPart:{...clone(reservation),packId:id} } : {}), makerVersion:m.release.number, creator: actor, status: 'Published', offerRev: 1 })
      r.results.packId = id
      return
    }
    case 'packOffer': {
      const pack = s.packs.find(p => p.id === r.payload.packId)
      if (!pack || pack.status !== 'Published' || pack.creator !== actor || (pack.offerRev || 0) !== p.offerRev) throw new Error('The Pack offer changed.')
      pack.offerPaused = p.paused
      pack.offerRev = (pack.offerRev || 0) + 1
      r.results.managedPackId = pack.id
      return
    }
    case 'packAccess': {
      const issue = packQuoteIssue(s,p,actor)
      if (issue) throw new Error(issue)
      const pack = s.packs.find(x => x.id === p.packId)
      if (pack.price !== step.amount) throw new Error('Pack payment changed. Open a fresh Pack offer.')
      const soul = p.soulId && ownerAsset(s,'soul',p.soulId)
      if (!soul && packOwned(s,actor,pack)) throw new Error('This wallet already has Pack access.')
      const pass = { id:idFor(s,'pass'), packId:pack.id, makerId:pack.makerId, makerVersion:pack.makerVersion ?? 1, paid:step.amount }
      if (soul) {
        if (pack.extensionPart && !partOf(soul.wardrobeDefinition,pack.extensionPart.key)) {
          const part={...clone(pack.extensionPart),items:[]}
          soul.tracks=[...soul.tracks]
          soul.tracks.splice(1,0,part)
          soul.wardrobeDefinition={...soul.wardrobeDefinition,parts:clone(soul.tracks)}
          soul.equipment[part.key]='none'
        }
        if (pack.gift) {
          const item = issueProductInstance(s,packGiftProduct(s,pack.gift),{id:idFor(s,'item'),styleId:pack.gift.styleId,
            recipient:actor,wardrobeSoulId:soul.id,price:null,origin:'Pack'})
          item.originPackId = pack.id
          item.originSoulId = soul.id
          Object.assign(pass,{giftItemId:item.id,giftName:item.name,giftStyleName:item.styleName,giftCover:item.cover})
          r.results.giftItemId = item.id
          r.results.giftStyle = item.styleName
        }
        soul.packPasses ||= {}
        soul.packPasses[pack.id] = { ...pass, soulId:soul.id, purchaseRequest:r.id }
        if (!soul.attachedPacks.includes(pack.id)) soul.attachedPacks.push(pack.id)
        soul.revision++
        r.results.soulId = soul.id
      } else {
        s.entitlements[actor + '/' + pack.id] = { ...pass, owner:actor }
      }
      const split = splitPrice(pack,'pack',step.amount)
      credit(s,pack.creator,split.seller)
      credit(s,'protocol',split.protocol)
      r.results.passId = pass.id
      r.results.heldPackId = pack.id
      return
    }
    case 'publishItemProduct': {
      const m = makerRelease(s,p.makerId,p.makerVersion)
      const part = partOf(slotCatalogData(s,m?.maker,p.makerVersion),p.slot)
      if (!m || !canAuthorSlot(s,m.maker,p.makerVersion,p.slot)) throw new Error('Choose a visible slot specification on the exact Maker release.')
      const base = p.type === 'Base Item'
      if (base && (part.packId || m.maker.owner !== actor || m.data.itemAssetization === false)) throw new Error('The Maker author must enable independent Base Items.')
      const item = part.items.find(i => i.id === p.baseItem)
      if (!p.name?.trim() || !p.styles?.length || p.styles.some(x => !publicStyle(x))
        || base && (!item || p.styles.some(x => !item.styles.some(style => style.id === x.id && style.asset === x.asset && publicStyle(style))))
        || !base && p.styles.some(x => !x.asset.startsWith('local:') && !x.asset.startsWith('./assets/'))) throw new Error('The Item Product has no verified PNG styles.')
      const supplyCap = p.supplyCap ?? 0
      if (!validSupplyCap(supplyCap) || p.styles.some(style => !style.id) || new Set(p.styles.map(style => style.id)).size !== p.styles.length) throw Error('Choose a whole-number supply cap and uniquely identified Styles.')
      const id = idFor(s,'product')
      s.products.unshift({ ...p,id,supplyCap,makerVersion:m.release.number,slot:part.key,author:actor,controller:actor,status:'Active',revision:1,issued:0 })
      r.results.productId = id
      return
    }
    case 'itemProductLifecycle':
    case 'issueItem': {
      const product = s.products.find(x => x.id === p.productId)
      if (!product || product.revision !== p.productRevision) throw new Error('Product definition changed. Review the current version.')
      if (product.controller !== actor || product.status === 'Archived') throw new Error('Switch to the active Product controller.')
      if (step.action === 'itemProductLifecycle') {
        if (p.status !== 'Archived' && (product.status === 'Active' ? p.status !== 'Paused' : p.status !== 'Active')) throw new Error('Product lifecycle changed. Review its current status.')
        product.status = p.status
      } else {
        const mode = p.distribution || 'DIRECT'
        if (!['DIRECT','FREE','FIXED'].includes(mode)) throw Error('Choose an issuance method.')
        if (mode !== 'DIRECT' && p.recipient !== actor) throw Error('An offered Item must be issued to the listing wallet.')
        if (mode === 'FIXED' && !(p.price > 0)) throw Error('Enter a positive fixed price.')
        const price = mode === 'FREE' ? 0 : mode === 'FIXED' ? p.price : null
        const styleId = p.styleId || (!Object.hasOwn(p,'distribution') && product.styles.length === 1 ? product.styles[0].id : null)
        const item = issueProductInstance(s,product,{id:idFor(s,'item'),styleId,recipient:p.recipient,price})
        Object.assign(r.results,{assetId:item.id,delivery:'item',styleId:item.styleId,distribution:mode,listingPrice:price})
      }
      if (step.action === 'itemProductLifecycle') product.revision++
      r.results.productId = product.id
      return
    }
    case 'makerAccess': {
      const target = makerRelease(s,p.makerId,p.version)
      if (!target || releaseStatus(target.maker,p.version)!=='Active'
        || Number(target.data.accessFee) !== step.amount || step.amount <= 0) throw new Error('The Maker release or access quote changed.')
      const key = actor + '/' + p.makerId + '/' + p.version
      if (s.entitlements[key]) throw new Error('This wallet already has Maker access.')
      s.entitlements[key] = true
      credit(s,target.maker.owner,step.amount)
      return
    }
    case 'createSoul': {
      if (r.kind==='complete' && releaseStatus(s.makers.find(m=>m.id===p.makerId),p.makerVersion)!=='Active') throw Error('The exact Maker release is unavailable for Complete.')
      if (r.kind === 'complete' && includesPaidPack(s,p)) {
        throw new Error('Complete the Soul first, then buy a paid Pack for that exact Soul.')
      }
      if (r.kind === 'complete' && p.packQuote) {
        const target = makerRelease(s,p.makerId,p.makerVersion)
        if (!target || releaseStatus(target.maker,p.makerVersion)!=='Active') throw new Error('The exact Maker release is unavailable for Complete.')
        if (!makerAccess(s,actor,p.makerId,p.makerVersion)) throw new Error('Acquire access to this exact Maker release before completing.')
        const selections = p.selections || p.look
        if (selectionExcluded(target.data,selections)) throw new Error('The selection conflicts with a Maker exclusion rule.')
        const packIds = Object.values(selections || {}).map(packIdFor).filter(Boolean)
        if (packIds.some(id => !s.packs.some(pack => pack.id === id && sourceMatches(pack,p)))) throw new Error('The selected Pack targets another Maker release.')
        const quote = packCompletionQuote(s,actor,packIds)
        if (quote.length !== p.packQuote.length || quote.some((row,i) => row.id !== p.packQuote[i].id)) throw new Error('Pack selection and fee quote differ.')
        const amount = rounded(quote.reduce((sum,row) => sum + row.amount,0))
        if (amount !== p.packFee || quote.some((q,i) => q.amount !== p.packQuote[i].amount)) throw new Error('A Pack completion quote changed. Review current access and quota.')
        for (const row of quote) {
          s.packUsage[row.id] ||= {}
          s.packUsage[row.id][actor] = (s.packUsage[row.id][actor] || 0) + 1
          const split = splitPrice({},'pack',row.amount)
          credit(s,row.creator,split.seller)
          credit(s,'protocol',split.protocol)
        }
      }
      let issuance = p
      if (r.kind === 'complete') {
        const data = p.makerVersion && makerRelease(s,p.makerId,p.makerVersion)?.data
        if (!data || p.uploadedWardrobe) throw Error('Mint requires the bound Maker release definition.')
        issuance = {...p,origin:'Animacraft',wardrobeSource:null,look:hasDeclaredSlots(data) ? p.look : null,
          tracks:data.parts,wardrobeDefinition:{...wardrobeDefinition(data),explicitEquipment:true}}
      }
      r.results.soulId = appendSoul(s,issuance,actor)
      if (r.kind === 'complete') {
        const offer = mintOffer(s,p.makerId,p.makerVersion)
        const issue = mintOfferIssue(offer,p)
        if (issue) throw Error(issue)
        if (offer.gift) {
          const gift = issueProductInstance(s,offer.product,{id:idFor(s,'item'),styleId:offer.gift.styleId,
            recipient:actor,wardrobeSoulId:r.results.soulId,origin:'Maker mint'})
          r.results.mintGiftId = gift.id
        }
        credit(s, p.sourceCreator, p.completeFee)
      }
      if (s.drafts[actor + '/' + r.key]) s.drafts[actor + '/' + r.key].newDraft = false
      return
    }
    case 'createCollection': {
      const id = idFor(s, 'collection')
      s.collections.unshift({ ...p, id, owner: actor, creator: actor, members: [], marketRev: p.listPrice ? 1 : 0, price: p.listPrice || null })
      if (s.drafts[actor + '/' + r.key]) s.drafts[actor + '/' + r.key].newDraft = false
      r.results.collectionId = id
      r.results.members = []
      return
    }
    case 'createMember':
    case 'addMember': {
      const c = ownerAsset(s, 'collection', p.collectionId || r.results.collectionId)
      if (!c || c.creator !== actor) throw new Error('Only the Collection creator can add members.')
      const soulId = appendSoul(s, step.action === 'createMember' ? p.members[step.data] : p, actor, c)
      if (step.action === 'createMember') r.results.members.push(soulId)
      else {
        r.results.collectionId = c.id; r.results.soulId = soulId
        if (s.drafts[actor + '/' + r.key]) s.drafts[actor + '/' + r.key].newDraft = false
      }
      return
    }
    case 'list':
    case 'reprice':
    case 'delist': {
      const a = ownerAsset(s, p.type, p.id)
      verifyOwner(a, actor, p.marketRev)
      if (step.action !== 'delist' && (!Number.isFinite(p.price) || p.price < 0 || (p.type !== 'item' && p.price === 0))) throw new Error('Enter a valid listing price.')
      if (p.type === 'soul' && step.action !== 'delist' && p.price < (ownerAsset(s,'collection',a.collectionId)?.floor || 0)) throw new Error('The price is below the Collection member floor.')
      if (step.action === 'list') {
        const issue = tradeDeliveryIssue(s,a,p)
        if (issue) throw new Error(issue)
        if (p.type === 'item' && Object.values(s.souls).some(soul => Object.values(soul.equippedItems || {}).includes(a.id))) {
          throw new Error('Remove this Item from its current placement before trading it.')
        }
        if (p.unequip) throw new Error('Prepare a current listing after returning the Item from its wardrobe.')
      }
      if (p.type === 'collection' && !a.tradable) throw new Error('This right is permanently bound.')
      if (p.type === 'soul') {
        if (step.action === 'list') a.listingPresentation = clone(p.assetSnapshot)
        if (step.action === 'delist') delete a.listingPresentation
      }
      a.price = step.action === 'delist' ? null : p.price
      a.marketRev++
      r.results.assetId = a.id
      return
    }
    case 'buy': {
      const a = ownerAsset(s, p.type, p.id)
      const issue = requestQuoteIssue(s,r)
      if (issue) throw new Error(issue)
      if (step.amount !== p.price) throw new Error('The purchase amount changed. Open a fresh quote.')
      const split = splitPrice(a, p.type)
      const payment = { assetId:a.id, assetName:a.name, assetType:p.type, sale:r.id }
      credit(s, a.owner, split.seller, { ...payment, reason:'Sale proceeds' })
      credit(s, a.creator, split.creator, { ...payment, reason:'Soul creator royalty' })
      credit(s, a.sourceCreator, split.source, { ...payment, reason:'Maker royalty' })
      credit(s, ownerAsset(s, 'collection', a.collectionId)?.owner, split.collection, { ...payment, reason:'Collection royalty', right:a.collectionId })
      credit(s, 'protocol', split.protocol)
      if (p.type === 'soul') {
        a.epoch++
        a.showcaseOpen = false
        a.grants = []
        a.accessPrices = {}
        a.loadouts = []
        a.libraryRevision++
        a.attachedPacks = a.attachedPacks.filter(id => !!soulPackPass(a,id))
        for (const item of s.items) {
          if (item.wardrobeSoulId !== a.id) continue
          item.owner = actor
          item.marketRev++
        }
        if (a.equipment) a.revision++
        r.results.wardrobeDelivery = p.wardrobeDelivery
        if (p.assetSnapshot) r.results.assetSnapshot = clone(p.assetSnapshot)
      }
      delete a.listingPresentation
      a.owner = actor
      a.price = null
      a.marketRev++
      r.results.assetId = a.id
      r.results.delivery = p.type
      return
    }
    case 'closeEquipment':
    case 'reopenEquipment':
      throw new Error('Wardrobe stays enabled. Change or remove individual selections from the Wardrobe.')
    case 'equip':
    case 'moveWardrobeItem':
    case 'attachPack':
    case 'saveLoadout':
    case 'renameLoadout':
    case 'deleteLoadout':
    case 'renewLoadouts':
    case 'sprite':
    case 'spriteActive':
    case 'memory':
    case 'skills':
    case 'grant':
    case 'revoke':
    case 'accessPrice': {
      const a = ownerAsset(s, 'soul', p.id)
      if (step.action === 'memory') {
        if (!a || !canRead({ ...s, role: actor },a,'append-memory')) throw new Error('The append-memory grant has expired or changed.')
      } else verifyOwner(a, actor)
      if (a.epoch !== p.epoch) throw new Error('Soul ownership changed.')
      if (['equip', 'attachPack', 'moveWardrobeItem'].includes(step.action) && (!a.equipment || a.price !== null)) throw new Error('Wardrobe actions require an unlisted compatible Soul.')
      if (step.action.endsWith('Loadout') || step.action === 'renewLoadouts') {
        if (p.libraryRevision !== a.libraryRevision) throw new Error('Library revision changed. Query and rebase the saved request.')
        if (step.action === 'saveLoadout') {
          if (a.loadouts.length >= 12) throw new Error('The named loadout library is full.')
          a.loadouts.push({ id: idFor(s, 'loadout'), name: p.name, look: clone(p.look), itemRefs: clone(p.itemRefs || {}), styles: clone(p.styles || {}), tints: clone(p.tints || {}), revision: p.revision })
        }
        if (step.action === 'renameLoadout') {
          const row = a.loadouts.find(l => l.id === p.rowId)
          if (!row) throw new Error('Saved loadout was removed.')
          row.name = p.name
        }
        if (step.action === 'deleteLoadout') a.loadouts = a.loadouts.filter(l => l.id !== p.rowId)
        a.libraryRevision++
      }
      if (step.action === 'equip') {
        if (a.revision !== p.revision) throw new Error('Equipment revision changed. Refresh and review again.')
        verifyEquipmentTarget(s,a,p,actor)
        for (const id of new Set(Object.values(p.itemRefs || {}))) {
          const item = ownerAsset(s,'item',id)
          if (item && !item.wardrobeSoulId && !Object.values(a.equippedItems).includes(id)) {
            item.wardrobeSoulId = a.id
            item.marketRev++
          }
        }
        a.equipment = clone(p.look)
        a.equippedItems = clone(p.itemRefs || {})
        a.equippedStyles = clone(p.styles || {})
        a.equippedTints = clone(p.tints || {})
        a.revision++
      }
      if (step.action === 'moveWardrobeItem') {
        const item = ownerAsset(s,'item',p.itemId)
        verifyOwner(item,actor,p.itemRevision)
        if (a.revision !== p.revision || item.price !== null) throw new Error('The wardrobe or Item changed. Review this move again.')
        if (p.direction === 'store') {
          if (item.wardrobeSoulId) throw new Error('This Item is already in a wardrobe.')
          const slots = equipmentSlots(a.tracks || defaultParts(),a.wardrobeDefinition).filter(track => track.equipment)
          const slot = slots.find(track => !itemCompatibility(s,item,a,track.key)) || slots.find(track=>track.partKey===item.slot)
          if (!slot) throw new Error('This Soul has no compatible wardrobe slot for this Item.')
          const issue = itemCompatibility(s,item,a,slot.key)
          if (issue) throw new Error(issue)
          item.wardrobeSoulId = a.id
        } else if (p.direction === 'return') {
          if (item.wardrobeSoulId !== a.id || item.soulBound) throw new Error('This Item cannot be returned to the wallet.')
          for (const track of equipmentSlots(a.tracks || defaultParts(),a.wardrobeDefinition)) {
            if (a.equippedItems[track.key] !== item.id) continue
            clearEquipmentSlot(a,track.key)
            if (a.wardrobeDefinition?.explicitEquipment && track.required) a.equipment[track.key] = track.defaultItem
          }
          delete item.wardrobeSoulId
        } else {
          throw new Error('Choose a wardrobe inventory move.')
        }
        item.marketRev++
        a.revision++
        r.results.soulId = a.id
        r.results.movedItemId = item.id
      }
      if (step.action === 'attachPack') {
        if (!makerAccess(s,actor,a.makerId,a.makerVersion)) throw new Error('Acquire Maker access for this bound release before attaching a Pack.')
        if (p.revision != null && a.revision !== p.revision) throw new Error('Equipment revision changed. Refresh and review again.')
        if (!s.packs.some(pack => pack.id === p.packId && sourceMatches(pack,a) && packUsableOnSoul(s,actor,pack,a))) throw new Error('An eligible Pack is required.')
        if (a.attachedPacks.includes(p.packId)) throw new Error('This Pack is already attached.')
        a.attachedPacks.push(p.packId)
        a.revision++
      }
      if (step.action === 'sprite') a.sprites.push({ id: idFor(s, 'sprite'), ...p.sprite })
      if (step.action === 'spriteActive') {
        if (p.spriteId && !a.sprites.some(x => x.id === p.spriteId)) throw new Error('Sprite version is missing.')
        a.activeSprite = p.spriteId
      }
      if (step.action === 'memory') a.memories.push({ id: idFor(s, 'memory'), text: p.text })
      if (step.action === 'skills') a.skills = p.ref
      if (step.action === 'grant') a.grants.push({ id: idFor(s, 'grant'), address: p.address, scopes: p.scopes, expiry: p.expiry })
      if (step.action === 'revoke') {
        a.grants = a.grants.flatMap(g => {
          if (g.id !== p.grantId) return [g]
          const scopes = g.scopes.filter(scope => !p.scopes.includes(scope))
          return scopes.length ? [{ ...g, scopes }] : []
        })
      }
      if (step.action === 'accessPrice') {
        if (p.price == null) delete a.accessPrices[p.scope]
        else a.accessPrices[p.scope] = { price: p.price, hours: p.hours }
      }
      r.results.soulId = a.id
      return
    }
    case 'buyContent': {
      const a = ownerAsset(s, 'soul', p.id)
      const offer = a?.accessPrices[p.scope]
      if (!offer || offer.price !== step.amount || offer.hours !== p.hours || a.epoch !== p.epoch || a.owner === actor) throw new Error('The access quote changed.')
      if (canRead({...s,role:actor},a,p.scope)) throw new Error('This wallet already has access to this content.')
      a.grants.push({ id: idFor(s, 'grant'), address: roles[actor].address, scopes: [p.scope], expiry: offer.hours ? new Date(Date.now() + offer.hours * 3600000).toISOString() : '', purchased: true })
      const split = splitPrice(a, 'content', step.amount)
      credit(s, a.owner, split.seller)
      credit(s, 'protocol', split.protocol)
      r.results.soulId = a.id
      return
    }
    case 'bookmark': {
      const list = s.bookmarks[actor] || []
      s.bookmarks[actor] = list.includes(p.ref) ? list.filter(id => id !== p.ref) : [...list, p.ref]
      return
    }
    case 'withdraw': {
      if (s.revenue[actor] !== p.amount || p.amount <= 0) throw new Error('Available earnings changed.')
      s.balances[actor] = rounded(s.balances[actor] + p.amount)
      s.revenue[actor] = 0
      for (const row of s.earnings) if (row.wallet === actor && !row.withdrawal) row.withdrawal = r.id
      s.withdrawals[actor] = rounded((s.withdrawals[actor] || 0) + p.amount)
      return
    }
    default: throw new Error('Unrecognized operation.')
  }
}
export function advance(s, requestId, command) {
  const r = s.requests.find(x => x.id === requestId)
  if (!r || !s.connected || r.actor !== s.role) throw new Error('Connect the wallet that prepared this request.')
  if (command === 'query') {
    r.queries++
    if (r.status !== 'unknown') return r
    command = 'settle'
  }
  if (!inProgress(r)) return r
  if (retiredApproval(r.kind)) {
    r.status = 'archived'
    r.error = retiredApprovalMessage
    return r
  }
  if (command === 'archive') {
    if (r.kind === 'collection' && r.results.collectionId && r.status !== 'unknown') throw new Error('A partially issued Collection must resume its remaining member batches.')
    if (r.status === 'unknown') throw new Error('Query the original signed transaction before stopping.')
    r.status = 'archived'
    return r
  }
  if (command === 'rebase') {
    if (r.status === 'unknown') throw new Error('Query the original signed transaction before rebasing.')
    if (!r.kind.toLowerCase().includes('loadout')) throw new Error('Only the loadout library supports rebase.')
    const asset = ownerAsset(s, 'soul', r.payload.id)
    verifyOwner(asset, r.actor)
    if (r.payload.rowId && !asset.loadouts.some(l => l.id === r.payload.rowId)) throw new Error('The saved loadout no longer exists.')
    r.status = 'archived'
    return makeRequest(s, { ...r, payload: { ...r.payload, libraryRevision: asset.libraryRevision } })
  }
  if (command === 'resume') {
    if (r.status === 'unknown') return r
    if (r.status === 'failed') r.attempts++
    r.status = 'review'
    return r
  }
  if (r.status !== 'review' && !(r.status === 'unknown' && command === 'settle')) throw new Error('Resume the original request first.')
  if (command === 'confirm' || command === 'unknown') {
    const quoteIssue = requestQuoteIssue(s,r)
    if (quoteIssue) {
      r.status = 'failed'
      r.error = quoteIssue
      return r
    }
    assertNoUnknownEquipmentConflict(s,r)
  }
  if (['cancelled', 'rejected', 'failed', 'unknown'].includes(command)) {
    r.status = command
    if (command === 'unknown') r.signed = `${r.id}/${r.cursor + 1}/${r.attempts}`
    return r
  }
  const step = r.phases[r.cursor]
  const next = clone(s)
  const candidate = next.requests.find(x => x.id === requestId)
  try {
    commitPhase(next, candidate, step)
  } catch (error) {
    r.status = 'failed'
    r.error = error.message
    r.errorCode = error.code || null
    return r
  }
  const receipt = {
    ref: candidate.signed || `${r.id}/${r.cursor + 1}/${r.attempts}`,
    actor: r.actor, action: step.title, kind: r.kind, amount: step.amount,
    at: new Date().toISOString(), requestId: r.id,
    asset: candidate.results.soulId || candidate.results.assetId || candidate.results.collectionId || pId(candidate),
  }
  candidate.receipts.push(receipt)
  next.activities.unshift(receipt)
  candidate.cursor++
  candidate.signed = null
  candidate.error = null
  candidate.errorCode = null
  candidate.status = candidate.cursor >= candidate.phases.length ? 'complete' : 'review'
  Object.assign(s, next)
  return candidate
}
const pId = r => r.payload.id || r.payload.makerId || r.payload.packId || '—'
export function canRead(s, soul, scope) {
  return s.connected && (soul.owner === s.role || soul.grants.some(g => g.address === roles[s.role].address && g.scopes.includes(scope) && (!g.expiry || Date.parse(g.expiry) > Date.now())))
}
export function layerSpec(look, parts = defaultParts(), styles = {}, itemRefs = {}) {
  if (!look) return []
  const keys = new Set(parts.map(p => p.key))
  return parts.flatMap(part => {
    const itemKey = look[part.key]
    if (!part.visible || !itemKey || itemKey === 'none') return []
    const item = part.items.find(x => x.id === itemKey)
    const style = item?.styles.find(x => x.id === styles[part.key]) || item?.styles[0]
    const sourcePart = part.partKey || part.key
    const fallback = names[sourcePart]?.[itemKey] && itemLayer(sourcePart, itemKey)
    if (!style && !fallback) return []
    if (style?.visible === false || (style?.condition && !Object.entries(look).some(([key,value]) => keys.has(key) && `${key}:${value}` === style.condition))) return []
    return [{ slot: part.key, ...style, asset: style?.asset || fallback, ref: itemRefs[part.key] }]
  }).filter(l => l.asset)
}
