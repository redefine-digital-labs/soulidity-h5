import assert from 'node:assert/strict'
import test from 'node:test'
import { advance, initialState, makeRequest, phase } from '../src/model.js'

function seed() {
  const state=initialState()
  state.role='player'
  const maker=state.makers[0], release=maker.versions[0]
  const product={...structuredClone(state.products.find(row=>row.id==='PRODUCT-SIGNAL')),id:'MINT-GEAR',slot:'gear',supplyCap:1,issued:0}
  state.products.push(product)
  release.mintGift={productId:product.id,styleId:product.styles[0].id}
  release.mintOfferRev=1
  return {state,maker,release,product}
}
function order({state,maker,release},key) {
  return makeRequest(state,{kind:'complete',key,title:'Complete',payload:{makerId:maker.id,makerVersion:release.number,
    mintGift:release.mintGift,mintOfferRev:release.mintOfferRev,completeFee:0,sourceCreator:maker.owner,
    look:{gear:'none'},name:'Mint with bonus'},phases:[phase('Complete',0,'createSoul')]})
}

test('Mint gives the exact quoted Style, consumes one shared unit and stores it in that new Soul',()=>{
  const fixture=seed(), {state,product}=fixture
  const saved=order(fixture,'first')
  const result=advance(state,saved.id,'confirm')
  assert.equal(result.status,'complete',result.error)
  const item=state.items.find(i=>i.id===result.results.mintGiftId)
  assert.equal(item.wardrobeSoulId,result.results.soulId)
  assert.equal(item.styleId,product.styles[0].id)
  assert.equal(item.styles.length,1)
  assert.throws(()=>order(fixture,'second'),/issued/)
})
test('changing the Mint bonus after review invalidates the old quote before creating a Soul',()=>{
  const fixture=seed(), {state,release}=fixture
  const saved=order(fixture,'stale')
  const before=state.souls.length
  release.mintGift=null
  release.mintOfferRev++
  const result=advance(state,saved.id,'confirm')
  assert.notEqual(result.status,'complete')
  assert.equal(state.souls.length,before)
})
