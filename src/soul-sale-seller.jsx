import React from 'react'
import { currency, roles } from './model'
import { Art, Composition, Meta } from './ui'
import { DeliveryInventory } from './soul-sale-summary'

export function SoulSellerCosts({ split, earnings, action, fee = .02, confirmed = false }) {
  const feeName = {list:'Listing fee',reprice:'Price update fee',delist:'Delisting fee'}[action] || 'Listing fee'
  const feeLabel = feeName + (confirmed ? ' paid' : ' due now')
  if (action === 'delist') return <section className="stack seller-sale-costs" aria-label="Price and fees">
    <Meta rows={[[ feeLabel,currency(fee) ]]} />
  </section>
  if (!split) return null
  return <section className="stack seller-sale-costs" aria-label="Price and fees">
    <div className="seller-sale-total"><span>{earnings ? 'You receive when sold' : 'Seller sale proceeds'}</span><strong>{currency(earnings?.total ?? split.seller)}</strong></div>
    <Meta rows={[[feeLabel,currency(fee)]]} />
    {!!earnings?.royalties && <p className="muted">Includes {currency(earnings.royalties)} in royalties paid to you.</p>}
    <details className="preview-detail"><summary>Sale fee breakdown</summary><Meta rows={[
      ['Buyer pays',currency(split.price)], ['Sale proceeds',currency(split.seller)],
      ['Soul creator royalty',currency(split.creator)], ['Maker royalty',currency(split.source)],
      ['Collection royalty',currency(split.collection)], ['Protocol fee',currency(split.protocol)],
    ]} /></details>
  </section>
}

export function SoulSellerSummary({ presentation, delivery, name, seller, historical = false, children }) {
  return <section className="stack seller-sale-summary" aria-label="Soul listing summary">
    <div className="sale-hero">
      {presentation?.cover && <figure>{presentation.appearance
        ? <Composition {...presentation.appearance} label={presentation.name}/>
        : <Art src={presentation.cover} alt={presentation.name} />}
        <figcaption>{historical ? 'Appearance at listing' : 'Appearance included'}</figcaption></figure>}
      <div><h3>{presentation?.name || name}</h3><p>{historical ? 'Reviewed for this listing' : 'Review what the buyer will receive'}</p>
        <p className="muted">Seller · {roles[seller]?.name || seller}</p></div>
    </div>
    {delivery ? <DeliveryInventory delivery={delivery} presentation={presentation} seller>{children}</DeliveryInventory>
      : <>{children}<p>{presentation?.slotPolicy || 'This sale includes the Soul with its original portrait. View Soul details for its slot policy.'}</p>
        {presentation && <details className="preview-detail"><summary>Object details</summary><Meta rows={[
          ['Soul ID',presentation.id], ['OC ID',presentation.ocId], ['Wardrobe','Not enabled'],
        ]}/></details>}</>}
    {!presentation?.returnedItems?.length && <p className="muted">{historical ? 'Wallet Items were excluded from this listing.' : 'Your wallet Items stay with you. Return any wardrobe Items you want to keep before listing.'}</p>}
  </section>
}

export function sellerEarnings(state, soul, split) {
  if (!split) return null
  const royalties = (soul.creator === soul.owner ? split.creator : 0)
    + (soul.sourceCreator === soul.owner ? split.source : 0)
    + (state.collections.find(collection => collection.id === soul.collectionId)?.owner === soul.owner ? split.collection : 0)
  return {royalties, total:Math.round((split.seller + royalties) * 10000) / 10000}
}
