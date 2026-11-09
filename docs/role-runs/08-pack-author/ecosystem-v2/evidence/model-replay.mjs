import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dir = resolve(process.argv[2] || '.')
const load = name => import(pathToFileURL(resolve(dir,'src',name)))
const { initialState, makeRequest, advance, phase, basicLook } = await load('model.js')
const { packOwned, packDraftErrors, packCompletionQuote, heldPackPass } = await load('equipment.js')
const audit = []
let seq=0
const request = (state,kind,payload,action,amount=0) => makeRequest(state,{
  key:'pack-audit-'+(++seq),kind,title:kind,payload,phases:[phase(action,amount,action)]
})
const commit = (state,req) => advance(state,req.id,'confirm')
const style = {id:'expedition',slot:'gear',label:'Expedition Gear C',asset:'./assets/layers/gear-c.png'}
const modes = ['UNLIMITED_FREE','PAID_EVERY_TIME','FREE_QUOTA_THEN_PAID','FREE_QUOTA_THEN_BLOCK']
const access = ['FREE','PAID','INCLUDED_WITH_MAKER']
const completion = (mode,cap=0) => ({mode,price:mode.includes('PAID')?2:0,freeQuota:mode.startsWith('FREE_QUOTA')?1:0,totalCap:cap})
const payload = (state, accessKind, policy) => ({name:'Audit Gear',styles:[style],slots:['gear'],makerId:state.makers[0].id,
  makerVersion:1,accessKind,price:accessKind==='PAID'?7.5:0,completion:policy})
const pack = (state,accessKind,policy) => {
  state.role='player'
  const raw=commit(state,request(state,'publishPack',payload(state,accessKind,policy),'publishPack',.04))
  assert.equal(raw.status,'complete',raw.error)
  return state.packs.find(p=>p.id===raw.results.packId)
}
const getPack = (state,id) => state.packs.find(p=>p.id===id)
const acquire = (state,id,wallet) => {
  state.role=wallet
  const p=getPack(state,id)
  return commit(state,request(state,'packAccess',{packId:id,offerRev:p.offerRev},'packAccess',p.price))
}
function completeRequest(state,p,wallet,makerVersion=1) {
  state.role=wallet
  const look = {...basicLook,gear:p.id+'/expedition'}
  const packQuote = packCompletionQuote(state,wallet,[p.id])
  return request(state,'complete',{name:'Audit Soul',look,selections:look,makerId:p.makerId,makerVersion,
    sourceCreator:'creator',completeFee:0,packQuote,packFee:packQuote[0].amount,attachedPacks:[p.id]},
    'createSoul',packQuote[0].amount)
}
const report = (id,details) => audit.push({id,details})

