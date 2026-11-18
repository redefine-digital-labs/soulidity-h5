import { issuanceIssue } from './item-issuance.js'

// A Pack can deliver a persistent wardrobe license and one independently portable Item.
export function packGiftProduct(state, gift) {
  return gift && state.products?.find(product => product.id === gift.productId)
}
export function packGiftIssue(state, gift, makerId, version, slots, controller) {
  if (!gift) return ''
  const p = packGiftProduct(state,gift)
  if (!p || p.controller !== controller || p.makerId !== makerId || p.makerVersion !== version || !slots.includes(p.slot))
    return 'Choose a Product you control for a slot supplied by this Pack.'
  return issuanceIssue(p,gift.styleId)
}
export function packGiftDetail(state,pack) {
  const product = packGiftProduct(state,pack.gift)
  const style = product?.styles.find(s => s.id === pack.gift.styleId)
  return style && {name:product.name,styleName:style.name || style.id,asset:style.asset,slot:product.slot}
}
export function packGiftReceipt(state,soul,pass) {
  if (!pass?.giftItemId) return null
  const item = state.items.find(i => i.id === pass.giftItemId)
  const included = item?.wardrobeSoulId === soul.id
  return {id:pass.giftItemId,name:pass.giftName,styleName:pass.giftStyleName,cover:pass.giftCover,included,
    status:included ? Object.values(soul.equippedItems || {}).includes(item.id) ? 'Worn' : 'In wardrobe' : 'Taken out · excluded'}
}
