import React, { useState } from 'react'
import { ArrowRight, Bookmark, Tag as PriceIcon } from 'lucide-react'
import { activeRequest, currency, phase, roles, splitPrice } from './model'
import { Badge, Button, Field, FormActions, Meta, Modal, Notice, Row, useApp } from './ui'

export const assetRoute = (type,id) => '/so/' + type + '/' + id
export const typeLabel = { soul: 'Soul', collection: 'Collection Right', item: 'Component' }
export function BookmarkButton({ id, type }) {
  const app = useApp()
  const ref = type + '/' + id
  const saved = (app.state.bookmarks[app.state.role] || []).includes(ref)
  return <Button size="sm" variant="outline" onClick={() => app.request({
    key: 'bookmark/' + ref, kind: 'bookmark', title: saved ? 'Remove private bookmark' : 'Save private bookmark', payload: { ref, id },
    phases: [phase('Review private bookmark update',.01,'bookmark')],
  })}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Bookmarked' : 'Bookmark'}</Button>
}
export function TradeActions({ asset, type }) {
  const app = useApp()
  const [op, setOp] = useState('')
  const [price, setPrice] = useState('')
  const [scope, setScope] = useState('all')
  const own = app.state.connected && asset.owner === app.state.role
  const label = typeLabel[type]
  const listed = asset.price !== null
  const pending = activeRequest(app.state, 'market/' + asset.id)
  const itemInUse = type === 'item' && app.state.souls.find(s => Object.values(s.equippedItems).includes(asset.id))
  const baseFloor = type === 'soul' && asset.collectionId ? app.state.collections.find(c => c.id === asset.collectionId)?.floor || .01 : .01
  const split = op === 'buy' ? splitPrice(asset,type) : op !== 'delist' && Number(price) > 0 ? splitPrice(asset,type,Number(price)) : null
  const remove = type === 'soul' && asset.equipment && op === 'list'
    ? Object.entries(asset.equipment).filter(([,v]) => v && v !== 'none').map(([slot,item]) => slot + ' · ' + (asset.equippedItems[slot] || item)) : []
  function choose(action) { setPrice(asset.price ?? Math.max(baseFloor,10)); setOp(action); setScope('all') }
  function review(e) {
    e.preventDefault()
    const verbs = { list: 'List', reprice: 'Update price', delist: 'Delist', buy: 'Buy' }
    const quote = { id: asset.id, type, name: asset.name, price: op === 'buy' ? asset.price : Number(price), seller: asset.owner, marketRev: asset.marketRev, split, remove }
    app.request({ key: 'market/' + asset.id, kind: op, title: verbs[op] + ' ' + label, payload: quote,
      phases: [phase(verbs[op] + ' ' + label, op === 'buy' ? asset.price : .02, op)] })
  }
  return <>
    <div className="stack trade-controls">
      {listed && <Row><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></Row>}
      {pending && <Button to={'/request/' + pending.id}>Resume market request</Button>}
      {!pending && ((type === 'collection' && !asset.tradable) ? <small className="muted">Permanently bound right</small>
        : own ? <Row>{listed ? <><Button variant="gold" onClick={() => choose('reprice')}>Change price</Button><Button variant="outline" onClick={() => choose('delist')}>Delist</Button></>
        : <Button variant="gold" disabled={!!itemInUse} onClick={() => choose('list')}><PriceIcon size={15}/> List {label}</Button>}</Row>
        : listed && <Button variant="gold" onClick={() => app.state.connected ? choose('buy') : app.wallet()}>Buy {label} <ArrowRight size={15}/></Button>)}
      {itemInUse && own && <small className="muted">Unequip from {itemInUse.name} before listing.</small>}
    </div>
    {op && <Modal title={op === 'buy' ? 'Review purchase' : op === 'delist' ? 'Review delisting' : op === 'reprice' ? 'Update listing price' : 'List ' + label} label="DIGITAL ENTITY MARKETPLACE" onClose={() => setOp('')}>
      <form className="stack" onSubmit={review}>
        <Meta rows={[[ 'Asset',asset.name ],['Object ID',asset.id],['Asset type',label],['Seller',roles[asset.owner].name],['Payment','Demo USDC']]} />
        {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice} />}
        {!!remove.length && <><Field label="Equipment sale scope" options={[['all','Soul only · unequip all slots']]} value={scope} onChange={setScope} /><Notice variant="warning">Standalone Items stay with the seller. Slots to remove: {remove.join(', ')}.</Notice></>}
        {split && <Meta rows={[[op === 'buy' ? 'Buyer pays' : 'Asking price',currency(split.price)],['Soul creator royalty',currency(split.creator)],['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],['Protocol fee',currency(split.protocol)],['Seller proceeds',currency(split.seller)]]} />}
        {op === 'delist' && <Notice>Delisting retains the existing owner. Equipment previously removed stays in inventory.</Notice>}
        {op === 'buy' && <Notice>{type === 'collection' ? 'You receive the Collection Right and future Collection royalties. Member ownership and add-member permissions remain separate.' : type === 'item' ? 'The Component is delivered to My Souls → Components. Equip it separately on a compatible Soul.' : 'The Soul is delivered to My Souls and the buyer becomes its current owner.'}</Notice>}
        <FormActions onBack={() => setOp('')} back="Cancel"><Button type="submit">{op === 'buy' ? 'Prepare purchase request' : 'Continue to wallet review'}</Button></FormActions>
      </form>
    </Modal>}
  </>
}
