import test from 'node:test'
import assert from 'node:assert/strict'
import {initialState,makeRequest,advance,phase,newSoul} from '../src/model.js'
import {wardrobeSetupPolicy} from '../src/equipment.js'

test('fixed and unverifiable releases reject old requests even after a signed storage phase; no charge or rebind',()=>{
  for(const version of [1,0,99]){
    const s=initialState(),m=s.makers[0],a=s.souls[1]
    Object.assign(a,{origin:'Animacraft',makerId:m.id,makerVersion:version,price:null})
    m.versions.push({...structuredClone(m.versions[0]),number:2})
    m.versions[0].data.composable=false
    const payload={id:a.id,epoch:0,data:m.versions[1].data}
    const order={key:'old',kind:'enableWardrobe',title:'Old setup',payload,phases:[phase('Store',.04),phase('Enable',.06,'enableWardrobe')]}
    assert.throws(()=>makeRequest(s,order),/declares no|No verified/)
    s.requests.push({...order,actor:a.owner,id:'old',status:'unknown',cursor:0,receipts:[],results:{}})
    const balance=s.balances[a.owner]
    assert.equal(advance(s,'old','query').status,'failed')
    assert.equal(s.balances[a.owner],balance)
    assert.equal(s.souls[1].original,null)
    assert.equal(s.souls[1].makerId,m.id)
  }
})
test('declared slots restore only the bound release and keep the original Maker, asset and artwork',()=>{
  const s=initialState(),m=s.makers[0],a=newSoul('SOUL-LEGACY',{origin:'Animacraft',makerId:m.id,makerVersion:1,selections:{gear:'c'},cover:'original.png'},s.role)
  s.souls.push(a)
  m.versions.push({...structuredClone(m.versions[0]),number:2})
  m.versions[1].data.composable=false
  const request=payload=>makeRequest(s,{key:'restore',kind:'enableWardrobe',title:'Restore slots',payload:{id:a.id,epoch:0,...payload},phases:[phase('Enable',.06,'enableWardrobe')]})
  assert.throws(()=>request({useRelease:true,data:m.draft}),/only the slots/)
  assert.equal(advance(s,request({useRelease:true}).id,'confirm').status,'complete')
  const saved=s.souls.find(row=>row.id===a.id)
  assert.equal(saved.makerId,m.id);assert.equal(saved.makerVersion,1);assert.equal(saved.equipment.gear,'c')
  assert.equal(saved.cover,a.cover);assert.equal(s.makers.length,1)
  assert.equal(wardrobeSetupPolicy(s,saved).mode,'enabled')
})
