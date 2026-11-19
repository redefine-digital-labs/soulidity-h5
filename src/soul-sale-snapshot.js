import { packGiftReceipt } from './pack-contents.js'
import { wardrobeSetupPolicy, equipmentSlots, packIdFor, packStyles } from './equipment.js'

export function soulAppearance(state,soul,outfit) {
  const look=outfit?.look || soul.equipment
  if(!look) return null
  const definition=soul.wardrobeDefinition || {}
  const slots=equipmentSlots(soul.tracks || definition.parts || [],definition)
  const refs=outfit?.itemRefs || soul.equippedItems || {}
  const stylesBySlot=outfit?.styles || soul.equippedStyles || soul.styleRefs || {}
  const renderParts = slots.map(slot => {
    const selection = look[slot.key]
    const item = state.items.find(item => item.id === refs[slot.key])
    const pack = state.packs.find(pack => pack.id === packIdFor(selection))
    const packStyle = pack && packStyles(pack).find(style =>
      style.slot === slot.partKey && (selection === pack.id || selection === pack.id + '/' + style.id))
    const sourceItem = slot.items.find(item => item.id === selection)
    const styles = item?.styles?.length ? item.styles : sourceItem?.styles || []
    const chosen = styles.find(style => style.id === stylesBySlot[slot.key]) || styles[0]
    const cover = chosen?.asset || item?.cover || packStyle?.asset
    return { key:slot.key,partKey:slot.partKey,visible:slot.visible !== false,
      items:cover ? [{ id:selection,styles:[structuredClone(chosen || { id:'default',asset:cover })] }] : [] }
  })
  return {look:structuredClone(look),styles:structuredClone(stylesBySlot),parts:renderParts,
    width:definition.width || 800,height:definition.height || 800,tint:soul.tint,tints:structuredClone(outfit?.tints || soul.equippedTints || {})}
}

// Capture display data with the order so later wardrobe edits do not rewrite its receipt.
export function soulSaleSnapshot(state, soul) {
  if (!soul) return null
  const definition = soul.wardrobeDefinition || {}
  const parts = soul.tracks || definition.parts || []
  const slots = equipmentSlots(parts,definition)
  const worn = slots.filter(slot => slot.equipment && soul.equipment?.[slot.key] && soul.equipment[slot.key] !== 'none').map(slot => {
    const selection = soul.equipment[slot.key]
    const itemId = soul.equippedItems?.[slot.key]
    const item = state.items.find(item => item.id === itemId)
    const pack = state.packs.find(pack => pack.id === packIdFor(selection))
    const packStyle = pack && packStyles(pack).find(style =>
      style.slot === slot.partKey && (selection === pack.id || selection === pack.id + '/' + style.id))
    const sourceItem = slot.items.find(item => item.id === selection)
    const style = (item || sourceItem)?.styles?.find(style => style.id === soul.equippedStyles?.[slot.key])
      || (item || sourceItem)?.styles?.[0]
    return { slot:slot.key, part:slot.name, id:itemId || selection, name:item?.name || packStyle?.label || sourceItem?.name || selection,
      cover:style?.asset || item?.cover || packStyle?.asset || null }
  })
  const returnedIds = new Set(state.requests.filter(request => request.status === 'complete'
    && request.kind === 'moveWardrobeItem' && request.payload.id === soul.id && request.payload.direction === 'return')
    .map(request => request.results.movedItemId || request.payload.itemId))
  const displayItem = item => ({ id:item.id,name:item.name,cover:item.cover || item.styles?.[0]?.asset || null })
  return {
    id:soul.id,name:soul.name,cover:soul.cover,ocId:soul.ocId,makerId:soul.makerId,makerVersion:soul.makerVersion,
    ...(!soul.original ? {slotPolicy:wardrobeSetupPolicy(state,soul).message} : {}),
    appearance:soulAppearance(state,soul),
    worn,
    items:state.items.filter(item => item.wardrobeSoulId === soul.id).map(item => ({
      ...displayItem(item),bound:!!item.soulBound,position:worn.find(slot => slot.id === item.id)?.part || null,
    })),
    packs:Object.values(soul.packPasses || {}).map(pass => {
      const pack = state.packs.find(pack => pack.id === pass.packId)
      return { id:pass.id,packId:pass.packId,slot:pack?.extensionPart?.name,styles:pack ? packStyles(pack).map(s => s.label) : [],...(pass.giftItemId ? {gift:packGiftReceipt(state,soul,pass)} : {}),name:pack?.name || pass.packId,cover:pack && packStyles(pack)[0]?.asset || null }
    }),
    returnedItems:state.items.filter(item => returnedIds.has(item.id) && item.owner === soul.owner && !item.wardrobeSoulId).map(displayItem),
  }
}
