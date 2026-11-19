import { SoulSellerSummary, SoulSellerCosts, sellerEarnings } from './soul-sale-seller'
import React, { useState } from 'react'
import { soulSaleSnapshot } from './soul-sale-snapshot'
import { DeliveryInventory, SoulSaleSummary } from './soul-sale-summary'
import { ArrowRight, Bookmark, Tag as PriceIcon } from 'lucide-react'
import { activeRequest, currency, phase, roles, splitPrice, wardrobeDelivery } from './model'
import { externalPlacementIssue } from './equipment'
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
export function WardrobeDeliveryDetails({ delivery,presentation,historical = false }) {
  return <DeliveryInventory delivery={delivery} presentation={presentation} historical={historical}/>
}
export function TradeActions({ asset, type, prepareListing = false, wardrobeIntent = false, fitting, inventoryView }) {
  const app = useApp()
  const own = app.state.connected && asset.owner === app.state.role
  const label = typeLabel[type]
  const listed = asset.price != null
  const freeItem = type === 'item' && asset.price === 0
  const purchaseTitle = freeItem ? 'Claim Item' : 'Buy ' + label
  const pending = activeRequest(app.state, 'market/' + asset.id)
  const wardrobeItem = type === 'item' && asset.wardrobeSoulId
  const delivery = type === 'soul' && wardrobeDelivery(app.state,asset)
  const presentation = type === 'soul' && (asset.listingPresentation || soulSaleSnapshot(app.state,asset))
  const placementIssue = type === 'item' && externalPlacementIssue(app.state,asset)
  const baseFloor = type === 'soul' && asset.collectionId ? app.state.collections.find(c => c.id === asset.collectionId)?.floor || .01 : type === 'item' ? 0 : .01
  const askingPrice = asset.price ?? Math.max(baseFloor,10)
  const [reviewed,setReviewed] = useState(() => prepareListing && own && !listed && !pending ? snapshot('list') : null)
  const [price, setPrice] = useState(askingPrice)
  const [error,setError] = useState('')
  const op = reviewed?.action
  const target = reviewed?.asset || asset
  const changed = !!reviewed && (!app.state.connected || app.state.role !== reviewed.actor
    || target.marketRev !== asset.marketRev || target.owner !== asset.owner
    || type === 'soul' && JSON.stringify(presentation) !== JSON.stringify(reviewed.assetSnapshot)
    || JSON.stringify(delivery) !== JSON.stringify(reviewed.delivery))
  const split = op === 'buy' ? splitPrice(target,type) : op && op !== 'delist' && Number(price) > 0 ? splitPrice(target,type,Number(price)) : null
  function snapshot(action) {
    return { action, fitting, inventoryView, asset:structuredClone(asset), delivery, actor:app.state.role,
      assetSnapshot:presentation || null }
  }
  function choose(action) {
    setReviewed(snapshot(action))
    setPrice(askingPrice); setError('')
  }
  function review(e) {
    e.preventDefault()
    setError('')
    if (changed || pending || wardrobeItem) return
    const verbs = { list: 'List', reprice: 'Update price', delist: 'Delist', buy: 'Buy' }
    const quote = { id: target.id, type, name: target.name, price: op === 'buy' ? target.price : Number(price), seller: target.owner, ...(wardrobeIntent ? {wardrobeIntent:true,...(reviewed.inventoryView ? {inventoryView:reviewed.inventoryView} : {}),...(reviewed.fitting ? {fitting:reviewed.fitting} : {})} : {}), marketRev: target.marketRev, split,
      ...(type === 'soul' ? {sellerEarnings:sellerEarnings(app.state,target,split),assetSnapshot:reviewed.assetSnapshot} : {}),
      ...(reviewed.delivery ? { wardrobeDelivery:reviewed.delivery } : {}) }
    const title = op === 'buy' ? purchaseTitle : verbs[op] + ' ' + label
    app.request({ key: 'market/' + asset.id, kind: op, title, payload: quote, onError:setError,
      phases: [phase(title, op === 'buy' ? target.price : .02, op)] })
  }
  if (wardrobeItem) return own
    ? <Notice>This Item belongs to a Soul wardrobe. Return it to your wallet before listing it separately.</Notice>
    : null
  return <>
    <div className="stack trade-controls">
      {listed && !wardrobeIntent && <Row><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></Row>}
      {pending && <Button to={'/request/' + pending.id}>Resume market request</Button>}
      {!pending && ((type === 'collection' && !asset.tradable) ? <small className="muted">Permanently bound right</small>
        : own ? <Row>{listed ? wardrobeIntent ? <Button onClick={() => choose('delist')}>{asset.original ? 'Delist to change outfit' : 'Delist and continue setup'}</Button> : <><Button variant="gold" onClick={() => choose('reprice')}>Change price</Button><Button variant="outline" onClick={() => choose('delist')}>Delist</Button></>
        : <Button variant="gold" onClick={() => choose('list')}><PriceIcon size={15}/> List {label}</Button>}</Row>
        : listed && <Button variant="gold" onClick={() => app.state.connected ? choose('buy') : app.wallet()}>{purchaseTitle} <ArrowRight size={15}/></Button>)}
    </div>
    {op && !pending && <Modal title={op === 'buy' ? freeItem ? 'Review free claim' : 'Review purchase' : op === 'delist' ? 'Review delisting' : op === 'reprice' ? 'Update listing price' : 'List ' + label} label={type === 'soul' ? undefined : 'DIGITAL ENTITY MARKETPLACE'} onClose={() => setReviewed(null)}>
      <form className="stack" onSubmit={review}>
        {type === 'soul' ? op === 'buy' ? <SoulSaleSummary
          presentation={reviewed.assetSnapshot} name={target.name} price={target.price}
          split={split} seller={target.owner} delivery={reviewed.delivery}/>
          : <SoulSellerSummary presentation={reviewed.assetSnapshot} delivery={reviewed.delivery} name={target.name} seller={target.owner}>
            {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice}/>}
            <SoulSellerCosts split={split} earnings={sellerEarnings(app.state,target,split)} action={op}/>
          </SoulSellerSummary>
          : <>
            <Meta rows={[[ 'Asset',asset.name ],['Object ID',asset.id],['Asset type',label],...(type==='item'&&target.styleName?[['Issued Style',target.styleName]]:[]),['Seller',roles[target.owner].name],['Payment','Demo USDC'],
              ...(target.makerId ? [['Maker release',target.makerId + ' · V' + target.makerVersion]] : []),
              ...(target.productId ? [['Item Product',target.productId],['Part',target.slot]] : [])]} />
            {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice}/>}
          </>}
        {op === 'list' && reviewed.delivery && <div className="seller-review-actions"><Button variant="outline" to={'/so/wardrobe/' + target.id}>Review wardrobe before listing</Button><Notice>Listing keeps this appearance and locks wardrobe changes. Delist before changing what goes with this Soul.</Notice></div>}
        {type === 'soul' && (op === 'list' || op === 'buy') && <Notice>{reviewed.delivery ? 'The Showcase closes on sale. The new holder decides whether to open it for public try-on.' : 'This Soul has no wardrobe. The new holder can set one up from its details after purchase.'}</Notice>}
        {split && type !== 'soul' && <Meta rows={[[op === 'buy' ? 'Buyer pays' : 'Asking price',currency(split.price)],['Soul creator royalty',currency(split.creator)],['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],['Protocol fee',currency(split.protocol)],['Seller proceeds',currency(split.seller)]]} />}
        {op === 'delist' && <Notice>Delisting restores the owner’s ability to change the wardrobe or return Items to their wallet.</Notice>}
        {op === 'buy' && <Notice>{type === 'collection' ? 'You receive the Collection Right and future Collection royalties. Member ownership and add-member permissions remain separate.' : type === 'item' ? 'The Component is delivered to My Souls → Components. Equip it separately on a compatible Soul.' : 'This Soul will appear in My Souls → Owned after purchase. Open Manage to view its current features and the delivery.'}</Notice>}
        {op === 'buy' && placementIssue && <Notice variant="warning">{placementIssue} You can hold or trade this Item. New equipment placements are blocked.</Notice>}
        {changed && <Notice variant="warning">The asset or equipment changed while this review was open. Close it and open a current review.</Notice>}
        {error && <Notice variant="warning">{error}</Notice>}
        <FormActions onBack={() => setReviewed(null)} back="Cancel"><Button type="submit" disabled={changed}>{op === 'buy' ? freeItem ? 'Prepare claim request' : 'Prepare purchase request' : 'Continue to wallet review'}</Button></FormActions>
      </form>
    </Modal>}
  </>
}