for (const accessKind of access) {
  for (const mode of modes) {
    const state=initialState()
    const p=pack(state,accessKind,completion(mode))
    const maker=state.makers[0]
    maker.versions[0].data.accessFee=3
    maker.versions.push({number:2,data:{...structuredClone(maker.versions[0].data),accessFee:4}})
    if (accessKind === 'INCLUDED_WITH_MAKER') {
      state.entitlements['buyer/MAKER-TINY/2']=true
      assert(!packOwned(state,'buyer',p))
      state.entitlements['buyer/MAKER-TINY/1']=true
      assert.equal(heldPackPass(state,'buyer',p.id),null)
    } else {
      const purchased=acquire(state,p.id,'buyer')
      assert.equal(purchased.status,'complete')
      const balance=state.balances.buyer
      assert.equal(acquire(state,p.id,'buyer').status,'failed')
      assert.equal(state.balances.buyer,balance)
      assert.equal(balance,100-p.price)
      assert.equal(heldPackPass(state,'buyer',p.id).paid,p.price)
      assert(!packOwned(state,'nft',p))
      state.entitlements['buyer/MAKER-TINY/1']=true
    }
    assert(packOwned(state,'buyer',p))
    assert(!packOwned(state,'nft',p))
    assert.equal(state.packUsage[p.id],undefined)
    const first=mode==='PAID_EVERY_TIME'?2:0
    const before=state.balances.buyer
    state.entitlements['buyer/MAKER-TINY/2']=true
    const wrongVersion=completeRequest(state,p,'buyer',2)
    assert.match(commit(state,wrongVersion).error,/another Maker release/)
    assert.equal(state.balances.buyer,before)
    const result=commit(state,completeRequest(state,p,'buyer'))
    assert.equal(result.status,'complete',result.error)
    assert.equal(state.balances.buyer,before-first)
    assert.equal(state.packUsage[p.id].buyer,1)
    assert.equal(state.souls[0].makerVersion,1)
    let next
    if(mode==='FREE_QUOTA_THEN_BLOCK'){
      assert.throws(()=>completeRequest(state,p,'buyer'),/no free completions/)
      next='blocked'
    }else{
      const r=completeRequest(state,p,'buyer')
      next=mode.includes('PAID')?2:0
      assert.equal(r.phases[0].amount,next)
      assert.equal(commit(state,r).status,'complete')
      assert.equal(state.packUsage[p.id].buyer,2)
      assert.equal(state.balances.buyer,before-first-next)
    }
    report(accessKind+'/'+mode,{first,next})
  }
}
{
  const s=initialState()
  const p=pack(s,'FREE',completion('FREE_QUOTA_THEN_PAID',2))
  for(const role of ['buyer','nft','creator']) assert.equal(acquire(s,p.id,role).status,'complete')
  assert.equal(packCompletionQuote(s,'buyer',[p.id,p.id]).length,1)
  assert.equal(commit(s,completeRequest(s,p,'buyer')).status,'complete')
  const old=completeRequest(s,p,'nft')
  assert.equal(commit(s,completeRequest(s,p,'creator')).status,'complete')
  const n=s.souls.length,b=s.balances.nft
  s.role='nft'
  const failed=commit(s,old)
  assert.match(failed.error,/completion cap/)
  assert.equal(s.souls.length,n)
  assert.equal(s.balances.nft,b)
  assert.equal(s.packUsage[p.id].nft,undefined)
  assert(packOwned(s,'nft',p))
  const other=pack(s,'FREE',completion('UNLIMITED_FREE'))
  assert.equal(acquire(s,other.id,'nft').status,'complete')
  assert.equal(packCompletionQuote(s,'nft',[other.id]).length,1)
  report('B03.08',{usage:s.packUsage[p.id],oldQuote:failed.error,passRetained:true,otherPackUnaffected:true})
}
{
  const s=initialState(),m=s.makers[0]
  s.role='player'
  const before=s.balances.player
  const invalid = (patch,error) => {
    const r=commit(s,request(s,'publishPack',{...payload(s,'FREE',completion('UNLIMITED_FREE')),...patch},'publishPack',.04))
    assert.match(r.error,error);assert.equal(s.balances.player,before);assert.equal(s.packs.length,1)
  }
  m.status='Private source';invalid({},/Publish the source Maker/)
  m.status='Unlisted';invalid({},/Publish the source Maker/)
  m.status='Published';m.versions[0].data.composable=false;invalid({},/fixed appearance/)
  m.versions[0].data.composable=true;invalid({makerVersion:999},/Publish the source Maker/)
  invalid({styles:[{...style,slot:'face'}]},/compatible Part/)
  for(const patch of [{name:' '},{styles:[]},{accessKind:'PAID',price:-1},{accessKind:'PAID',price:100.01},
    {completion:{...completion('PAID_EVERY_TIME'),price:0}},{completion:{...completion('PAID_EVERY_TIME'),price:101}},
    {completion:{...completion('FREE_QUOTA_THEN_BLOCK'),freeQuota:0}},{completion:{...completion('FREE_QUOTA_THEN_BLOCK'),freeQuota:3,totalCap:2}},
    {completion:{...completion('UNLIMITED_FREE'),totalCap:1001}}])
    assert(packDraftErrors({...payload(s,'FREE',completion('UNLIMITED_FREE')),...patch},['gear']).length)
  report('B01.02/B02.02/B03.09',{source:['private','unlisted','fixed','v999','wrong slot'],draftInvalid:9,failedNoFee:true})
}
{
  const s=initialState()
  const p=pack(s,'INCLUDED_WITH_MAKER',completion('UNLIMITED_FREE'))
  s.role='player'
  const paused=commit(s,request(s,'packOffer',{packId:p.id,offerRev:1,paused:true},'packOffer',.02))
  assert.equal(paused.status,'complete')
  const pausedPack=getPack(s,p.id)
  assert.equal(pausedPack.offerPaused,true)
  assert(packOwned(s,'buyer',pausedPack))
  assert.equal(heldPackPass(s,'buyer',p.id),null)
  assert.equal(s.balances.player,99.94)
  s.role='creator'
  const denied=commit(s,request(s,'packOffer',{packId:p.id,offerRev:2,paused:false},'packOffer',.02))
  assert.equal(denied.status,'failed')
  assert.equal(s.balances.creator,100)
  report('B03.03/B06.02',{freeParentDerivedAfterPause:true,explicitPass:false,wrongWalletNoFee:true})
}
{
  const s=initialState()
  s.makers[0].versions[0].data.accessFee=3
  const p=pack(s,'INCLUDED_WITH_MAKER',completion('UNLIMITED_FREE'))
  assert(!packOwned(s,'nft',p))
  const result=acquire(s,p.id,'nft')
  // A forced synthetic request is not a browser or native flow. Record whether the commit path rejects it.
  report('B03.03 synthetic negative',{request:result.status,passMinted:!!heldPackPass(s,'nft',p.id),expected:'failed; no Pass without exact Maker access'})
}
{
  const s=initialState()
  const p=pack(s,'PAID',completion('PAID_EVERY_TIME'))
  s.role='player'
  s.balances.player=.05
  const r=makeRequest(s,{key:'audit-funds',kind:'publishPack',title:'publishPack',payload:payload(s,'FREE',completion('UNLIMITED_FREE')),
    phases:[phase('Store',.04),phase('Publish',.04,'publishPack')]})
  assert.equal(commit(s,r).cursor,1)
  const opening=s.packs.length
  assert.match(commit(s,r).error,/Insufficient demo balance/)
  assert.equal(s.balances.player,.01)
  assert.equal(s.packs.length,opening)
  assert.equal(s.requests.find(q=>q.id===r.id).receipts.length,1)
  s.balances.buyer=7.49
  assert.match(acquire(s,p.id,'buyer').error,/Insufficient demo balance/)
  assert.equal(s.balances.buyer,7.49)
  assert(!heldPackPass(s,'buyer',p.id))
  s.balances.buyer=9.49
  assert.equal(acquire(s,p.id,'buyer').status,'complete')
  const priorSouls=s.souls.length
  assert.match(commit(s,completeRequest(s,p,'buyer')).error,/Insufficient demo balance/)
  assert.equal(s.balances.buyer,1.99)
  assert.equal(s.souls.length,priorSouls)
  assert.equal(s.packUsage[p.id],undefined)
  report('B03.11',{priorStoreReceiptPreserved:true,noPackOnFailedPublish:true,noPassOnFailedPurchase:true,noSoulOrUsageOnFailedComplete:true})
}
console.log(JSON.stringify(audit,null,2))
