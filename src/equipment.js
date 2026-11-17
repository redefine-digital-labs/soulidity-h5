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
  const revoked = legacyRevocationIssue(product)
  if (revoked) return revoked
  if (product.status === 'Paused') return 'External Product is paused.'
  if (product.status === 'Archived') return 'External Product is archived.'
  return ''
}
export function itemCompatibility(state,item,soul,key = item.slot) {
  return itemSlotIssue(state,item,soul,key) || externalPlacementIssue(state,item)
}
export function itemSlotIssue(state,item,soul,key = item.slot) {
  if (item.slot !== slotPart(key)) return 'Different Part'
  if (item.makerId && !sourceMatches(item,soul)) return 'Different Maker or release'
  if (!item.makerId && soul.wardrobeSource === 'Uploaded layers') return 'Choose a Component published for this uploaded source'
  const definition = soul.wardrobeDefinition
  const part = definition && partOf(definition,key)
  if (definition && (!part || !isSlot(part,definition))) return 'This Part is fixed'
  if (definition?.itemAssetization === false && item.type === 'Base Item') return 'Base item assets are disabled for this release'
  if (item.productId && !state.products?.some(p => p.id === item.productId)) return 'Product definition is unavailable.'
  return ''
}
export function packStyles(pack) {
  return pack.styles?.length ? pack.styles : pack.slots.map(slot => ({
    id:'legacy-' + slot, slot, label:pack.styleName || pack.name, asset:pack.asset || './assets/layers/' + slot + '-' + pack.edition + '.png',
  }))
}
export const packItemKey = (pack, style) => pack.styles?.length ? pack.id + '/' + style.id : pack.id
export const packIdFor = key => typeof key === 'string' && key.startsWith('PACK-') ? key.split('/')[0] : null
export function isPaidPack(pack) {
  return !!pack && (pack.accessKind === 'PAID' || !pack.accessKind && pack.price > 0)
}
export function paidPackCompatibility(state, pack, soul) {
  if (!soul?.original || !soul.equipment) return 'Choose a Soul with an enabled Wardrobe.'
  if (soul.makerId !== pack.makerId || soul.makerVersion !== (pack.makerVersion || 1)) {
    return 'Choose a Soul from this exact Maker release.'
  }
  const definition = soul.wardrobeDefinition || makerRelease(state,soul.makerId,soul.makerVersion)?.data
  const parts = soul.tracks || definition?.parts || []
  const supportedParts = equipmentSlots(parts,definition).filter(slot => slot.equipment).map(slot => slot.partKey)
  if (!definition?.composable || !pack.slots?.length || pack.slots.some(part => !supportedParts.includes(part))) {
    return 'This Soul’s Wardrobe does not support the Pack’s Parts.'
  }
  return ''
}
export function soulPackPass(soul, packId) {
  const pass = soul?.packPasses?.[packId]
  return pass && pass.soulId === soul.id && pass.packId === packId ? pass : null
}
export const packAccessKey = (packId,soulId) => 'pack-access/' + packId + (soulId ? '/' + soulId : '')
export function paidPackPurchaseIssue(state, pack, soul, role) {
  if (!soul || soul.owner !== role) return 'Choose a compatible Soul this wallet currently holds.'
  const incompatible = paidPackCompatibility(state,pack,soul)
  if (incompatible) return incompatible
  if (soul.price !== null) return 'Delist this Soul before buying a Pack for its wardrobe.'
  if (soulPackPass(soul,pack.id)) return 'This Soul already has this Pack.'
  return ''
}
export function heldPackPass(state,role,id) {
  const record = state.entitlements[role + '/' + id]
  if (record === true) return { id:'PASS-' + id + '-' + role, packId:id, owner:role, migrated:true }
  return record || null
}
export function makerAccess(state,role,makerId,version) {
  const m = makerRelease(state,makerId,version)
  return !!m && (!Number(m.data.accessFee) || m.maker.owner === role || !!state.entitlements[role + '/' + makerId + '/' + version])
}
export function packOwned(state,role,pack,soul) {
  if (!pack || pack.status !== 'Published') return false
  if (isPaidPack(pack)) return soul?.owner === role && !!soulPackPass(soul,pack.id) && !paidPackCompatibility(state,pack,soul)
  if (pack.creator === role) return true
  if (heldPackPass(state,role,pack.id)) return true
  return pack.accessKind === 'INCLUDED_WITH_MAKER' && makerAccess(state,role,pack.makerId,pack.makerVersion)
}
export function packCompletionQuote(state,role,ids) {
  const rows = [...new Set(ids)].map(id => {
    const pack = state.packs.find(p => p.id === id)
    if (isPaidPack(pack)) throw new Error('Choose a Maker style for Complete. Buy this paid Pack separately for a compatible Soul you hold.')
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
  if (!d.styles?.length || d.styles.some(s => !s.label.trim() || !s.asset || !validSlots.includes(s.slot))) errors.push('Add at least one PNG style for a compatible Part.')
  if (d.accessKind === 'PAID' && (!Number.isFinite(+d.price) || +d.price <= 0 || +d.price > 100)) errors.push('Set a positive access price up to 100 demo USDC.')
  const policy = d.completion
  if (['PAID_EVERY_TIME','FREE_QUOTA_THEN_PAID'].includes(policy.mode) && (!(policy.price > 0) || policy.price > 100)) errors.push('Set a positive completion fee up to 100 demo USDC.')
  if (policy.mode.startsWith('FREE_QUOTA') && (!Number.isInteger(policy.freeQuota) || policy.freeQuota < 1 || policy.freeQuota > 100)) errors.push('Free quota must be 1–100 per wallet.')
  if (policy.totalCap && (!Number.isInteger(policy.totalCap) || policy.totalCap > 1000 || policy.totalCap < 0)) errors.push('Total completion cap must be 0–1,000.')
  if (policy.mode.startsWith('FREE_QUOTA') && policy.totalCap > 0 && policy.totalCap < policy.freeQuota) errors.push('The total completion cap must cover the free quota per wallet.')
  return errors
}
