import { legacyRevocationIssue, publicStyle } from './equipment.js'

export const validSupplyCap = cap => Number.isSafeInteger(cap) && cap >= 0
export const remainingSupply = product => product.supplyCap ? Math.max(0,product.supplyCap - product.issued) : Infinity

export function issuanceIssue(product, styleId) {
  if (!product || product.status !== 'Active') return 'Issuance requires an active Item Product.'
  if (legacyRevocationIssue(product)) return legacyRevocationIssue(product)
  if (!remainingSupply(product)) return 'All instances in this edition have been issued.'
  if (!product.styles.some(style => style.id === styleId && publicStyle(style))) return 'Select one published Style for this instance.'
  return ''
}

// All distribution paths use this instance factory inside their existing atomic transaction.
export function issueProductInstance(state, product, {id, styleId, recipient, wardrobeSoulId, price = null, origin = 'Workshop'}) {
  const issue = issuanceIssue(product,styleId)
  if (issue) throw Error(issue)
  if (!id || state.items.some(item => item.id === id) || !Object.hasOwn(state.balances,recipient)) throw Error('Invalid Item ID or recipient.')
  if (price !== null && (!Number.isFinite(price) || price < 0 || price > 100 || Math.abs(price*100-Math.round(price*100))>1e-8)) throw Error('Choose a listing price from 0 to 100 demo USDC with at most two decimals.')
  if (wardrobeSoulId && (price !== null || !state.souls.some(soul => soul.id === wardrobeSoulId && soul.owner === recipient))) throw Error('The gift wardrobe must belong to the receiving wallet.')
  const style = product.styles.find(style => style.id === styleId)
  const instance = {
    id, productId:product.id, type:product.type, makerId:product.makerId, makerVersion:product.makerVersion,
    slot:product.slot, styleId, styleName:style.name, styles:[structuredClone(style)], cover:style.asset, name:product.name,
    description:product.description, swatches:structuredClone(product.swatches || []), creator:product.author,
    owner:recipient, price, marketRev:price === null ? 0 : 1, origin,
    ...(wardrobeSoulId ? { wardrobeSoulId } : {}),
  }
  state.items.unshift(instance)
  product.issued++
  product.revision++
  return instance
}

// V1 instances could contain all published styles. Preserve the worn appearance when known.
export function pinLegacyItemStyles(state) {
  for (const item of state.items) {
    if (item.styleId && item.styles?.length === 1 && item.styles[0].id === item.styleId) continue
    const candidates = item.styles?.length ? item.styles : state.products.find(p => p.id === item.productId)?.styles
    let wornId
    for (const soul of state.souls) {
      const placed = Object.entries(soul.equippedItems || {}).find(([,id]) => id === item.id)
      if (placed) { wornId = soul.equippedStyles?.[placed[0]]; break }
    }
    const explicit = [item.styleId,wornId,item.style].map(id => candidates?.find(style => style.id === id)).find(Boolean)
    const matched = explicit || candidates?.find(style => style.asset === item.cover) || candidates?.[0]
    const style = matched || (item.cover && {id:'default',name:'Default',asset:item.cover})
    if (!style) continue
    Object.assign(item,{styleId:style.id,styleName:style.name || style.label || style.id,styles:[structuredClone(style)],cover:style.asset})
  }
}
