import React, { useState } from 'react'
import { ArrowRight, Bookmark, Tag as PriceIcon } from 'lucide-react'
import { activeRequest, currency, phase, roles, sameSoulDelivery, soulDeliveryIssue, soulDeliveryManifest, splitPrice } from './model'
import { externalPlacementIssue } from './equipment'
import { Badge, Button, Field, FormActions, Meta, Modal, Notice, Row, useApp } from './ui'

export const assetRoute = (type,id) => '/so/' + type + '/' + id
export const typeLabel = { soul: 'Soul', collection: 'Collection Right', item: 'Component' }
export function SoulDeliveryDetails({ manifest }) {
  return <section className="stack compact" aria-label="Soul delivery list">
    <h3>What transfers with this Soul</h3>
    <Meta rows={[
      ['Soul ID',manifest.soulId],
      ['Wardrobe',manifest.wardrobe ? 'Permanently enabled' : 'Not enabled'],
      ...(manifest.makerId ? [['Bound Maker release',manifest.makerId + ' · V' + manifest.makerVersion]] : []),
      ['Paid Pack',manifest.paidPacks.length ? manifest.paidPacks.map(pack => pack.name + ' · ' + pack.passId).join(', ') : 'None'],
      ['Wardrobe inventory',manifest.items.length ? manifest.items.map(item => item.name + ' · ' + item.id + ' · ' + (item.wornIn ? 'Worn in ' + item.wornIn : 'Stored') + (item.bound ? ' · Permanently bound' : '')).join(', ') : 'None'],
      ['Currently worn',manifest.worn.length ? manifest.worn.map(slot => [slot.name,slot.label,slot.itemId,slot.styleLabel,slot.tint].filter(Boolean).join(' · ')).join(', ') : 'None'],
    ]}/>
  </section>
}
export function BookmarkButton({ id, type }) {
  const app = useApp()
  const ref = type + '/' + id
  const saved = (app.state.bookmarks[app.state.role] || []).includes(ref)
  return <Button size="sm" variant="outline" onClick={() => app.request({
    key: 'bookmark/' + ref, kind: 'bookmark', title: saved ? 'Remove private bookmark' : 'Save private bookmark', payload: { ref, id },
    phases: [phase('Review private bookmark update',.01,'bookmark')],
  })}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Bookmarked' : 'Bookmark'}</Button>
}
export function TradeActions({ asset, type, prepareListing = false }) {
  const app = useApp()
  const own = app.state.connected && asset.owner === app.state.role
  const label = typeLabel[type]
  const listed = asset.price !== null
  const pending = activeRequest(app.state, 'market/' + asset.id)
  const itemInUse = type === 'item' && app.state.souls.find(s => Object.values(s.equippedItems).includes(asset.id))
  const occupiedKey = itemInUse && Object.entries(itemInUse.equippedItems).find(([,id]) => id === asset.id)?.[0]
  const unequip = itemInUse && { soulId:itemInUse.id,revision:itemInUse.revision,key:occupiedKey }
  const wardrobeHeld = type === 'item' && !!asset.wardrobeSoulId
  const placementIssue = type === 'item' && externalPlacementIssue(app.state,asset)
  const baseFloor = type === 'soul' && asset.collectionId ? app.state.collections.find(c => c.id === asset.collectionId)?.floor || .01 : .01
  const askingPrice = asset.price ?? Math.max(baseFloor,10)
  const [reviewed,setReviewed] = useState(() => prepareListing && own && !listed && !pending ? snapshot('list') : null)
  const [price, setPrice] = useState(askingPrice)
  const [error,setError] = useState('')
  const op = reviewed?.action
  const target = reviewed?.asset || asset
  const reviewedUse = reviewed?.unequip
  const manifest = reviewed?.manifest
  const custodyIssue = type === 'soul' && op && op !== 'delist' && soulDeliveryIssue(app.state,asset)
  const changed = !!reviewed && (!app.state.connected || reviewed.actor !== app.state.role || target.marketRev !== asset.marketRev || target.owner !== asset.owner
    || (op !== 'delist' && type === 'soul' && !sameSoulDelivery(manifest,soulDeliveryManifest(app.state,asset)))
    || op === 'list' && (target.revision !== asset.revision || JSON.stringify(unequip) !== JSON.stringify(reviewedUse)))
  const split = op === 'buy' ? splitPrice(target,type) : op && op !== 'delist' && Number(price) > 0 ? splitPrice(target,type,Number(price)) : null
  function snapshot(action) {
    return { action,asset:structuredClone(asset),unequip,soulName:itemInUse?.name,actor:app.state.role,
      manifest:type === 'soul' && action !== 'delist' ? action !== 'list' ? asset.deliveryManifest : soulDeliveryManifest(app.state,asset) : null }
  }
  function choose(action) {
    setReviewed(snapshot(action))
    setPrice(askingPrice); setError('')
  }
  function review(e) {
    e.preventDefault()
    setError('')
    if (changed || pending || custodyIssue) return
    const verbs = { list: 'List', reprice: 'Update price', delist: 'Delist', buy: 'Buy' }
    const quote = { id: target.id, type, name: target.name, price: op === 'buy' ? target.price : Number(price), seller: target.owner, marketRev: target.marketRev, split,
      ...(manifest ? { deliveryManifest:manifest } : {}),
      ...(op === 'list' && reviewedUse ? { unequip:reviewedUse,remove:[reviewed.soulName + ' · ' + reviewedUse.key + ' · ' + target.id] } : {}) }
    app.request({ key: 'market/' + asset.id, kind: op, title: verbs[op] + ' ' + label, payload: quote, onError:setError,
      phases: [phase(verbs[op] + ' ' + label, op === 'buy' ? target.price : .02, op)] })
  }
  return <>
    <div className="stack trade-controls">
      {listed && <Row><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></Row>}
      {pending && <Button to={'/request/' + pending.id}>Resume market request</Button>}
      {!pending && (wardrobeHeld ? <small className="muted">Held in the Soul wardrobe. Return it to the wallet before listing it separately.</small>
        : (type === 'collection' && !asset.tradable) ? <small className="muted">Permanently bound right</small>
        : own ? <Row>{listed ? <><Button variant="gold" onClick={() => choose('reprice')}>Change price</Button><Button variant="outline" onClick={() => choose('delist')}>Delist</Button></>
        : <Button variant="gold" disabled={!!itemInUse && (itemInUse.owner !== app.state.role || itemInUse.price !== null)} onClick={() => choose('list')}><PriceIcon size={15}/> {itemInUse ? 'Review unequip and list' : 'List ' + label}</Button>}</Row>
        : listed && <Button variant="gold" onClick={() => app.state.connected ? choose('buy') : app.wallet()}>Buy {label} <ArrowRight size={15}/></Button>)}
      {itemInUse && own && !wardrobeHeld && <small className="muted">Currently equipped on {itemInUse.name}. Review the exact removal when listing.</small>}
    </div>
    {op && !pending && <Modal title={op === 'buy' ? 'Review purchase' : op === 'delist' ? 'Review delisting' : op === 'reprice' ? 'Update listing price' : 'List ' + label} label="DIGITAL ENTITY MARKETPLACE" onClose={() => setReviewed(null)}>
      <form className="stack" onSubmit={review}>
        <Meta rows={[[ 'Asset',asset.name ],['Object ID',asset.id],['Asset type',label],['Seller',roles[target.owner].name],['Payment','Demo USDC'],...(target.makerId ? [['Maker release',target.makerId + ' · V' + target.makerVersion]] : []),
          ...(target.productId ? [['Item Product',target.productId],['Part',target.slot]] : [])]} />
        {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice} />}
        {manifest && <SoulDeliveryDetails manifest={manifest}/>}
        {op === 'list' && manifest?.wardrobe && <Notice>Listing locks these selections in place. To keep a removable Item, return it to your wallet before listing. Items stored in the wardrobe transfer with the Soul.</Notice>}
        {op === 'list' && reviewedUse && <Notice variant="warning">This request removes {asset.name} from {reviewed.soulName} · {reviewedUse.key}, then lists that same Item. The Soul retains its identity and other slots.</Notice>}
        {split && <Meta rows={[[op === 'buy' ? 'Buyer pays' : 'Asking price',currency(split.price)],['Soul creator royalty',currency(split.creator)],['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],['Protocol fee',currency(split.protocol)],['Seller proceeds',currency(split.seller)]]} />}
        {op === 'delist' && <Notice>Delisting unlocks the Soul for its current owner. Its wardrobe and current equipment stay in place.</Notice>}
        {op === 'buy' && <Notice>{type === 'collection' ? 'You receive the Collection Right and future Collection royalties. Member ownership and add-member permissions remain separate.' : type === 'item' ? 'The Component is delivered to My Souls → Components. Equip it separately on a compatible Soul.' : 'Open the same Soul in My Souls → Owned. Its current appearance, wardrobe inventory and Soul Pack come with it. The seller keeps their wallet inventory and private request history.'}</Notice>}
        {op === 'buy' && placementIssue && <Notice variant="warning">{placementIssue} You can hold or trade this Item. New equipment placements are blocked.</Notice>}
        {custodyIssue && <Notice variant="warning">{custodyIssue} {own && <Button variant="outline" to={'/so/wardrobe/' + asset.id}>Open Wardrobe</Button>}</Notice>}
        {changed && <Notice variant="warning">The asset or equipment changed while this review was open. Close it and open a current review.</Notice>}
        {error && <Notice variant="warning">{error}</Notice>}
        <FormActions onBack={() => setReviewed(null)} back="Cancel"><Button type="submit" disabled={changed || !!custodyIssue}>{op === 'buy' ? 'Prepare purchase request' : 'Continue to wallet review'}</Button></FormActions>
      </form>
    </Modal>}
  </>
}
