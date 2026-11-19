export const slotPart = key => key.split('@')[0]
export const isSlot = (part, data = {}) => data.explicitEquipment ? part.wardrobeMode === 'SLOT' : true
export const capacityOf = part => part.wardrobeMode === 'SLOT' ? Number(part.capacity || 1) : 1
export const publicStyle = style => style.visible !== false && !!style.asset
export function wardrobeDefinition(data) {
  return data && {
    explicitEquipment: !!data.explicitEquipment, composable: data.composable,
    itemAssetization: data.itemAssetization ?? true,
    width: data.width, height: data.height, colors: data.colors || [], rules:data.rules || [], parts: data.parts || [],
  }
}
export function equipmentSlots(parts, definition = {}) {
  return parts.flatMap(part => {
    if (!isSlot(part,definition)) return [{ ...part, equipment: false }]
    return Array.from({ length: capacityOf(part) }, (_,i) => ({
      ...part, equipment: true, key: i ? part.key + '@' + (i+1) : part.key, partKey:part.key,
      name: capacityOf(part) > 1 ? part.name + ' · ' + (i + 1) : part.name, required: !i && part.required,
    }))
  })
}
export function selectionExcluded(data,look) {
  const selected = new Set(Object.entries(look || {}).map(([key,value]) => key + ':' + value))
  return (data.rules || []).some(([a,b]) => selected.has(a) && selected.has(b))
}
export function definitionErrors(data) {
  if (!data?.composable || !data.explicitEquipment) return []
  const parts = data.parts.filter(p => isSlot(p,data))
  const errors = []
  if (!parts.length) errors.push('Configure at least one Wardrobe Slot.')
  for (const part of parts) {
    const usable = part.items.some(i => i.styles.some(publicStyle))
    if (!usable) errors.push(part.name + ' needs a visible PNG style.')
    if (!Number.isInteger(+part.capacity) || +part.capacity < 1 || +part.capacity > 3) errors.push(part.name + ' needs capacity 1–3 in this demo.')
    if (part.required && !part.items.some(i => i.id === part.defaultItem && i.styles.some(s => publicStyle(s) && !s.condition))) {
      errors.push(part.name + ' needs an included unconditional default.')
    }
  }
  return errors
}
export function starterSelection(parts) {
  return Object.fromEntries(parts.map(p => [p.key,p.defaultItem || p.items.find(i => i.styles.some(publicStyle))?.id || 'none']))
}
export function makerRelease(state,id,version) {
  const maker = state.makers.find(m => m.id === id)
  const release = version ? maker?.versions.find(v => v.number === version) : maker?.versions.at(-1)
  return release && { maker,release,data:release.data }
}
export function hasDeclaredSlots(data) {
  return data?.composable === true && data.parts?.some(part => part.wardrobeMode === 'SLOT')
}
// A mint is bound to one release. A missing version must never resolve to the latest draft.
export function wardrobeSetupPolicy(state,soul) {
  if (soul?.original) return {mode:'enabled',message:'Wardrobe is permanently enabled.'}
  if (!soul?.makerId && ['Direct create','Import','Collection member','Personal Join'].includes(soul?.origin))
    return {mode:'upload',message:'The current holder can permanently enable slots on this Soul using aligned artwork.'}
  const data = soul?.makerId && Number.isInteger(soul.makerVersion) && soul.makerVersion > 0
    && makerRelease(state,soul.makerId,soul.makerVersion)?.data
  if (!data || typeof data.composable !== 'boolean' || !Array.isArray(data.parts)
    || data.composable && !data.parts.some(part => ['FIXED','SLOT'].includes(part.wardrobeMode)))
    return {mode:'unknown',message:'No verified slot declaration is available for this Soul. You can create a separate Soul in Animacraft.'}
  const release = soul.makerId + ' · V' + soul.makerVersion
  if (!hasDeclaredSlots(data))
    return {mode:'fixed',message:release + ' declares no equipment slots for this Soul. To dress a new version, create a separate Soul in Animacraft.'}
  return {mode:'release',message:'This Soul can use only the slots declared by ' + release + '.'}
}
export const makerWardrobeLocked = maker => !!maker.versions.some(v => v.data.composable)
export function syncMakerWardrobeDraft(maker) {
  if (maker.draft.composable || !makerWardrobeLocked(maker)) return
  const published = maker.versions.findLast(v => v.data.composable).data
  const draft = maker.draft
  draft.composable = true
  draft.explicitEquipment = !!published.explicitEquipment
  draft.itemAssetization = published.itemAssetization
  draft.parts = draft.parts.map(p => {
    const old = published.parts.find(part => part.key === p.key)
    return old ? { ...p,wardrobeMode:old.wardrobeMode,capacity:old.capacity,defaultItem:old.defaultItem } : p
  })
}
export const sourceMatches = (ref,soul) => ref.makerId === soul.makerId && (!ref.makerVersion || ref.makerVersion === soul.makerVersion)
export function partOf(data,key) {
  return data?.parts?.find(p => p.key === slotPart(key))
}
export const legacyRevocationIssue = product => product.type === 'External Item' && product.admission === 'Revoked'
  ? 'External Product admission was revoked for this release.' : ''

