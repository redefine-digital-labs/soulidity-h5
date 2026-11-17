import React, { useState } from 'react'
import { ArrowRight, Bookmark, Tag as PriceIcon } from 'lucide-react'
import { activeRequest, currency, phase, roles, splitPrice } from './model'
import { externalPlacementIssue } from './equipment'
import { legacyWalletMounts, mountedSlot, wardrobeDelivery } from './wardrobe-custody'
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
export function WardrobeDelivery({ delivery }) {
  if (!delivery) return null
  return <section className="panel compact stack" aria-label="Wardrobe delivery">
    <h3>Wardrobe delivery</h3>
    {delivery.permanent && <p>Permanent Wardrobe · current outfit retained</p>}
    <Meta rows={[
      ...delivery.items.map(item => [item.slot ? 'Worn Component' : 'Stored Component',
        item.name + ' · ' + item.id + (item.slot ? ' · ' + item.slot : '') + (item.bound ? ' · permanently bound' : '')]),
      ...delivery.outfit.filter(slot => !slot.itemId).map(slot => [slot.name,slot.selection]),
      ...(!delivery.items.length ? [['Wardrobe Components','None']] : []),
    ]}/>
  </section>
}

export function TradeActions({ asset, type, prepareListing = false }) {
  const app = useApp()
  const own = app.state.connected && asset.owner === app.state.role
  const label = typeLabel[type]
  const listed = asset.price !== null
  const pending = activeRequest(app.state, 'market/' + asset.id)
  const heldInWardrobe = type === 'item' && asset.wardrobeSoulId
  const itemInUse = type === 'item' && app.state.souls.find(soul => mountedSlot(soul,asset.id))
  const soulEquipment = type === 'soul' && !!asset.original
  const legacy = soulEquipment ? legacyWalletMounts(app.state,asset) : []
  const delivery = soulEquipment ? wardrobeDelivery(app.state,asset) : null
  const placementIssue = type === 'item' && externalPlacementIssue(app.state,asset)
  const baseFloor = type === 'soul' && asset.collectionId ? app.state.collections.find(c => c.id === asset.collectionId)?.floor || .01 : .01
  const askingPrice = asset.price ?? Math.max(baseFloor,10)
  const [reviewed,setReviewed] = useState(() => prepareListing && own && !listed && !pending ? snapshot('list') : null)
  const [price, setPrice] = useState(askingPrice)
  const [error,setError] = useState('')
  const op = reviewed?.action
  const target = reviewed?.asset || asset
  const deliveryMissing = soulEquipment && op === 'buy' && !target.wardrobeListing
  const changed = !!reviewed && (!app.state.connected || reviewed.actor !== app.state.role || target.marketRev !== asset.marketRev || target.owner !== asset.owner
    || soulEquipment && ['list','reprice','buy'].includes(op) && (target.revision !== asset.revision
      || JSON.stringify(reviewed.delivery) !== JSON.stringify(delivery)))
  const blocked = changed || deliveryMissing || ['list','reprice'].includes(op) && legacy.length > 0
  const split = op === 'buy' ? splitPrice(target,type) : op && op !== 'delist' && Number(price) > 0 ? splitPrice(target,type,Number(price)) : null
  function snapshot(action) {
    return { action,actor:app.state.role,asset:structuredClone(asset),
      delivery:soulEquipment ? wardrobeDelivery(app.state,asset) : null }
  }
  function choose(action) {
    setReviewed(snapshot(action))
    setPrice(askingPrice); setError('')
  }
  function review(e) {
    e.preventDefault()
    setError('')
    if (blocked || pending) return
    const verbs = { list: 'List', reprice: 'Update price', delist: 'Delist', buy: 'Buy' }
    const quote = { id: target.id, type, name: target.name, price: op === 'buy' ? target.price : Number(price), seller: target.owner, marketRev: target.marketRev, split,
      ...(soulEquipment && op !== 'delist' ? {
        equipmentRevision:target.revision,ownershipEpoch:target.epoch,
        wardrobe:op === 'buy' ? target.wardrobeListing : reviewed.delivery,
      } : {}) }
    app.request({ key: 'market/' + asset.id, kind: op, title: verbs[op] + ' ' + label, payload: quote, onError:setError,
      phases: [phase(verbs[op] + ' ' + label, op === 'buy' ? target.price : .02, op)] })
  }
  if (heldInWardrobe) return <Notice>Part of a Soul’s Wardrobe. A transferable Component can be taken back to the wallet from that Wardrobe before separate listing.</Notice>
  return <>
    <div className="stack trade-controls">
      {listed && <Row><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></Row>}
      {pending && <Button to={'/request/' + pending.id}>Resume market request</Button>}
      {!pending && ((type === 'collection' && !asset.tradable) ? <small className="muted">Permanently bound right</small>
        : own ? <Row>{listed ? <><Button variant="gold" onClick={() => choose('reprice')}>Change price</Button><Button variant="outline" onClick={() => choose('delist')}>Delist</Button></>
        : <Button variant="gold" disabled={!!itemInUse} onClick={() => choose('list')}><PriceIcon size={15}/> List {label}</Button>}</Row>
        : listed && <Button variant="gold" onClick={() => app.state.connected ? choose('buy') : app.wallet()}>Buy {label} <ArrowRight size={15}/></Button>)}
      {itemInUse && own && <small className="muted">Currently equipped on {itemInUse.name}. Remove it from the active slot before listing separately.</small>}
    </div>
    {op && !pending && <Modal title={op === 'buy' ? 'Review purchase' : op === 'delist' ? 'Review delisting' : op === 'reprice' ? 'Update listing price' : 'List ' + label} label="DIGITAL ENTITY MARKETPLACE" onClose={() => setReviewed(null)}>
      <form className="stack" onSubmit={review}>
        <Meta rows={[[ 'Asset',asset.name ],['Object ID',asset.id],['Asset type',label],['Seller',roles[target.owner].name],['Payment','Demo USDC'],...(target.makerId ? [['Maker release',target.makerId + ' · V' + target.makerVersion]] : []),
          ...(target.productId ? [['Item Product',target.productId],['Part',target.slot]] : []), ...(op === 'list' && soulEquipment ? [['Equipment revision',target.revision]] : [])]} />
        {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice} />}
        {soulEquipment && op !== 'delist' && <WardrobeDelivery delivery={op === 'buy' ? target.wardrobeListing : reviewed.delivery}/>}
        {soulEquipment && op === 'list' && <Notice>Current equipment and stored Wardrobe Components go with the Soul. To keep a transferable Component, take it back to your wallet before listing.</Notice>}
        {legacy.length > 0 && ['list','reprice'].includes(op) && <Notice variant="warning">Move equipped wallet Components into this Wardrobe, or remove them, before listing. {legacy.join(', ')}</Notice>}
        {deliveryMissing && <Notice variant="warning">This older listing has no Wardrobe delivery review. The current holder must delist and list it again.</Notice>}
        {split && <Meta rows={[[op === 'buy' ? 'Buyer pays' : 'Asking price',currency(split.price)],['Soul creator royalty',currency(split.creator)],['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],['Protocol fee',currency(split.protocol)],['Seller proceeds',currency(split.seller)]]} />}
        {op === 'delist' && <Notice>Delisting keeps the current holder and lets them edit the Wardrobe before listing again.</Notice>}
        {op === 'buy' && <Notice>{type === 'collection' ? 'You receive the Collection Right and future Collection royalties. Member ownership and add-member permissions remain separate.' : type === 'item' ? 'The Component is delivered to My Souls → Components. Transfer it into a compatible Soul’s Wardrobe to equip it.' : soulEquipment ? 'This Soul will appear in My Souls → Owned with its original artwork, bound Maker release and Wardrobe delivery shown above.' : 'This Soul will appear in My Souls → Owned after purchase. It keeps its original artwork.'}</Notice>}
        {op === 'buy' && placementIssue && <Notice variant="warning">{placementIssue} You can hold or trade this Item. New equipment placements are blocked.</Notice>}
        {changed && <Notice variant="warning">The asset or equipment changed while this review was open. Close it and open a current review.</Notice>}
        {error && <Notice variant="warning">{error}</Notice>}
        <FormActions onBack={() => setReviewed(null)} back="Cancel"><Button type="submit" disabled={blocked}>{op === 'buy' ? 'Prepare purchase request' : 'Continue to wallet review'}</Button></FormActions>
      </form>
    </Modal>}
  </>
}
