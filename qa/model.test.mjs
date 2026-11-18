import test from 'node:test'
import assert from 'node:assert/strict'
import { initialState, makeRequest, requestQuoteIssue, advance, phase, creationPhases, basicLook, lookB, layerSpec, splitPrice, canRead, roles, upgradeState, newSoul, wardrobeDelivery } from '../src/model.js'
import { itemCompatibility, packUsableOnSoul } from '../src/equipment.js'

const review = (state,kind,payload,steps) => makeRequest(state,{ key:kind,kind,title:kind,payload,phases:steps,returnTo:'/' })
test('Collection resumes the saved batch without recreating issued members',() => {
  const s = initialState()
  s.role = 'player'
  const p = {name:'QA Couriers',members:[{name:'Starfarer'},{name:'Wayfinder'}],capacity:3,tradable:true}
  const id = review(s,'collection',p,creationPhases('collection',p)).id
  advance(s,id,'confirm')
  advance(s,id,'confirm')
  advance(s,id,'confirm')
  const before = s.requests[0].results.members[0]
  advance(s,id,'failed')
  assert.throws(()=>advance(s,id,'archive'),/remaining member batches/)
  advance(s,id,'resume')
  advance(s,id,'unknown')
  assert.throws(()=>advance(s,id,'archive'),/signed transaction/)
  assert.equal(advance(s,id,'resume').cursor,3)
  advance(s,id,'query')
  const r = s.requests[0]
  assert.equal(r.results.members[0],before)
  assert.equal(r.results.members.length,2)
  assert.equal(r.receipts.length,4)
  advance(s,id,'query')
  assert.equal(s.requests[0].receipts.length,4)
  assert.equal(s.balances.player,99.84)
})
test('A stale quote rolls back both payment and delivery',() => {
  const s = initialState()
  const a = s.souls.find(a => a.id === 'SOUL-WAYFINDER')
  s.role = 'buyer'
  const id = review(s,'buy',{ id:a.id,type:'soul',seller:a.owner,price:a.price,marketRev:a.marketRev },[phase('Pay',a.price,'buy')]).id
  a.price = 18
  a.marketRev++
  assert.equal(advance(s,id,'confirm').status,'failed')
  assert.equal(s.balances.buyer,100)
  assert.equal(s.souls.find(x=>x.id===a.id).owner,'creator')
  assert.equal(s.activities.length,0)
})
test('Full preview uses seven source PNGs and changes only chosen tracks',() => {
  const initial = layerSpec(basicLook)
  const after = layerSpec(lookB)
  assert.equal(initial.length,7)
  assert.deepEqual(initial.filter((layer,i)=>layer.asset!==after[i].asset).map(l=>l.slot),['body','gear'])
})
test('A Collection Right sale changes only right ownership and preserves creator',() => {
  const s = initialState()
  const c = s.collections[0]
  s.role = 'buyer'
  const id = review(s,'buy',{id:c.id,type:'collection',seller:c.owner,price:c.price,marketRev:c.marketRev},[phase('Pay',c.price,'buy')]).id
  advance(s,id,'confirm')
  assert.equal(s.collections[0].owner,'buyer')
  assert.equal(s.collections[0].creator,'creator')
  assert.equal(s.souls.find(a=>a.id===c.members[0]).owner,'creator')
})
test('Current wallet sees an allowed scope while expired and unrelated scopes stay closed',() => {
  const s = initialState()
  const a = s.souls[0]
  s.role = 'buyer'
  a.grants = [{address:roles.buyer.address,scopes:['memory'],expiry:'2099-01-01'},{address:roles.buyer.address,scopes:['sprite'],expiry:'2000-01-01'}]
  assert.equal(canRead(s,a,'memory'),true)
  assert.equal(canRead(s,a,'character'),false)
  assert.equal(canRead(s,a,'sprite'),false)
})
test('Proceeds reconcile to the quoted buyer price',() => {
  const p = splitPrice({royalty:5,sourceRoyalty:2,collectionRoyalty:5},'soul',17)
  assert.equal(Math.round((p.creator + p.source + p.collection + p.protocol + p.seller) * 10000),170000)
})

