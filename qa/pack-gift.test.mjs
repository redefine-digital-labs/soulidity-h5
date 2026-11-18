import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,initialState,makeRequest,phase,splitPrice} from '../src/model.js'
import {packOwned,packUsableOnSoul} from '../src/equipment.js'
import {soulSaleSnapshot} from '../src/soul-sale-snapshot.js'

function claim(state,pack,soul,verb='confirm') {
  const payload={packId:pack.id,makerId:pack.makerId,makerVersion:pack.makerVersion,offerRev:pack.offerRev || 0,split:splitPrice(pack,'pack'),
    soulId:soul.id,ownershipEpoch:soul.epoch,purpose:'wardrobe'}
  const request=makeRequest(state,{kind:'packAccess',key:'pack/'+pack.id+'/'+soul.id,title:'Wardrobe Pack',payload,
    phases:[phase('Claim Pack',pack.price,'packAccess')]})
  return advance(state,request.id,verb)
}
function fixture() {
  const state=initialState()
  state.role='player'
  return {state,pack:state.packs.find(p=>p.id==='PACK-SIGNAL'),soul:state.souls[0],product:state.products.find(p=>p.id==='PRODUCT-SIGNAL')}
}

test('free production access cannot deliver a gift; a Soul claim settles once, independently',()=>{
  const {state,pack,soul}=fixture()
  Object.assign(pack,{price:0,accessKind:'FREE'})
  const production=makeRequest(state,{kind:'packAccess',key:'player-production',title:'Player',payload:{packId:pack.id,purpose:'production'},
    phases:[phase('Claim Player access',0,'packAccess')]})
  assert.equal(advance(state,production.id,'confirm').status,'complete')
  assert.equal(packOwned(state,'player',pack),true)
  assert.equal(packUsableOnSoul(state,'player',pack,state.souls[0]),false)
  assert.equal(state.products.find(p=>p.id==='PRODUCT-SIGNAL').issued,0)
  const unknown=claim(state,pack,soul,'unknown')
  assert.equal(state.products.find(p=>p.id==='PRODUCT-SIGNAL').issued,0)
  advance(state,unknown.id,'query')
  advance(state,unknown.id,'query')
  const pass=state.souls[0].packPasses[pack.id]
  const instance=state.items.find(i=>i.id===pass.giftItemId)
  assert.equal(instance.wardrobeSoulId,soul.id)
  assert.equal(instance.styleId,'teal')
  assert.deepEqual(instance.styles.map(s=>s.id),['teal'])
  assert.equal(state.products.find(p=>p.id==='PRODUCT-SIGNAL').issued,1)
  assert.throws(()=>claim(state,pack,state.souls[0]),/already has this Pack/)
})

test('an exhausted or unauthorized gift blocks payment, slot activation and pass delivery atomically',()=>{
  for(const mode of ['sold out','changed controller','paused']){
    const {state,pack,soul,product}=fixture()
    const q=claim(state,pack,soul,'unknown')
    if(mode==='sold out') product.issued=product.supplyCap
    if(mode==='changed controller') product.controller='buyer'
    if(mode==='paused') product.status='Paused'
    advance(state,q.id,'query')
    const result=advance(state,q.id,'query')
    assert.equal(result.status,'failed')
    assert.equal(state.balances.player,100)
    assert.equal(state.souls[0].packPasses[pack.id],undefined)
    assert.equal(state.souls[0].equipment['back-signal'],undefined)
    assert.equal(state.items.some(i=>i.productId===product.id),false)
  }
})

test('Pack publication accepts only a released expansion reservation and a controlled gift Product',()=>{
  for(const invalid of ['forged part','unknown slot','unowned','alternative style','valid']){
    const {state,pack}=fixture()
    state.role='creator'
    const payload={makerId:pack.makerId,makerVersion:1,accessKind:'PAID',name:'Beacon kit',price:3,styles:[],
      reservationKey:'back-signal',gift:{productId:'PRODUCT-SIGNAL',styleId:'teal'}}
    if(invalid==='forged part') payload.extensionPart={...pack.extensionPart,key:'foreign'}
    if(invalid==='unknown slot')payload.reservationKey='arbitrary'
    if(invalid==='unowned')state.role='buyer'
    if(invalid==='alternative style')payload.gift.styleId='missing'
    const r=makeRequest(state,{kind:'publishPack',key:'publish',title:'Publish',payload,phases:[phase('Publish',0,'publishPack')]})
    const receipt=advance(state,r.id,'confirm')
    assert.equal(receipt.status,invalid==='valid'?'complete':'failed',invalid)
    if(invalid==='valid') {
      const published=state.packs.find(p=>p.id===receipt.results.packId)
      assert.deepEqual(published.slots,['back-signal'])
      assert.equal(published.extensionPart.packId,published.id)
      assert.equal(state.souls[0].tracks.some(p=>p.key==='back-signal'),false)
    }
  }
})

test('receipt traces a taken gift after a separate market transfer and exposes it once per pass',()=>{
  const {state,pack,soul}=fixture()
  const result=claim(state,pack,soul)
  const item=state.items.find(i=>i.id===result.results.giftItemId)
  const source=state.souls[0],pass=source.packPasses[pack.id]
  assert.equal(soulSaleSnapshot(state,source).packs[0].gift.status,'In wardrobe')
  source.equippedItems['back-signal']=item.id
  assert.equal(soulSaleSnapshot(state,source).packs[0].gift.status,'Worn')
  delete item.wardrobeSoulId
  delete source.equippedItems['back-signal']
  item.owner='buyer'
  const delivery=soulSaleSnapshot(state,source)
  assert.equal(delivery.packs[0].gift.status,'Taken out · excluded')
  assert.equal(delivery.packs[0].gift.id,pass.giftItemId)
  assert(!delivery.items.some(i=>i.id===item.id))
})
