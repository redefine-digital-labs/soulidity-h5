import test from 'node:test'
import assert from 'node:assert/strict'
import { initialState, makeRequest, advance, phase, creationPhases, basicLook, lookB, layerSpec, splitPrice, canRead, roles } from '../src/model.js'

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
test('A signed Pack access request settles once and stays with the buying wallet',() => {
  const s=initialState()
  const pack=s.packs[0]
  s.role='buyer'
  const id=review(s,'packAccess',{packId:pack.id,offerRev:0},[phase('Access',4,'packAccess')]).id
  advance(s,id,'unknown')
  assert.equal(s.balances.buyer,100)
  advance(s,id,'query')
  advance(s,id,'query')
  assert.equal(s.balances.buyer,96)
  assert.equal(s.requests[0].receipts.length,1)
  assert.equal(s.entitlements['buyer/'+pack.id].owner,'buyer')
  assert.equal(s.entitlements['player/'+pack.id],undefined)
  assert.equal(s.packUsage[pack.id],undefined)
})
test('Pack access does not apply equipment until that exact definition is attached',() => {
  const s=initialState()
  const pack=s.packs[0]
  s.role='player'
  s.entitlements['player/'+pack.id]=true
  const soul=s.souls[0]
  const pick={id:soul.id,epoch:soul.epoch,revision:soul.revision,look:{...soul.equipment,gear:pack.id}}
  const id=review(s,'equip',pick,[phase('Equip',.02,'equip')]).id
  assert.match(advance(s,id,'confirm').error,/attach the eligible Pack/)
  const attach=review(s,'attachPack',{id:soul.id,epoch:soul.epoch,packId:pack.id},[phase('Attach',.02,'attachPack')]).id
  assert.equal(advance(s,attach,'confirm').status,'complete')
  advance(s,id,'resume')
  assert.match(advance(s,id,'confirm').error,/Equipment revision changed/)
  advance(s,id,'archive')
  const latest=review(s,'equip',{...pick,revision:s.souls[0].revision},[phase('Equip',.02,'equip')]).id
  assert.equal(advance(s,latest,'confirm').status,'complete')
  assert.equal(s.souls[0].equipment.gear,pack.id)
  assert.equal(s.packUsage[pack.id],undefined)
})
test('An External Product needs Maker admission before issuance, and another version is ineligible',async()=>{
  const { itemCompatibility }=await import('../src/equipment.js')
  const s=initialState()
  const m=s.makers[0]
  s.role='player'
  const productId=review(s,'publishItemProduct',{name:'External trim',type:'External Item',makerId:m.id,makerVersion:1,slot:'gear',
    styles:[{id:'default',name:'Trim',asset:'./assets/layers/gear-c.png'}]},[phase('Publish',.06,'publishItemProduct')]).id
  advance(s,productId,'confirm')
  const product=s.products[0]
  const issue=review(s,'issueItem',{productId:product.id,productRevision:1,recipient:'buyer'},[phase('Issue',.04,'issueItem')]).id
  assert.match(advance(s,issue,'confirm').error,/active and admitted/)
  assert.equal(s.items.length,2)
  s.role='creator'
  const admission=review(s,'itemAdmission',{productId:product.id,productRevision:1,admission:'Certified'},[phase('Approve',.04,'itemAdmission')]).id
  advance(s,admission,'confirm')
  s.role='player'
  advance(s,issue,'archive')
  const fresh=review(s,'issueItem',{productId:product.id,productRevision:2,recipient:'buyer'},[phase('Issue',.04,'issueItem')]).id
  assert.equal(advance(s,fresh,'confirm').status,'complete')
  assert.match(itemCompatibility(s,s.items[0],{...s.souls[0],makerVersion:2}),/Different Maker or release/)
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
test('Older close requests cannot disable a wardrobe and repair of a closed binding is stable',async()=>{
  const { upgradeState }=await import('../src/model.js')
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
  const quote={id:a.id,type:'soul',price:9,marketRev:a.marketRev,equipmentRevision:a.revision,ownershipEpoch:a.epoch}
  const sale=review(s,'list',quote,[phase('List',.02,'list')]).id
  advance(s,eq,'unknown')
  assert.throws(()=>advance(s,sale,'confirm'),/Query the original request/)
  assert.equal(advance(s,eq,'query').status,'complete')
  assert.equal(advance(s,sale,'confirm').errorCode,'STALE_EQUIPMENT_QUOTE')
  assert.equal(s.souls[0].equipment.gear,'b')
  assert.equal(s.souls[0].price,null)
  advance(s,sale,'archive')
  const fresh=review(s,'list',{...quote,equipmentRevision:s.souls[0].revision},[phase('List',.02,'list')]).id
  assert.equal(advance(s,fresh,'confirm').status,'complete')
  assert.equal(s.souls[0].equipment.face,'default')
  assert.equal(s.souls[0].equipment.gear,'none')
  assert(s.souls[0].original)
})

test('The seeded Maker draft is independent of the published wardrobe release on first edit',()=>{
  const s=initialState()
  const maker=s.makers[0]
  maker.draft.parts[1].wardrobeMode='FIXED'
  assert.equal(maker.versions[0].data.parts[1].wardrobeMode,'SLOT')
})

test('Revocation and archive cannot be reversed with a fresh Product request',()=>{
  const s=initialState()
  const product={id:'PRODUCT-TERMINAL',type:'External Item',makerId:s.makers[0].id,makerVersion:1,controller:'buyer',revision:1,status:'Active',admission:'Open'}
  s.products.push(product)
  const send=(kind,data) => {
    const current=s.products.find(p=>p.id===product.id)
    const r=review(s,kind,{productId:product.id,productRevision:current.revision,...data},[phase(kind,.04,kind)])
    const settled=advance(s,r.id,'confirm')
    if(settled.status==='failed') advance(s,r.id,'archive')
    return settled
  }
  assert.equal(send('itemAdmission',{admission:'Revoked'}).status,'complete')
  assert.match(send('itemAdmission',{admission:'Certified'}).error,/permanently revoked/)
  s.role='buyer'
  assert.equal(send('itemProductLifecycle',{status:'Paused'}).status,'complete')
  assert.equal(send('itemProductLifecycle',{status:'Active'}).status,'complete')
  assert.equal(send('itemProductLifecycle',{status:'Archived'}).status,'complete')
  assert.match(send('itemProductLifecycle',{status:'Active'}).error,/active Product controller/)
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