export function externalPlacementIssue(state,item) {
  if (item.type !== 'External Item' || !item.productId) return ''
  const product = state.products?.find(p => p.id === item.productId)
  if (!product) return 'Product definition is unavailable.'
  return legacyRevocationIssue(product)
}
function matchesAdoptedSpec(item,soul,key) {
  const partKey=slotPart(key)
  const spec=soul.adoptedSlots?.[partKey] || partOf(soul.wardrobeDefinition,partKey)?.adoptedSpec
  return !!spec && item.makerId===spec.makerId && item.makerVersion===spec.version && item.slot===spec.partKey
}
export function slotItemPartMatches(item,soul,key) {
  return !!key && (item.slot===slotPart(key) || matchesAdoptedSpec(item,soul,key))
}
export function itemCompatibility(state,item,soul,key = item.slot) {
  if (!slotItemPartMatches(item,soul,key)) return 'Different Part'
  if (item.makerId && !sourceMatches(item,soul) && !matchesAdoptedSpec(item,soul,key)) return 'Different Maker or release'
  if (!item.makerId && soul.wardrobeSource === 'Uploaded layers') return 'Choose a Component published for this uploaded source'
  const definition = soul.wardrobeDefinition
  const part = definition && partOf(definition,key)
  if (definition && (!part || !isSlot(part,definition))) return 'This Part is fixed'
  if (!matchesAdoptedSpec(item,soul,key) && definition?.itemAssetization === false && item.type === 'Base Item') return 'Base item assets are disabled for this release'
  if (item.productId && !state.products?.some(p => p.id === item.productId)) return 'Product definition is unavailable.'
  return externalPlacementIssue(state,item)
}
export function packStyles(pack) {
  return Array.isArray(pack.styles) ? pack.styles : pack.slots.map(slot => ({
    id:'legacy-' + slot, slot, label:pack.styleName || pack.name, asset:pack.asset || './assets/layers/' + slot + '-' + pack.edition + '.png',
  }))
}
export const packItemKey = (pack, style) => pack.styles?.length ? pack.id + '/' + style.id : pack.id
export const packIdFor = key => typeof key === 'string' && key.startsWith('PACK-') ? key.split('/')[0] : null
export function heldPackPass(state,role,id) {
  const record = state.entitlements[role + '/' + id]
  if (record === true) return { id:'PASS-' + id + '-' + role, packId:id, owner:role, migrated:true }
  return record || null
}
export function makerAccess(state,role,makerId,version) {
  const m = makerRelease(state,makerId,version)
  return !!m && (!Number(m.data.accessFee) || m.maker.owner === role || !!state.entitlements[role + '/' + makerId + '/' + version])
}
export function isPaidPack(pack) {
  return (pack?.accessKind || (pack?.price > 0 ? 'PAID' : 'FREE')) === 'PAID'
}

