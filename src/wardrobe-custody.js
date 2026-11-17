import { equipmentSlots, itemCompatibility, makerAccess } from './equipment.js'

export function wardrobeItems(state, soul) {
  return state.items.filter(item => item.wardrobeSoulId === soul.id)
}

export function mountedSlot(soul, itemId) {
  return Object.keys(soul.equippedItems || {}).find(key => soul.equippedItems[key] === itemId)
}

export function legacyWalletMounts(state, soul) {
  return Object.values(soul.equippedItems || {}).filter(id =>
    !state.items.some(item => item.id === id && item.wardrobeSoulId === soul.id))
}

export function wardrobeMoveIssue(state, soul, item, actor, direction) {
  if (!soul?.equipment || soul.owner !== actor || soul.price != null) {
    return 'Manage an unlisted Wardrobe from the current Soul holder wallet.'
  }
  if (!item || item.owner !== actor || item.price != null) {
    return 'The Component holder or listing changed. Refresh and review again.'
  }
  if (direction === 'withdraw') {
    if (item.wardrobeSoulId !== soul.id) return 'This Component is not in this Soul’s Wardrobe.'
    if (item.soulBound) return 'This Component is permanently bound to this Soul.'
    return ''
  }
  if (item.wardrobeSoulId) return 'This Component is already stored in a Soul’s Wardrobe.'
  const occupied = state.souls.find(other => mountedSlot(other, item.id))
  if (occupied && occupied.id !== soul.id) return 'Remove the Component from its current Soul first.'
  if (occupied) return '' // Accept custody of a legacy mount without changing its existing selection.
  const slot = equipmentSlots(soul.tracks || soul.wardrobeDefinition?.parts || [], soul.wardrobeDefinition)
    .find(track => track.equipment && track.partKey === item.slot)
  if (!slot) return 'This Soul has no matching equipment slot.'
  if (!makerAccess(state, actor, soul.makerId, soul.makerVersion)) {
    return 'Acquire Maker access for this bound release before transferring equipment.'
  }
  return itemCompatibility(state, item, soul, slot.key)
}

export function wardrobeDelivery(state, soul) {
  const slots = equipmentSlots(soul.tracks || soul.wardrobeDefinition?.parts || [], soul.wardrobeDefinition)
  return {
    permanent: !!soul.original,
    items: wardrobeItems(state, soul).map(item => ({
      id: item.id, name: item.name, slot: mountedSlot(soul, item.id) || null, bound: !!item.soulBound,
    })).sort((a, b) => a.id.localeCompare(b.id)),
    outfit: slots.filter(slot => slot.equipment && soul.equipment?.[slot.key] && soul.equipment[slot.key] !== 'none')
      .map(slot => ({
        slot: slot.key, name: slot.name, selection: soul.equipment[slot.key],
        itemId: soul.equippedItems?.[slot.key] || null, style: soul.equippedStyles?.[slot.key] || null,
        color: soul.equippedTints?.[slot.key] || null,
      })),
  }
}