test('Soul purchase display remains the original snapshot after the buyer edits the wardrobe',() => {
  const state = initialState()
  const soul = state.souls[0]
  const body = state.items.find(item => item.id === 'ITEM-BODY-B')
  body.owner = soul.owner
  body.price = null
  body.wardrobeSoulId = soul.id
  soul.equippedItems.body = body.id
  soul.equipment.body = body.style
  soul.price = 10
  soul.marketRev++
  state.role = 'buyer'
  const order = review(state,'buy',{
    id:soul.id,type:'soul',seller:soul.owner,price:10,marketRev:soul.marketRev,
    wardrobeDelivery:wardrobeDelivery(state,soul),
  },[phase('Buy Soul',10,'buy')])
  const original = structuredClone(order.payload.assetSnapshot)
  assert.equal(original.worn.find(slot => slot.id === body.id).name,'Arctic Vanguard B')
  assert.equal(advance(state,order.id,'confirm').status,'complete')
  const held = state.souls.find(row => row.id === soul.id)
  held.name = 'Buyer’s new name'
  held.cover = './assets/oc/oc-wayfinder.png'
  held.equipment.body = 'none'
  held.equippedItems = {}
  const changedItem = state.items.find(item => item.id === body.id)
  changedItem.name = 'Changed current Item name'
  changedItem.cover = './assets/layers/body-c.png'
  const saved = state.requests.find(request => request.id === order.id)
  assert.deepEqual(saved.results.assetSnapshot,original)
  assert.equal(saved.results.wardrobeDelivery.items.find(item => item.id === body.id).position,'body')
  assert.equal(saved.receipts.length,1)
})

test('A cover-only Soul receipt retains its portrait after the new owner renames it and enables a wardrobe',() => {
  const state = initialState()
  const soul = state.souls.find(row => row.id === 'SOUL-WAYFINDER')
  state.role = 'buyer'
  const request = review(state,'buy',{
    id:soul.id,type:'soul',name:soul.name,seller:soul.owner,price:soul.price,marketRev:soul.marketRev,
  },[phase('Buy Soul',soul.price,'buy')])
  const portrait = structuredClone(request.payload.assetSnapshot)
  assert.equal(portrait.name,'TINY Wayfinder')
  assert.equal(portrait.cover,soul.cover)
  assert.equal(portrait.appearance,null)
  assert.equal(request.payload.wardrobeDelivery,undefined)
  assert.equal(advance(state,request.id,'confirm').status,'complete')
  const held = state.souls.find(row => row.id === soul.id)
  held.name = 'New holder’s Wayfinder'
  held.cover = './assets/oc/oc-look-b.png'
  held.original = structuredClone(basicLook)
  held.equipment = structuredClone(lookB)
  held.revision++
  const receipt = state.requests.find(row => row.id === request.id)
  assert.deepEqual(receipt.results.assetSnapshot,portrait)
  assert.equal(receipt.results.wardrobeDelivery,undefined)
  assert.equal(receipt.results.assetId,soul.id)
  assert.equal(receipt.receipts.length,1)
})

