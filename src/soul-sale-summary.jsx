import React from 'react'
import { currency, roles } from './model'
import { Art, Composition, Meta } from './ui'

function InventoryList({ title, rows, empty }) {
  return <section className="sale-inventory-section">
    <h4>{title}</h4>
    {rows.length ? <ul className="sale-inventory">{rows.map(row => <li key={row.id}>
      {row.cover && <Art src={row.cover} alt=""/>}
      <span><strong>{row.name}</strong>{row.note && <small>{row.note}</small>}</span>
    </li>)}</ul> : <p className="muted">{empty}</p>}
  </section>
}

export function DeliveryInventory({ delivery, presentation, historical = false, seller = false, children }) {
  if (!delivery) return null
  const items = presentation?.items || delivery.items.map(item => ({
    ...item,position:item.position ? delivery.worn.find(slot => slot.id === item.position)?.part || item.position : null,
  }))
  const packs = presentation?.packs || delivery.passes
  const worn = presentation?.worn || delivery.worn.map(row => ({
    id:row.id, name:delivery.items.find(item => item.id === row.selection)?.name
      || delivery.passes.find(pack => pack.packId === row.selection)?.name || row.part + ' selection',part:row.part,
  }))
  return <section className="sale-delivery" aria-label="Soul delivery">
    <h3>{historical ? 'What you received' : 'Included with this Soul'}</h3>
    <p className="sale-wardrobe-status">Permanently enabled wardrobe</p>
    <InventoryList title="Soul-bound Packs" rows={packs.map(pack => ({...pack,note:<>{pack.slot && <span>Unlocked slot · {pack.slot}<br/></span>}{pack.styles?.length > 0 && <span>Reusable styles · {pack.styles.join(', ')}<br/></span>}
      {pack.gift ? <span>Portable gift · {pack.gift.name} · {pack.gift.styleName} · {pack.gift.id} · {pack.gift.status}</span> : 'Ready to use with this Soul'}</>}))} empty="No Packs bound to this Soul"/>
    <InventoryList title="Currently worn" rows={worn.map(slot => ({...slot,note:slot.part}))} empty="Base appearance"/>
    <InventoryList title="Stored in the wardrobe" rows={items.filter(item => !item.position).map(item => ({
      ...item,note:item.bound ? 'Permanently bound' : 'Available from this Soul’s wardrobe',
    }))} empty="No stored equipment"/>
    {!!presentation?.returnedItems?.length && <InventoryList title={seller ? 'You keep in your wallet' : 'Stays with the seller'} rows={presentation.returnedItems.map(item =>
      ({...item,note:'Returned to wallet · Excluded from this sale'}))}/>}
    {children}
    <details className="preview-detail sale-object-details">
      <summary>Object details</summary>
      <Meta rows={[
        ...(presentation ? [['Soul ID',presentation.id],['OC ID',presentation.ocId],
          ['Bound Maker release',presentation.makerId ? presentation.makerId + ' · V' + presentation.makerVersion : 'Original Soul']] : []),
        ['Equipment revision',delivery.revision],['Ownership epoch',delivery.epoch],
        ['Pack passes',delivery.passes.map(pass => pass.packId + ' · ' + pass.id).join(', ') || 'None'],
        ['Wardrobe Items',delivery.items.map(item => item.id + ' · ' + (item.position || 'Stored') + (item.bound ? ' · Permanently bound' : '')).join(', ') || 'None'],
        ['Worn selections',delivery.worn.map(slot => slot.part + ' · ' + slot.selection).join(', ') || 'None'],
        ...(presentation?.returnedItems?.length ? [['Excluded Items',presentation.returnedItems.map(item => item.id).join(', ')]] : []),
      ]}/>
    </details>
  </section>
}

export function SoulSaleSummary({ presentation, name, price, split, seller, delivery, historical = false }) {
  return <section className="sale-summary stack" aria-label={historical ? 'Soul purchase receipt' : 'Soul purchase summary'}>
    <div className="sale-hero">
      {presentation?.cover && <figure>{presentation.appearance
        ? <Composition {...presentation.appearance} label={presentation.name}/>
        : <Art src={presentation.cover} alt={presentation.name}/>}
        <figcaption>{historical ? 'Appearance at purchase' : 'Appearance included'}</figcaption></figure>}
      <div><h3>{presentation?.name || name}</h3>
        <p>{historical ? 'Received in My Souls' : 'Delivered to My Souls after purchase'}</p>
        {seller && <p className="muted">Seller · {roles[seller]?.name || seller}</p>}
        <div className="sale-total"><span>{historical ? 'Paid' : 'You pay'}</span><strong>{currency(price)}</strong></div>
        <small>Royalties and protocol fee are included.</small>
      </div>
    </div>
    {delivery ? <DeliveryInventory delivery={delivery} presentation={presentation} historical={historical}/>
      : <><p>{presentation?.slotPolicy || 'This sale includes the Soul with its original portrait. View Soul details for its slot policy.'}</p>
        {presentation && <details className="preview-detail sale-object-details"><summary>Object details</summary>
          <Meta rows={[[ 'Soul ID',presentation.id ],['OC ID',presentation.ocId],['Wardrobe','Not enabled']]}/>
        </details>}</>}
    {split && <details className="preview-detail sale-price-details"><summary>Price breakdown</summary>
      <Meta rows={[[ 'Total price',currency(split.price)],['Soul creator royalty',currency(split.creator)],
        ['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],
        ['Protocol fee',currency(split.protocol)],['Seller receives',currency(split.seller)]]}/>
    </details>}
    {historical && <p className="muted sale-history-note">This is your purchase record. Open Manage to see and change the Soul’s current wardrobe.</p>}
  </section>
}