export function soulPackIssue(pack, soul) {
  if (!pack?.makerId || !pack.slots?.length) return 'This Pack has no available wardrobe slots.'
  if (soul?.makerId !== pack.makerId) return 'This Soul comes from a different Maker.'
  if (soul.makerVersion !== (pack.makerVersion ?? 1)) return 'This Soul uses V' + soul.makerVersion + '. This Pack requires V' + (pack.makerVersion ?? 1) + '.'
  if (!soul.equipment) return 'This Soul has no enabled wardrobe.'
  const definition = soul.wardrobeDefinition || { parts:soul.tracks }
  const missing = pack.slots.filter(key => {
    const part = partOf(definition,key)
    return part ? !isSlot(part,definition) : key !== pack.extensionPart?.key
  })
  return missing.length ? 'This wardrobe has no compatible ' + missing.join(', ') + ' slot.' : ''
}

export const soulPackCompatible = (pack,soul) => !soulPackIssue(pack,soul)

export function soulPackPass(soul, packId) {
  return soul?.packPasses?.[packId]
}

export function packPlayerPath(pack, soulId) {
  const path='/ac/player/'+pack.makerId+'/v'+(pack.makerVersion ?? 1)+'/'+pack.id
  return soulId ? path+'/'+soulId : path
}

export function packUsableOnSoul(state, role, pack, soul) {
  return soul.owner === role && soulPackCompatible(pack,soul) && !!soulPackPass(soul,pack.id)
}

export function packOwned(state,role,pack) {
  if (!pack || pack.status !== 'Published' || isPaidPack(pack)) return false
  if (pack.creator === role) return true
  if (heldPackPass(state,role,pack.id)) return true
  return pack.accessKind === 'INCLUDED_WITH_MAKER' && makerAccess(state,role,pack.makerId,pack.makerVersion)
}
export function packCompletionQuote(state,role,ids) {
  const rows = [...new Set(ids)].map(id => {
    const pack = state.packs.find(p => p.id === id)
    if (!pack || !packOwned(state,role,pack)) throw new Error('A selected Pack is missing access in this wallet.')
    const policy = pack.completion || { mode:'UNLIMITED_FREE' }
    const used = state.packUsage?.[id]?.[role] || 0
    const total = Object.values(state.packUsage?.[id] || {}).reduce((sum,count) => sum + count,0)
    if (policy.totalCap && total >= policy.totalCap) throw new Error(pack.name + ' has reached its completion cap.')
    const needsFee = policy.mode === 'PAID_EVERY_TIME' || policy.mode === 'FREE_QUOTA_THEN_PAID' && used >= policy.freeQuota
    if (policy.mode === 'FREE_QUOTA_THEN_BLOCK' && used >= policy.freeQuota) throw new Error(pack.name + ' has no free completions left for this wallet.')
    return { id, name:pack.name, creator:pack.creator, amount:needsFee ? Number(policy.price) : 0, used, remaining:policy.freeQuota ? Math.max(0,policy.freeQuota-used) : null }
  })
  return rows
}
export function packDraftErrors(d, validSlots) {
  const errors = []
  if (!d.name.trim()) errors.push('Enter a Pack name.')
  if (!d.styles?.length && !d.gift && !d.reservationKey) errors.push('Add a reusable style, reserve an expansion slot, or choose a portable gift.')
  if (d.styles?.some(s => !s.label?.trim() || !s.asset || !validSlots.includes(s.slot))) errors.push('Each reusable style needs a PNG, label and compatible slot.')
  if (d.accessKind === 'PAID' && (!Number.isFinite(+d.price) || +d.price <= 0 || +d.price > 100)) errors.push('Set a positive access price up to 100 demo USDC.')
  if (isPaidPack(d)) return errors
  const policy = d.completion
  if (['PAID_EVERY_TIME','FREE_QUOTA_THEN_PAID'].includes(policy.mode) && (!(policy.price > 0) || policy.price > 100)) errors.push('Set a positive completion fee up to 100 demo USDC.')
  if (policy.mode.startsWith('FREE_QUOTA') && (!Number.isInteger(policy.freeQuota) || policy.freeQuota < 1 || policy.freeQuota > 100)) errors.push('Free quota must be 1–100 per wallet.')
  if (policy.totalCap && (!Number.isInteger(policy.totalCap) || policy.totalCap > 1000 || policy.totalCap < 0)) errors.push('Total completion cap must be 0–1,000.')
  if (policy.mode.startsWith('FREE_QUOTA') && policy.totalCap > 0 && policy.totalCap < policy.freeQuota) errors.push('The total completion cap must cover the free quota per wallet.')
  return errors
}