test('Private uploaded source keeps the existing Soul identity and original cover',() => {
  const s=initialState()
  const a=s.souls.find(s=>s.id==='SOUL-WAYFINDER')
  a.price=null
  const cover=a.cover, ocId=a.ocId
  const art=asset=>[{id:'one',name:'PNG style',styles:[{id:'default',name:'Default',asset}]}]
  const d={composable:true,explicitEquipment:true,width:800,height:800,admission:'DISABLED',itemAssetization:false,parts:[
    {key:'base',name:'Fixed',wardrobeMode:'FIXED',visible:true,items:art(cover)},
    {key:'gear',name:'Gear',wardrobeMode:'SLOT',capacity:2,visible:true,items:art('./assets/layers/gear-a.png')},
  ]}
  const id=review(s,'enableWardrobe',{id:a.id,epoch:a.epoch,data:d},[phase('Enable',.06,'enableWardrobe')]).id
  assert.equal(advance(s,id,'confirm').status,'complete')
  const row=s.souls.find(s=>s.id===a.id)
  assert.equal(row.ocId,ocId)
  assert.equal(row.cover,cover)
  assert.equal(s.makers.find(m=>m.id===row.makerId).status,'Private source')
  const lock=review(s,'equip',{id:row.id,epoch:row.epoch,revision:row.revision,look:{base:'none',gear:'one'}},[phase('Equip',.02,'equip')]).id
  assert.match(advance(s,lock,'confirm').error,/fixed in the base/)
  assert.equal(s.souls.find(a=>a.id===row.id).equipment.base,'one')
})
function packPurchase(pack,soul) {
  return { packId:pack.id,offerRev:pack.offerRev || 0, makerId:pack.makerId, makerVersion:pack.makerVersion,
    soulId:soul.id, ownershipEpoch:soul.epoch, split:{price:pack.price} }
}
test('A signed paid Pack purchase settles once on the exact Soul and preserves old wallet receipts',() => {
  const s=initialState()
  const pack=s.packs[0]
  const soul=s.souls[0]
  const other=newSoul('SOUL-SECOND',{...soul,look:soul.original},'player')
  s.souls.push(other)
  s.entitlements['player/'+pack.id]={ id:'PASS-HISTORICAL', packId:pack.id, owner:'player' }
  const purchase=packPurchase(pack,soul)
  s.role='buyer'
  assert.throws(()=>review(s,'packAccess',purchase,[phase('Access',4,'packAccess')]),/held by the paying wallet/)
  s.role='player'
  assert.throws(()=>review(s,'packAccess',{...purchase,soulId:undefined},[phase('Access',4,'packAccess')]),/held by the paying wallet/)
  assert.throws(()=>review(s,'packAccess',{...purchase,makerVersion:2},[phase('Access',4,'packAccess')]),/exact compatible Maker/)
  const id=review(s,'packAccess',purchase,[phase('Access',4,'packAccess')]).id
  advance(s,id,'unknown')
  assert.equal(s.balances.player,100)
  advance(s,id,'query')
  advance(s,id,'query')
  assert.equal(s.balances.player,96)
  assert.equal(s.requests[0].receipts.length,1)
  assert.equal(s.souls[0].packPasses[pack.id].purchaseRequest,id)
  assert.equal(s.entitlements['player/'+pack.id].id,'PASS-HISTORICAL')
  assert.equal(packUsableOnSoul(s,'player',pack,s.souls.at(-1)),false)
  advance(s,id,'archive')
  assert.throws(()=>review(s,'packAccess',purchase,[phase('Access',4,'packAccess')]),/already has this Pack/)
})
test('A saved paid Pack quote cannot settle after an offer change or Soul transfer', () => {
  const s=initialState()
  const pack=s.packs[0]
  s.role='player'
  const soul=s.souls[0]
  const steps=[phase('Access',4,'packAccess')]
  const priceQuote=review(s,'packAccess',packPurchase(pack,soul),steps)
  pack.offerRev=1
  assert.match(advance(s,priceQuote.id,'confirm').error,/Pack quote changed/)
  advance(s,priceQuote.id,'archive')
  const ownerQuote=review(s,'packAccess',packPurchase(pack,soul),steps)
  soul.owner='buyer'
  soul.epoch++
  assert.match(advance(s,ownerQuote.id,'confirm').error,/Ownership may have changed/)
  assert.equal(s.balances.player,100)
  assert.deepEqual(soul.packPasses,{})
})

