import test from 'node:test'
import assert from 'node:assert/strict'
import { initialState, upgradeState, makeRequest, phase, advance } from '../src/model.js'
import { issueProductInstance } from '../src/item-issuance.js'

const amber={id:'amber',name:'Amber',asset:'./assets/wardrobe-demo/signal-amber.png'}
const teal={id:'teal',name:'Teal',asset:'./assets/wardrobe-demo/signal-teal.png'}
function example(state) {
  const p={id:'P',type:'External Item',name:'Signal',author:'creator',controller:'creator',status:'Active',slot:'gear',
    makerId:'MAKER-TINY',makerVersion:1,supplyCap:1,issued:0,revision:1,styles:[teal,amber]}
  state.products.push(p)
  return p
}

test('legacy migration freezes the worn Style, then explicit thumbnail for inventory; repeated reads are stable',()=>{
  const state=initialState()
  example(state)
  const owned={id:'I',productId:'P',slot:'gear',owner:'player',cover:teal.asset,price:null,styles:[teal,amber]}
  state.items.push(owned,{...structuredClone(owned),id:'I2',cover:amber.asset})
  state.souls[0].equippedItems.gear='I'
  state.souls[0].equippedStyles.gear='amber'
  upgradeState(state)
  for(const id of ['I','I2']) {
    const row=state.items.find(i=>i.id===id)
    assert.equal(row.styleId,'amber')
    assert.equal(row.cover,amber.asset)
    assert.deepEqual(row.styles,[amber])
  }
  const after=structuredClone(state.items)
  upgradeState(state)
  assert.deepEqual(state.items,after)
})

test('incorrect Style and exhausted cap are rejected without creating an instance',()=>{
  const state=initialState()
  const product=example(state)
  const common={id:'I',recipient:'buyer'}
  assert.throws(()=>issueProductInstance(state,product,{...common,styleId:'missing'}),/Style/)
  const instance=issueProductInstance(state,product,{...common,styleId:'teal',price:0})
  assert.equal(instance.price,0)
  assert.equal(product.issued,1)
  assert.throws(()=>issueProductInstance(state,product,{...common,id:'I2',styleId:'amber'}),/issued/)
  assert.equal(state.items.filter(i=>i.productId==='P').length,1)
})

test('changed pending issuance requires a new review; stale product revision cannot consume the last unit',()=>{
  const state=initialState()
  const product=example(state)
  const request={key:'product/P',kind:'issueItem',title:'Issue owned Item',payload:{productId:'P',productRevision:1,recipient:'creator',styleId:'amber',distribution:'FIXED',price:4},phases:[phase('Issue',.04,'issueItem')]}
  const saved=makeRequest(state,request)
  for(const patch of [{styleId:'teal'},{distribution:'FREE',price:0},{price:6}]) {
    assert.throws(()=>makeRequest(state,{...request,payload:{...request.payload,...patch}}),/different issuance/)
  }
  issueProductInstance(state,product,{id:'G',styleId:'amber',recipient:'player',wardrobeSoulId:state.souls[0].id})
  assert.equal(advance(state,saved.id,'confirm').status,'failed')
  assert.equal(state.balances.creator,100)
  assert.equal(state.items.filter(i=>i.productId==='P').length,1)
})
