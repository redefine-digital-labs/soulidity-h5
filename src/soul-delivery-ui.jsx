import React from 'react'
import { Meta } from './ui'

export function SoulDelivery({ delivery }) {
  if (!delivery) return null
  return <section className="stack" aria-label="Soul delivery">
    <h3>Soul delivery</h3>
    <Meta rows={[
      ['Soul ID',delivery.soulId],
      ['Permanent Wardrobe',delivery.wardrobe ? 'Included' : 'Not enabled'],
      ...(delivery.makerId ? [['Bound Maker release',delivery.makerId + ' · V' + delivery.makerVersion]] : []),
      ['Paid Pack',delivery.paidPacks.length ? delivery.paidPacks.map(pass => <div key={pass.id}>{pass.name} · {pass.packId} · {pass.id}</div>) : 'None'],
      ['Wardrobe Items',delivery.items.length ? delivery.items.map(item => <div key={item.id}>{item.name} · {item.id} · {item.slot ? 'Equipped' : 'Stored'}{item.bound ? ' · Permanently bound' : ''}</div>) : 'None'],
      ['Current equipment',delivery.wearing.length ? delivery.wearing.map(worn => <div key={worn.slot}>{worn.name} · {worn.label}{worn.itemId && ' · ' + worn.itemId}{worn.styleId && worn.styleId !== 'default' && ' · ' + worn.styleId}{worn.tint && ' · ' + worn.tint}</div>) : 'No equipment selections'],
    ]} />
  </section>
}
