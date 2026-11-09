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
