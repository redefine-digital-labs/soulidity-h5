import { ocSamples } from './samples.js'

export const STORAGE_KEY = 'ac-so-journey-v1'
export const roles = {
  creator: { name: 'Maker Creator', address: '0x' + 'ca'.repeat(32), caption: 'Publishes Makers and Expansion Packs' },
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
  { id: 'ITEM-BODY-B', kind: 'item', name: 'Arctic Vanguard B', type: 'Base Item', slot: 'body', style: 'b', cover: './assets/layers/body-b.png', owner: 'creator', creator: 'creator', price: 3.5, marketRev: 1 },
  { id: 'ITEM-GEAR-C', kind: 'item', name: 'Expedition Gear C', type: 'External Item', slot: 'gear', style: 'c', cover: './assets/layers/gear-c.png', owner: 'creator', creator: 'creator', price: 2.5, marketRev: 1, packId: 'PACK-ARCHIVE' },
]
const subjectPrefix = { maker: 'MAKER', soul: 'SOUL', collection: 'COLL', pack: 'PACK', loadout: 'LOOK', sprite: 'SPRITE', grant: 'GRANT', request: 'REQ' }
const clone = structuredClone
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
export function makerDraft(id, name, width = 800, height = 800, starter = 'TINY layers') {
  return {
    id, name, width, height, description: 'Make your own archive courier in the Neon Archive.', world: 'Neon Archive', tags: 'oc, archive',
    license: 'Personal use', parts: starter === 'Blank canvas' ? [] : defaultParts(),
    colors: [{ id: 'default', name: 'Original', value: '#77c7c2' }], rules: [],
    composable: true, accessFee: 0, completeFee: 0, royalty: 5, sourceRoyalty: 2, resaleRoyalty: 5,
    persona: 'Curious, composed and warm. Preserve the authorship and context of every story.',
    memory: 'First expedition through the Neon Archive.', draftAt: null,
  }
}
export function initialState() {
  const starter = makerDraft('MAKER-TINY', 'TINY man')
  const sample = newSoul('SOUL-DEMO-TINY', {
    name: 'TINY Starfarer', description: 'An archive courier from the Neon Archive.', cover: ART.a,
    origin: 'Animacraft', ocId: 'OC-DEMO-TINY', makerId: starter.id, makerVersion: 1, creator: 'player',
    sourceCreator: 'creator', royalty: 5, sourceRoyalty: 2, world: 'Neon Archive', look: basicLook,
    ...ocSamples[0], tags: 'oc, archive',
  }, 'player')
  const other = newSoul('SOUL-WAYFINDER', {
    name: 'TINY Wayfinder', cover: ART.way, description: 'A route-finding companion in the Neon Archive.',
    origin: 'Direct create', world: 'Neon Archive', royalty: 5, creator: 'creator', tags: 'oc, archive', ...ocSamples[1],
  }, 'creator')
  other.price = 12
  other.marketRev = 1
  return {
    version: 1, seq: 100, role: 'creator', connected: true,
    makers: [{ id: starter.id, owner: 'creator', status: 'Published', draft: starter, versions: [{ number: 1, data: starter, at: '2026-10-30T12:00:00Z' }], history: [] }],
    packs: [{ id: 'PACK-ARCHIVE', name: 'Archive Expedition Pack', makerId: starter.id, creator: 'creator', price: 4, slots: ['gear'], edition: 'c', description: 'Expedition Gear C for the TINY wardrobe.', status: 'Published' }],
    souls: [sample, other], items: clone(itemSeeds),
    collections: [{ id: 'COLL-ARCHIVE', name: 'TINY Archive Couriers', cover: ART.way, description: 'Archive couriers of the Neon Archive.', capacity: 6, floor: 4, royalty: 5,
      owner: 'creator', creator: 'creator', tradable: true, price: 18, marketRev: 1, members: [other.id] }],
    requests: [], players: {}, drafts: {}, balances: { creator: 100, player: 100, nft: 100, buyer: 100 }, revenue: {}, activities: [], bookmarks: {}, entitlements: {}, withdrawals: {},
  }
}
export function newSoul(id, p, owner) {
  const look = p.look ? clone(p.look) : null
  return {
    ...clone(p), id, stateId: 'STATE-' + id.slice(5), ocId: p.ocId || 'OC-' + id.slice(5),
    owner, creator: p.creator || owner, epoch: 0, price: null, marketRev: 0,
    original: look, equipment: look && clone(look), revision: 1, equippedItems: {}, equippedStyles: p.styleRefs || {}, equippedTints: {}, attachedPacks: [],
    loadouts: [], libraryRevision: 0, sprites: [], activeSprite: null,
    memories: p.memory ? [{ id: 'founding', text: p.memory }] : [], grants: [], accessPrices: {}, skills: p.skills || null,
  }
}
export function ownerAsset(s, type, id) {
  return s[{ soul: 'souls', item: 'items', collection: 'collections' }[type]]?.find(a => a.id === id)
}
const inProgress = r => !['complete', 'archived'].includes(r.status)
export const activeRequest = (s, key, actor = s.role) => s.requests.find(r => r.actor === actor && r.key === key && inProgress(r))
export function makeRequest(s, { key, kind, title, payload, phases, returnTo }) {
  if (!s.connected) throw new Error('Connect a demo wallet to continue.')
  const current = activeRequest(s, key)
  if (current) return current
  const record = { id: idFor(s, 'request'), actor: s.role, key, kind, title, payload: clone(payload), phases: clone(phases),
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
const credit = (s, who, n) => {
  if (who && n) s.revenue[who] = rounded((s.revenue[who] || 0) + n)
}
function spend(s, actor, amount) {
  if (!Number.isFinite(amount) || amount < 0 || s.balances[actor] < amount) throw new Error('Insufficient demo balance or invalid quote.')
  s.balances[actor] = rounded(s.balances[actor] - amount)
}
function verifyOwner(asset, actor, version) {
  if (!asset || asset.owner !== actor || (version !== undefined && asset.marketRev !== version)) throw new Error('Ownership or listing has changed. Query the receipt, then refresh your quote.')
}
function appendSoul(s, p, actor, collection = null) {
  if (collection && collection.members.length >= collection.capacity) throw new Error('This Collection is already full.')
  if (p.nftId && (originalNft.owner !== actor || s.souls.some(a => a.nftId === p.nftId))) throw new Error('This original NFT already has a Soul layer or belongs to another wallet.')
  const id = idFor(s, 'soul')
  const soul = newSoul(id, collection ? { ...p, collectionId: collection.id, collectionRoyalty: collection.royalty } : p, actor)
  if (p.listPrice) { soul.price = Number(p.listPrice); soul.marketRev++ }
  s.souls.unshift(soul)
  if (collection) collection.members.push(id)
  return id
}
function commitPhase(s, r, step) {
  const p = r.payload
  const actor = r.actor
  spend(s, actor, step.amount)
  switch (step.action) {
    case 'fee': return
    case 'publishMaker': {
      const m = s.makers.find(x => x.id === p.makerId && x.owner === actor)
      if (!m || m.versions.length !== p.priorVersion) throw new Error('The Maker version changed.')
      m.versions.push({ number: m.versions.length + 1, data: p.data, at: new Date().toISOString() })
      m.status = 'Published'
      r.results.makerId = m.id
      r.results.version = m.versions.length
      return
    }
    case 'publishPack': {
      const m = s.makers.find(x => x.id === p.makerId && x.owner === actor && x.status === 'Published')
      if (!m) throw new Error('Publish the source Maker before publishing its Pack.')
      const id = idFor(s, 'pack')
      s.packs.unshift({ ...p, id, creator: actor, status: 'Published' })
      r.results.packId = id
      return
    }
    case 'packAccess': {
      if (!s.packs.some(x => x.id === p.packId && x.price === step.amount)) throw new Error('Pack quote changed.')
      const key = actor + '/' + p.packId
      if (s.entitlements[key]) throw new Error('This wallet already has Pack access.')
      s.entitlements[key] = true
      credit(s, p.creator, step.amount)
      return
    }
    case 'makerAccess': {
      const key = actor + '/' + p.makerId + '/' + p.version
      if (s.entitlements[key]) throw new Error('This wallet already has Maker access.')
      s.entitlements[key] = true
      credit(s, p.creator, step.amount)
      return
    }
    case 'createSoul': {
      r.results.soulId = appendSoul(s, p, actor)
      if (r.kind === 'complete') credit(s, p.sourceCreator, p.completeFee)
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
      if (step.action !== 'delist' && (!Number.isFinite(p.price) || p.price <= 0)) throw new Error('Enter a valid positive listing price.')
      if (p.type === 'soul' && step.action !== 'delist' && p.price < (ownerAsset(s,'collection',a.collectionId)?.floor || 0)) throw new Error('The price is below the Collection member floor.')
      if (p.type === 'item' && s.souls.some(soul => Object.values(soul.equippedItems).includes(a.id))) throw new Error('Unequip this component before listing it.')
      if (p.type === 'collection' && !a.tradable) throw new Error('This right is permanently bound.')
      if (step.action === 'list' && p.type === 'soul' && a.equipment) {
        a.equipment = Object.fromEntries(slots.map(k => [k, 'none']))
        a.equippedItems = {}
        a.equippedStyles = {}
        a.equippedTints = {}
        a.revision++
      }
      a.price = step.action === 'delist' ? null : p.price
      a.marketRev++
      r.results.assetId = a.id
      return
    }
    case 'buy': {
      const a = ownerAsset(s, p.type, p.id)
      if (!a || a.owner === actor || a.owner !== p.seller || a.price !== p.price || a.marketRev !== p.marketRev) throw new Error('Listing changed. Open a fresh quote.')
      const split = splitPrice(a, p.type)
      credit(s, a.owner, split.seller)
      credit(s, a.creator, split.creator)
      credit(s, a.sourceCreator, split.source)
      credit(s, ownerAsset(s, 'collection', a.collectionId)?.owner, split.collection)
      credit(s, 'protocol', split.protocol)
      if (p.type === 'soul') {
        a.epoch++
        a.grants = []
        a.accessPrices = {}
        a.loadouts = []
        a.libraryRevision++
        a.attachedPacks = []
      }
      a.owner = actor
      a.price = null
      a.marketRev++
      r.results.assetId = a.id
      r.results.delivery = p.type
      return
    }
    case 'equip':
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
      if (['equip', 'attachPack'].includes(step.action) && (!a.equipment || a.price !== null)) throw new Error('Wardrobe actions require an unlisted compatible Soul.')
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
        for (const id of Object.values(p.itemRefs || {})) {
          const item = ownerAsset(s, 'item', id)
          verifyOwner(item, actor)
          if (item.price !== null || s.souls.some(other => other.id !== a.id && Object.values(other.equippedItems).includes(id))) {
            throw new Error('Remove the item from its other equipment or listing first.')
          }
        }
        a.equipment = clone(p.look)
        a.equippedItems = clone(p.itemRefs || {})
        a.equippedStyles = clone(p.styles || {})
        a.equippedTints = clone(p.tints || {})
        a.revision++
      }
      if (step.action === 'attachPack') {
        if (!s.packs.some(pack => pack.id === p.packId && pack.makerId === a.makerId && (pack.creator === actor || s.entitlements[actor + '/' + pack.id]))) throw new Error('An eligible Pack is required.')
        if (!a.attachedPacks.includes(p.packId)) a.attachedPacks.push(p.packId)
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
    const fallback = names[part.key]?.[itemKey] && itemLayer(part.key, itemKey)
    if (!style && !fallback) return []
    if (style?.visible === false || (style?.condition && !Object.entries(look).some(([key,value]) => keys.has(key) && `${key}:${value}` === style.condition))) return []
    return [{ slot: part.key, ...style, asset: style?.asset || fallback, ref: itemRefs[part.key] }]
  }).filter(l => l.asset)
}
