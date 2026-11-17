import React, { useState } from 'react'
import { ArrowRight, Bookmark, Tag as PriceIcon } from 'lucide-react'
import { activeRequest, currency, defaultParts, phase, roles, splitPrice } from './model'
import { equipmentSlots, externalPlacementIssue, soulPackPass, boundPackSelection } from './equipment'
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
export function TradeActions({ asset, type, prepareListing = false }) {
  const app = useApp()
  const own = app.state.connected && asset.owner === app.state.role
  const label = typeLabel[type]
  const listed = asset.price !== null
  const pending = activeRequest(app.state, 'market/' + asset.id)
  const itemInUse = type === 'item' && app.state.souls.find(s => Object.values(s.equippedItems).includes(asset.id))
  const occupiedKey = itemInUse && Object.entries(itemInUse.equippedItems).find(([,id]) => id === asset.id)?.[0]
  const unequip = itemInUse && { soulId:itemInUse.id,revision:itemInUse.revision,key:occupiedKey }
  const soulEquipment = type === 'soul' && !!asset.equipment
  const placementIssue = type === 'item' && externalPlacementIssue(app.state,asset)
  const equipmentKeys = type === 'soul' && new Set(equipmentSlots(asset.tracks || defaultParts(),asset.wardrobeDefinition).filter(t => t.equipment).map(t => t.key))
  const baseFloor = type === 'soul' && asset.collectionId ? app.state.collections.find(c => c.id === asset.collectionId)?.floor || .01 : .01
  const askingPrice = asset.price ?? Math.max(baseFloor,10)
  const [reviewed,setReviewed] = useState(() => prepareListing && own && !listed && !pending ? snapshot('list') : null)
  const [price, setPrice] = useState(askingPrice)
  const [scope, setScope] = useState('all')
  const [error,setError] = useState('')
  const op = reviewed?.action
  const target = reviewed?.asset || asset
  const reviewedUse = reviewed?.unequip
  const changed = !!reviewed && (target.marketRev !== asset.marketRev || target.owner !== asset.owner
    || op === 'list' && (target.revision !== asset.revision || JSON.stringify(unequip) !== JSON.stringify(reviewedUse)))
  const split = op === 'buy' ? splitPrice(target,type) : op && op !== 'delist' && Number(price) > 0 ? splitPrice(target,type,Number(price)) : null
  const remove = type === 'soul' && target.equipment && op === 'list'
    ? Object.entries(target.equipment).filter(([key,v]) => equipmentKeys.has(key) && v && v !== 'none' && !boundPackSelection(target,v)).map(([slot,item]) => slot + ' · ' + (target.equippedItems[slot] || item)) : []
  const soulPacks = type === 'soul' ? app.state.packs.filter(pack => soulPackPass(target,pack.id)) : []
  const wornPacks = new Set(Object.values(target.equipment || {}).map(value => boundPackSelection(target,value)?.packId))
  function snapshot(action) {
    return { action,asset:structuredClone(asset),unequip,soulName:itemInUse?.name }
  }
  function choose(action) {
    setReviewed(snapshot(action))
    setPrice(askingPrice); setScope('all'); setError('')
  }
  function review(e) {
    e.preventDefault()
    setError('')
    if (changed || pending) return
    const verbs = { list: 'List', reprice: 'Update price', delist: 'Delist', buy: 'Buy' }
    const quote = { id: target.id, type, name: target.name, price: op === 'buy' ? target.price : Number(price), seller: target.owner, marketRev: target.marketRev, split, remove,
      ...(soulPacks.length ? { soulPacks:soulPacks.map(pack => ({
        id:pack.id, name:pack.name, worn:wornPacks.has(pack.id),
      })) } : {}),
      ...(op === 'list' && soulEquipment ? { equipmentRevision:target.revision,ownershipEpoch:target.epoch } : {}),
      ...(op === 'list' && reviewedUse ? { unequip:reviewedUse,remove:[reviewed.soulName + ' · ' + reviewedUse.key + ' · ' + target.id] } : {}) }
    app.request({ key: 'market/' + asset.id, kind: op, title: verbs[op] + ' ' + label, payload: quote, onError:setError,
      phases: [phase(verbs[op] + ' ' + label, op === 'buy' ? target.price : .02, op)] })
  }
  return <>
    <div className="stack trade-controls">
      {listed && <Row><Badge color="gold">Listed</Badge><strong>{currency(asset.price)}</strong></Row>}
      {pending && <Button to={'/request/' + pending.id}>Resume market request</Button>}
      {!pending && ((type === 'collection' && !asset.tradable) ? <small className="muted">Permanently bound right</small>
        : own ? <Row>{listed ? <><Button variant="gold" onClick={() => choose('reprice')}>Change price</Button><Button variant="outline" onClick={() => choose('delist')}>Delist</Button></>
        : <Button variant="gold" disabled={!!itemInUse && (itemInUse.owner !== app.state.role || itemInUse.price !== null)} onClick={() => choose('list')}><PriceIcon size={15}/> {itemInUse ? 'Review unequip and list' : 'List ' + label}</Button>}</Row>
        : listed && <Button variant="gold" onClick={() => app.state.connected ? choose('buy') : app.wallet()}>Buy {label} <ArrowRight size={15}/></Button>)}
      {itemInUse && own && <small className="muted">Currently equipped on {itemInUse.name}. Review the exact removal when listing.</small>}
    </div>
    {op && !pending && <Modal title={op === 'buy' ? 'Review purchase' : op === 'delist' ? 'Review delisting' : op === 'reprice' ? 'Update listing price' : 'List ' + label} label="DIGITAL ENTITY MARKETPLACE" onClose={() => setReviewed(null)}>
      <form className="stack" onSubmit={review}>
        <Meta rows={[[ 'Asset',asset.name ],['Object ID',asset.id],['Asset type',label],['Seller',roles[target.owner].name],['Payment','Demo USDC'],...(target.makerId ? [['Maker release',target.makerId + ' · V' + target.makerVersion]] : []),
          ...(target.productId ? [['Item Product',target.productId],['Part',target.slot]] : []), ...(op === 'list' && soulEquipment ? [['Equipment revision',target.revision]] : [])]} />
        {['list','reprice'].includes(op) && <Field label="Listing price (demo USDC)" type="number" step=".01" min={baseFloor} max="100" required value={price} onChange={setPrice} />}
        {!!remove.length && <><Field label="Equipment sale scope" options={[['all','Soul only · remove equipped selections']]} value={scope} onChange={setScope} /><Notice variant="warning">Standalone Items stay with the seller. Slots to remove: {remove.join(', ')}.</Notice></>}
        {op === 'list' && soulEquipment && <Notice>Confirming removes the equipped selections shown above. The Soul keeps its original art, bound Maker version and permanent Wardrobe. Standalone Items and Pack passes stay in your wallet. Attached Pack definitions stay with this Soul while listed and clear when it sells.</Notice>}
        {op === 'list' && reviewedUse && <Notice variant="warning">This request removes {asset.name} from {reviewed.soulName} · {reviewedUse.key}, then lists that same Item. The Soul retains its identity and other slots.</Notice>}
        {(op === 'list' || op === 'buy') && !!soulPacks.length && <Meta rows={soulPacks.map(pack => [
          'Included Paid Pack',pack.name + ' · ' + pack.id + (wornPacks.has(pack.id) ? ' · Currently worn' : '')
        ])}/>}
        {split && <Meta rows={[[op === 'buy' ? 'Buyer pays' : 'Asking price',currency(split.price)],['Soul creator royalty',currency(split.creator)],['Maker royalty',currency(split.source)],['Collection royalty',currency(split.collection)],['Protocol fee',currency(split.protocol)],['Seller proceeds',currency(split.seller)]]} />}
        {op === 'delist' && <Notice>Delisting retains the existing owner. Equipment previously removed stays in inventory.</Notice>}
        {op === 'buy' && <Notice>{type === 'collection' ? 'You receive the Collection Right and future Collection royalties. Member ownership and add-member permissions remain separate.' : type === 'item' ? 'The Component is delivered to My Souls → Components. Equip it separately on a compatible Soul.' : soulEquipment ? 'This Soul will appear in My Souls → Owned. It keeps its original artwork, bound Maker release and wardrobe. The sale clears the seller’s attached Pack definitions. Your wallet can add its own eligible Packs.' : 'This Soul will appear in My Souls → Owned after purchase. It keeps its original artwork.'}</Notice>}
        {op === 'buy' && placementIssue && <Notice variant="warning">{placementIssue} You can hold or trade this Item. New equipment placements are blocked.</Notice>}
        {changed && <Notice variant="warning">The asset or equipment changed while this review was open. Close it and open a current review.</Notice>}
        {error && <Notice variant="warning">{error}</Notice>}
        <FormActions onBack={() => setReviewed(null)} back="Cancel"><Button type="submit" disabled={changed}>{op === 'buy' ? 'Prepare purchase request' : 'Continue to wallet review'}</Button></FormActions>
      </form>
    </Modal>}
  </>
}
