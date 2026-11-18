import { isSlot, makerRelease, partOf } from './equipment.js'
import { issuanceIssue } from './item-issuance.js'

export function mintOffer(state, makerId, version) {
  const target = makerRelease(state,makerId,version)
  const gift = target?.release.mintGift || null
  const revision = target?.release.mintOfferRev || 0
  if (!gift) return {gift,revision,issue:''}
  const product = state.products.find(row => row.id === gift.productId)
  const style = product?.styles.find(row => row.id === gift.styleId)
  const part = partOf(target.data,product?.slot || '')
  const authorized = product && product.controller === target.maker.owner && product.makerId === makerId
    && product.makerVersion === version && part && isSlot(part,target.data)
  const issue = authorized ? issuanceIssue(product,gift.styleId) : 'The included Item offer is unavailable.'
  return {gift,revision,product,style,issue}
}

export function mintOfferIssue(offer,payload) {
  if (offer.revision !== (payload.mintOfferRev || 0) || offer.gift?.productId !== payload.mintGift?.productId
    || offer.gift?.styleId !== payload.mintGift?.styleId) return 'The included Item changed. Review the current Mint offer.'
  return offer.issue
}
