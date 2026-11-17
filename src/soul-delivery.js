import { equipmentSlots, packIdFor, packStyles } from './equipment.js'
import { legacyWalletMounts, mountedSlot, wardrobeItems } from './wardrobe-custody.js'

export function soulDelivery(state, soul) {
  const items = wardrobeItems(state,soul)
  const slots = equipmentSlots(soul.tracks || soul.wardrobeDefinition?.parts || [], soul.wardrobeDefinition)
  return {
    soulId: soul.id,
    makerId: soul.makerId || null,
    makerVersion: soul.makerVersion || null,
    wardrobe: Boolean(soul.original),
    paidPacks: Object.values(soul.paidPackPasses || {}).map(pass => ({
      id: pass.id,
      packId: pass.packId,
      name: state.packs.find(pack => pack.id === pass.packId)?.name || pass.packId,
    })).sort((a, b) => a.packId.localeCompare(b.packId)),
    items: items.map(item => ({
      id: item.id,
      name: item.name,
      slot: mountedSlot(soul,item.id) || null,
      bound: Boolean(item.soulBound),
    })).sort((a, b) => a.id.localeCompare(b.id)),
    wearing: slots.filter(slot => slot.equipment && soul.equipment?.[slot.key] && soul.equipment[slot.key] !== 'none').map(slot => {
      const key = soul.equipment[slot.key]
      const itemId = soul.equippedItems?.[slot.key] || null
      const pack = state.packs.find(pack => pack.id === packIdFor(key))
      const style = pack && packStyles(pack).find(style => key === pack.id + '/' + style.id || key === pack.id && style.slot === slot.partKey)
      return {
        slot: slot.key,
        name: slot.name,
        selection: key,
        label: items.find(item => item.id === itemId)?.name || slot.items.find(item => item.id === key)?.name || style?.label || key,
        itemId,
        styleId: soul.equippedStyles?.[slot.key] || null,
        tint: soul.equippedTints?.[slot.key] || null,
      }
    }),
  }
}

export function sameSoulDelivery(left, right) {
  return !!left && !!right && JSON.stringify(left) === JSON.stringify(right)
}

export function soulDeliveryIssue(state,soul) {
  const [walletItem] = legacyWalletMounts(state,soul)
  return walletItem ? 'Transfer ' + walletItem + ' into this Wardrobe or unequip it before listing the Soul.' : ''
}