test('Paid Pack style requires the exact Soul pass and is unavailable in Player Complete',() => {
  const s=initialState()
  const pack=s.packs[0]
  s.role='player'
  const soul=s.souls[0]
  const pick={id:soul.id,epoch:soul.epoch,revision:soul.revision,look:{...soul.equipment,gear:pack.id}}
  const id=review(s,'equip',pick,[phase('Equip',.02,'equip')]).id
  assert.match(advance(s,id,'confirm').error,/eligible Pack/)
  const purchase=review(s,'packAccess',packPurchase(pack,soul),[phase('Access',4,'packAccess')])
  assert.equal(advance(s,purchase.id,'confirm').status,'complete')
  assert.throws(()=>review(s,'complete',{selections:pick.look},[phase('Prepare',.04)]),/Complete the Soul first/)
  advance(s,id,'archive')
  const equipped=review(s,'equip',{...pick,revision:s.souls[0].revision},[phase('Equip',.02,'equip')])
  assert.equal(advance(s,equipped.id,'confirm').status,'complete')
  assert.equal(s.souls[0].equipment.gear,pack.id)
  assert.equal(s.packUsage[pack.id],undefined)
})
test('A third-party author can publish and issue directly for a compatible slot', () => {
  const state = initialState()
  const maker = state.makers[0]
  maker.versions[0].data.admission = 'CERTIFIED'
  state.role = 'player'
  const payload = {
    name:'External trim', type:'External Item', makerId:maker.id, makerVersion:1, slot:'gear',
    styles:[{id:'default',name:'Trim',asset:'./assets/layers/gear-c.png'}],
  }
  const steps = [phase('Publish',.06,'publishItemProduct')]
  for (const invalid of [{ slot:'face' }, { makerVersion:2 }]) {
    const request = review(state,'publishItemProduct',{ ...payload,...invalid },steps)
    const result = advance(state,request.id,'confirm')
    assert.equal(result.status,'failed')
    assert.equal(result.receipts.length,0)
    assert.equal(state.balances.player,100)
    advance(state,request.id,'archive')
  }
  const request = review(state,'publishItemProduct',payload,steps)
  const published = advance(state,request.id,'confirm')
  assert.equal(published.status,'complete')
  const product = state.products.find(row => row.id === published.results.productId)
  assert.equal(product.controller,'player')
  assert.equal(product.status,'Active')
  const issuePayload = { productId:product.id,productRevision:product.revision,recipient:'buyer' }
  const issueSteps = [phase('Issue',.04,'issueItem')]
  state.role = 'creator'
  const unauthorized = review(state,'issueItem',issuePayload,issueSteps)
  assert.match(advance(state,unauthorized.id,'confirm').error,/Product controller/)
  assert.equal(state.balances.creator,100)
  state.role = 'player'
  const issue = review(state,'issueItem',issuePayload,issueSteps)
  const issued = advance(state,issue.id,'confirm')
  assert.equal(issued.status,'complete')
  const item = state.items.find(row => row.id === issued.results.assetId)
  assert.equal(item.owner,'buyer')
  assert.equal(itemCompatibility(state,item,state.souls[0]),'')
  assert.match(itemCompatibility(state,item,{ ...state.souls[0],makerVersion:2 }),/Different Maker or release/)
})

test('A compatible third-party Pack is published and purchasable immediately', () => {
  const state = initialState()
  state.role = 'player'
  const style = { id:'trim',slot:'gear',label:'Trim',asset:'./assets/layers/gear-c.png' }
  const payload = {
    name:'Archive trim', makerId:state.makers[0].id, makerVersion:1, slots:['gear'], styles:[style],
    price:4, accessKind:'PAID', completion:{ mode:'UNLIMITED_FREE' },
  }
  const invalid = review(state,'publishPack',{ ...payload,styles:[{ ...style,slot:'face' }] },[phase('Publish',.04,'publishPack')])
  assert.equal(advance(state,invalid.id,'confirm').status,'failed')
  assert.equal(state.balances.player,100)
  advance(state,invalid.id,'archive')
  const request = review(state,'publishPack',payload,[phase('Publish',.04,'publishPack')])
  const published = advance(state,request.id,'confirm')
  const pack = state.packs.find(row => row.id === published.results.packId)
  assert.equal(pack.status,'Published')
  assert.equal(pack.creator,'player')
  const purchase = review(state,'packAccess',packPurchase(pack,state.souls[0]),[phase('Buy',4,'packAccess')])
  assert.equal(advance(state,purchase.id,'confirm').status,'complete')
  assert.equal(state.souls[0].packPasses[pack.id].soulId,state.souls[0].id)
})

