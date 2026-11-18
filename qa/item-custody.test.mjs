import test from 'node:test'
import assert from 'node:assert/strict'
import { advance, initialState, makeRequest, phase, verifyEquipmentTarget } from '../src/model.js'
import { itemCompatibility } from '../src/equipment.js'
import { issueProductInstance, issuanceIssue } from '../src/item-issuance.js'

function pairedSouls() {
  const state = initialState()
  state.role = 'player'
  const a = state.souls[0]
  const b = structuredClone(a)
  b.id = 'SOUL-SECOND'
  const gear = a.tracks.find(p => p.key === 'gear')
  Object.assign(gear,{required:true,capacity:2,defaultItem:'a'})
  Object.assign(a.wardrobeDefinition.parts.find(p=>p.key==='gear'),gear)
  state.souls.push(b)
  const product = {id:'TEST-GEAR',status:'Active',type:'External Item',slot:'gear',makerId:a.makerId,makerVersion:1,
    name:'Signal',author:'creator',issued:0,revision:1,styles:[{id:'amber',name:'Amber',asset:'./assets/wardrobe-demo/signal-amber.png'},{id:'teal',name:'Teal',asset:'./assets/wardrobe-demo/signal-teal.png'}]}
  state.products.push(product)
  const item = issueProductInstance(state,product,{id:'TEST-ITEM',styleId:'amber',recipient:'player'})
  return {state,a,b,product,item}
}

function submit(state,action,soul,item,fields) {
  const payload={id:soul.id,epoch:soul.epoch,revision:soul.revision,itemId:item.id,itemRevision:item.marketRev,...fields}
  const request=makeRequest(state,{kind:action,title:action,key:action+'/'+soul.id,payload,returnTo:'/',phases:[phase(action,0,action)]})
  return advance(state,request.id,'confirm')
}

function placement(soul,item,position) {
  return {look:{...soul.equipment,[position]:'owned-'+item.id},itemRefs:{...soul.equippedItems,[position]:item.id},
    styles:{...soul.equippedStyles,[position]:item.styleId},tints:{...soul.equippedTints},wardrobePolicy:1}
}

test('one issued Style travels A → wallet → B; required first and optional second positions restore separately',()=>{
  for (const position of ['gear','gear@2']) {
    const {state,a,b,item} = pairedSouls()
    const read = id=>state.souls.find(s=>s.id===id)
    const asset = ()=>state.items.find(i=>i.id===item.id)
    assert.equal(submit(state,'equip',read(a.id),asset(),placement(read(a.id),asset(),position)).status,'complete')
    assert.equal(asset().wardrobeSoulId,a.id)
    assert.throws(()=>verifyEquipmentTarget(state,read(b.id),placement(read(b.id),asset(),'gear')),/another Soul wardrobe/)
    assert.equal(submit(state,'moveWardrobeItem',read(a.id),asset(),{direction:'return'}).status,'complete')
    assert.equal(read(a.id).equipment[position],position==='gear'?'a':'none')
    assert.equal(read(a.id).equippedItems[position],undefined)
    assert.equal(asset().wardrobeSoulId,undefined)
    assert.equal(asset().styleName,'Amber')
    assert.equal(submit(state,'equip',read(b.id),asset(),placement(read(b.id),asset(),'gear')).status,'complete')
    assert.equal(asset().wardrobeSoulId,b.id)
    assert.equal(read(b.id).equippedItems.gear,item.id)
    assert.equal(read(b.id).equippedStyles.gear,'amber')
    assert.equal(state.items.filter(i=>i.id===item.id).length,1)
  }
})

test('listed, incompatible and forged placements leave the Item in its wallet',()=>{
  const {state,a,item}=pairedSouls()
  const target=placement(a,item,'gear')
  item.price=0
  assert.throws(()=>verifyEquipmentTarget(state,a,target),/listed or occupied/)
  item.price=null
  assert.throws(()=>verifyEquipmentTarget(state,a,{...target,styles:{...target.styles,gear:'teal'}}),/style/)
  assert.throws(()=>verifyEquipmentTarget(state,a,placement(a,item,'body')),/Different Part/)
  assert.equal(item.wardrobeSoulId,undefined)
  assert.deepEqual(a.equippedItems,{})
})

test('pausing or archiving supply blocks new issuance while an existing Item remains compatible',()=>{
  const {state,a,product,item}=pairedSouls()
  for (const status of ['Paused','Archived']) {
    product.status=status
    assert.ok(issuanceIssue(product,item.styleId))
    assert.equal(itemCompatibility(state,item,a,'gear'),'')
    assert.doesNotThrow(()=>verifyEquipmentTarget(state,a,placement(a,item,'gear')))
  }
})

test('source publication prepared before a resale cannot expose the new holder’s wardrobe', () => {
  const state = initialState()
  const soul = state.souls[0], maker = state.makers.find(m=>m.id===soul.makerId)
  maker.status='Private source'
  maker.owner=soul.owner
  state.role=soul.owner
  const req=makeRequest(state,{key:'private-source',kind:'activateWardrobeMaker',title:'Publish source',
    payload:{makerId:maker.id,version:soul.makerVersion,soulId:soul.id,epoch:soul.epoch},
    phases:[phase('Publish',0,'activateWardrobeMaker')]})
  soul.owner='buyer'
  soul.epoch++
  const result=advance(state,req.id,'confirm')
  assert.match(result.error,/original source author/)
  assert.equal(state.makers.find(m=>m.id===maker.id).status,'Private source')
})