test('Saved approval requests retire without fees and legacy revocation still gates issuance and placement', () => {
  const state = initialState()
  const pack = state.packs[0]
  pack.status = 'Awaiting Maker admission'
  const [base,gear] = state.items
  const product = {
    id:'PRODUCT-LEGACY', type:'External Item', makerId:gear.makerId, makerVersion:gear.makerVersion,
    controller:'player', revision:1, status:'Active', admission:'Revoked',
  }
  state.products.push(product)
  gear.productId = product.id
  const requests = ['itemAdmission','admitPack'].map(kind => ({
    id:'REQ-' + kind, kind, key:kind, status:'review', actor:'creator', queries:0,
    phases:[phase('Approve',.04,kind)], payload:{ productId:product.id,packId:pack.id }, receipts:[],
  }))
  for (const row of requests) {
    assert.throws(() => review(state,row.kind,row.payload,row.phases),/accept compatible third-party equipment directly/)
    state.requests.push(row)
  }
  assert.equal(advance(state,requests[0].id,'confirm').status,'archived')
  requests[1].status = 'unknown'
  upgradeState(state)
  upgradeState(state)
  assert(requests.every(row => row.status === 'archived' && row.receipts.length === 0))
  assert.equal(advance(state,requests[1].id,'query').status,'archived')
  assert.equal(pack.status,'Published')
  assert.equal(state.balances.creator,100)
  assert.match(itemCompatibility(state,gear,state.souls[0]),/admission was revoked/)
  assert.equal(itemCompatibility(state,base,state.souls[0]),'')
  state.role = 'player'
  const issue = {productId:product.id,productRevision:1,recipient:'buyer'}
  const request = {kind:'issueItem',payload:issue,actor:'player'}
  assert.match(requestQuoteIssue(state,request),/admission was revoked/)
  assert.equal(state.items.length,2)
})

test('Published Maker wardrobe cannot return to fixed through a saved request',() => {
  const s=initialState()
  const maker=s.makers[0]
  const before=maker.versions.length
  const id=review(s,'publishMaker',{makerId:maker.id,priorVersion:before,data:{...maker.draft,composable:false}},[phase('Publish',.06,'publishMaker')]).id
  assert.match(advance(s,id,'confirm').error,/permanent for this Maker/)
  assert.equal(s.makers[0].versions.length,before)
  assert.equal(s.balances.creator,100)
})
test('Older close requests cannot disable a wardrobe and repair of a closed binding is stable',()=>{
  const s=initialState()
  const a=s.souls[0]
  s.role='player'
  a.equipment=null
  upgradeState(s); upgradeState(s)
  assert.equal(a.revision,2)
  assert.equal(a.equipment.face,'default')
  assert.equal(a.equipment.gear,'none')
  const id=review(s,'closeEquipment',{id:a.id,revision:a.revision,epoch:a.epoch},[phase('Close',.02,'closeEquipment')]).id
  assert.match(advance(s,id,'confirm').error,/Wardrobe stays enabled/)
  assert(a.equipment)
})
test('An unknown signed equipment change blocks an overlapping sale until original readback',()=>{
  const s=initialState()
  s.role='player'
  const a=s.souls[0]
  const eq=review(s,'equip',{id:a.id,epoch:a.epoch,revision:a.revision,look:{...a.equipment,gear:'b'}},[phase('Equip',.02,'equip')]).id
  const quote={id:a.id,type:'soul',price:9,marketRev:a.marketRev,wardrobeDelivery:wardrobeDelivery(s,a)}
  const sale=review(s,'list',quote,[phase('List',.02,'list')]).id
  advance(s,eq,'unknown')
  assert.throws(()=>advance(s,sale,'confirm'),/Query the original request/)
  assert.equal(advance(s,eq,'query').status,'complete')
  assert.match(advance(s,sale,'confirm').error,/wardrobe delivery changed/)
  assert.equal(s.souls[0].equipment.gear,'b')
  assert.equal(s.souls[0].price,null)
  advance(s,sale,'archive')
  const fresh=review(s,'list',{...quote,wardrobeDelivery:wardrobeDelivery(s,s.souls[0])},[phase('List',.02,'list')]).id
  assert.equal(advance(s,fresh,'confirm').status,'complete')
  assert.equal(s.souls[0].equipment.face,'default')
  assert.equal(s.souls[0].equipment.gear,'b')
  assert(s.souls[0].original)
})

test('The seeded Maker draft is independent of the published wardrobe release on first edit',()=>{
  const s=initialState()
  const maker=s.makers[0]
  maker.draft.parts[1].wardrobeMode='FIXED'
  assert.equal(maker.versions[0].data.parts[1].wardrobeMode,'SLOT')
})

test('Only the Product controller can change lifecycle and archived Items can trade', () => {
  const state = initialState()
  const item = state.items.find(row => row.id === 'ITEM-GEAR-C')
  const product = { id:'PRODUCT-TERMINAL',type:'External Item',controller:'creator',revision:1,status:'Active' }
  state.products.push(product)
  item.productId = product.id
  const update = status => {
    const current = state.products.find(row => row.id === product.id)
    const request = review(state,'itemProductLifecycle',
      { productId:product.id,productRevision:current.revision,status },[phase('Update',.04,'itemProductLifecycle')])
    const result = advance(state,request.id,'confirm')
    if (result.status === 'failed') advance(state,request.id,'archive')
    return result
  }
  state.role = 'buyer'
  assert.match(update('Paused').error,/Product controller/)
  state.role = 'creator'
  assert.equal(update('Paused').status,'complete')
  assert.match(itemCompatibility(state,item,state.souls[0]),/paused/)
  assert.equal(update('Active').status,'complete')
  assert.equal(update('Archived').status,'complete')
  assert.match(update('Active').error,/Product controller/)
  state.role = 'buyer'
  const trade = review(state,'buy',
    { id:item.id,type:'item',seller:item.owner,price:item.price,marketRev:item.marketRev },[phase('Pay',item.price,'buy')])
  assert.equal(advance(state,trade.id,'confirm').status,'complete')
  const delivered = state.items.find(row => row.id === item.id)
  assert.equal(delivered.owner,'buyer')
  assert.match(itemCompatibility(state,delivered,state.souls[0]),/archived/)
})

test('Maker access belongs to a wallet and the release in the quote',async()=>{
  const { makerAccess }=await import('../src/equipment.js')
  const s=initialState()
  const m=s.makers[0]
  m.versions[0].data.accessFee=2
  m.versions.push({number:2,data:{...m.versions[0].data,accessFee:3}})
  s.role='buyer'
  const r=review(s,'makerAccess',{makerId:m.id,version:1},[phase('Access',2,'makerAccess')])
  assert.equal(advance(s,r.id,'confirm').status,'complete')
  assert.equal(makerAccess(s,'buyer',m.id,1),true)
  assert.equal(makerAccess(s,'buyer',m.id,2),false)
  assert.equal(makerAccess(s,'player',m.id,1),false)
})

test('Invalid Maker fees block new and legacy publish requests before charging', () => {
  for (const [field, label] of [['accessFee','Access fee'],['completeFee','Player Complete fee']]) {
    for (const value of [-1,1000.01,0.001,NaN,Infinity,null]) {
      const state = initialState()
      state.role = 'creator'
      const maker = state.makers[0]
      const payload = { makerId:maker.id,priorVersion:1,data:maker.draft }
      const steps = [phase('Store',.04),phase('Publish',.06,'publishMaker')]
      assert.throws(() => review(state,'publishMaker',{...payload,data:{...payload.data,[field]:value}},steps),new RegExp(label))
      assert.equal(state.requests.length,0)

      // Simulate a saved request created before fees were checked.
      const request = review(state,'publishMaker',payload,steps)
      request.payload.data[field] = value
      const result = advance(state,request.id,'confirm')
      assert.equal(result.status,'failed')
      assert.match(result.error,new RegExp(label))
      assert.equal(result.receipts.length,0)
      assert.equal(state.balances.creator,100)
      assert.equal(state.makers[0].versions.length,1)
    }
  }
})

test('Seller and buyer use the listing snapshot even after the excluded Item changes wallets', () => {
  const state = initialState()
  state.role = 'player'
  const soul = state.souls[0]
  const gear = state.items.find(item => item.id === 'ITEM-GEAR-C')
  Object.assign(gear,{owner:'player',price:null,wardrobeSoulId:soul.id})
  const returning = review(state,'moveWardrobeItem',{id:soul.id,epoch:soul.epoch,revision:soul.revision,
    itemId:gear.id,itemRevision:gear.marketRev,direction:'return'},[phase('Return',.02,'moveWardrobeItem')])
  assert.equal(advance(state,returning.id,'confirm').status,'complete')
  const current = state.souls[0]
  const listing = review(state,'list',{id:current.id,type:'soul',price:14,marketRev:current.marketRev,
    wardrobeDelivery:wardrobeDelivery(state,current)},[phase('List',.02,'list')])
  assert.equal(advance(state,listing.id,'confirm').status,'complete')
  const snapshot = structuredClone(state.souls[0].listingPresentation)
  assert.deepEqual(snapshot.returnedItems.map(item => item.id),[gear.id])
  state.items.find(item => item.id === gear.id).owner = 'nft'
  state.role = 'buyer'
  const asset = state.souls[0]
  const purchase = review(state,'buy',{id:asset.id,type:'soul',seller:'player',price:14,marketRev:asset.marketRev,
    wardrobeDelivery:wardrobeDelivery(state,asset)},[phase('Buy',14,'buy')])
  assert.deepEqual(purchase.payload.assetSnapshot,snapshot)
  assert.equal(advance(state,purchase.id,'confirm').status,'complete')
  assert.deepEqual(state.requests.find(request => request.id === purchase.id).results.assetSnapshot,snapshot)
  assert.deepEqual(state.requests.find(request => request.id === listing.id).payload.assetSnapshot,snapshot)
})

test('Extension Pack grants one new slot only to the purchased Soul; the active Maker stays immutable', () => {
  const s = initialState()
  s.role = 'player'
  const target = s.souls.find(row=>row.id==='SOUL-DEMO-TINY')
  const pack = s.packs.find(p=>p.id==='PACK-SIGNAL')
  const payload={packId:pack.id,makerId:pack.makerId,makerVersion:1,soulId:target.id,ownershipEpoch:target.epoch,
    offerRev:0,split:splitPrice(pack,'pack')}
  const key=pack.extensionPart.key
  assert.equal(target.tracks.some(p=>p.key===key),false)
  const request=review(s,'packAccess',payload,[phase('Purchase',5,'packAccess')])
  advance(s,request.id,'confirm')
  const received=s.souls.find(row=>row.id===target.id)
  assert.equal(received.equipment[key],'none')
  assert.equal(received.tracks.filter(p=>p.key===key).length,1)
  assert.equal(received.packPasses[pack.id].soulId,target.id)
  assert.equal(s.makers[0].versions[0].data.parts.some(p=>p.key===key),false)
  assert.equal(packUsableOnSoul(s,'player',pack,received),true)
})
