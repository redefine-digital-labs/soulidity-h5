import test from 'node:test'
import assert from 'node:assert/strict'
import {initialState} from '../src/model.js'
import {activeEntry,addNote,enterWorld,evaluate,saveWorld,worldById,worldsOf} from '../src/worlds.js'

const form={name:'Archive',story:'Dispatches.',mode:'open',conditions:[]}
const maker={type:'maker',target:'MAKER-TINY/v1'}, pack={type:'pack',target:'PACK-ARCHIVE'}
const setup=()=>{
  const state=initialState(), id=saveWorld(state,'creator',form)
  state.role='player'
  const soul=state.souls[0]
  const selection={id,actor:'player',soulId:soul.id,epoch:0,revision:1}
  return {state,id,soul,selection}
}
test('Existing browser ledgers see all public worlds without mutating state',()=>{
  const state=initialState()
  assert.deepEqual(worldsOf(state).map(w=>w.mode),['open','any','all'])
  assert.equal(state.worlds,undefined)
})
test('Maker, collection and Pack attestations are scoped to the selected Soul',()=>{
  const {state,soul}=setup(), other=state.souls[1]
  other.packPasses['PACK-ARCHIVE']={};state.entitlements['player/PACK-ARCHIVE']={}
  assert.deepEqual(evaluate(state,{mode:'all',conditions:[maker,pack]},soul).rows.map(r=>r.match),[true,false])
  assert.equal(evaluate(state,{mode:'any',conditions:[maker,pack]},soul).eligible,true)
  assert.equal(evaluate(state,{mode:'all',conditions:[maker,pack]},soul).eligible,false)
  const privateSource={...soul,origin:'Direct create'}
  assert.equal(evaluate(state,{mode:'all',conditions:[maker]},privateSource).eligible,false)
  assert.equal(evaluate(state,{mode:'all',conditions:[{type:'collection',target:'COLL-ARCHIVE'}]},other).eligible,true)
})
test('Publishing requires the planner, current revision and a usable rule',()=>{
  const {state,id}=setup()
  assert.throws(()=>saveWorld(state,'player',form,id,1))
  state.role='creator'
  for(const conditions of [[],[maker,maker],[{type:'pack',target:'UNKNOWN'}]]){
    assert.throws(()=>saveWorld(state,'creator',{...form,mode:'all',conditions},id,1))
  }
  state.collections.push({id:'COLL-B',name:'Second',members:[]})
  assert.throws(()=>saveWorld(state,'creator',{...form,mode:'all',conditions:[{type:'collection',target:'COLL-ARCHIVE'},{type:'collection',target:'COLL-B'}]},id,1))
  saveWorld(state,'creator',{...form,mode:'all',conditions:[maker]},id,1)
  assert.throws(()=>saveWorld(state,'creator',form,id,1))
})
test('Entry rechecks rules, wallet, ownership epoch and duplicate submissions',()=>{
  const {state,id,soul,selection}=setup()
  state.role='creator';saveWorld(state,'creator',{...form,mode:'all',conditions:[maker,pack]},id,1)
  assert.throws(()=>enterWorld(state,selection))
  state.role='player'
  assert.throws(()=>enterWorld(state,selection),/rules changed/)
  selection.revision=2;assert.throws(()=>enterWorld(state,selection),/does not meet/)
  soul.packPasses['PACK-ARCHIVE']={};enterWorld(state,selection);enterWorld(state,selection)
  assert.equal(worldById(state,id).entries.length,1)
  state.role='creator';saveWorld(state,'creator',form,id,2)
  const w=worldById(state,id);assert.equal(activeEntry(w,soul).revision,2)
  state.role='buyer';soul.owner='buyer';soul.epoch++
  assert.equal(activeEntry(w,soul),undefined)
  assert.throws(()=>addNote(state,{...selection,actor:'buyer'},'stale'))
  const newSelection={...selection,actor:'buyer',epoch:1,revision:3}
  assert.throws(()=>addNote(state,newSelection,'before entry'))
  enterWorld(state,newSelection);addNote(state,newSelection,'Arrived')
  assert.equal(w.entries.length,2);assert.equal(w.notes[0].owner,'buyer')
})
test('Voluntary exit is specific to the visit, keeps custody, and re-entry checks the latest policy',async()=>{
  const {entryKey,entryState,leaveWorld,policyVersions}=await import('../src/worlds.js')
  const {state,id,soul,selection}=setup()
  enterWorld(state,selection)
  const old=worldById(state,id).entries[0]
  const ledgerBefore=structuredClone([soul,state.items,state.balances])
  state.role='creator';saveWorld(state,'creator',{...form,conditions:[pack],mode:'all'},id,1);state.role='player'
  const w=worldById(state,id)
  leaveWorld(state,{...selection,entryId:entryKey(old)})
  assert.equal(entryState(w,old,soul),'Left');assert.equal(activeEntry(w,soul),undefined)
  assert.deepEqual([soul,state.items,state.balances],ledgerBefore)
  assert.throws(()=>enterWorld(state,{...selection,revision:2}),/does not meet/)
  soul.packPasses['PACK-ARCHIVE']={};enterWorld(state,{...selection,revision:2})
  assert.throws(()=>leaveWorld(state,{...selection,entryId:entryKey(old)}))
  assert.deepEqual(policyVersions(w).map(p=>p.mode),['open','all'])
})
test('Editing content preserves entry policy, old replies and the holder roster',async()=>{
  const {worldContent,policyVersions,leaveWorld,entryKey}=await import('../src/worlds.js')
  const {state,id,selection,soul}=setup()
  const post={...worldContent(),prompt:'First letter?'}
  state.role='creator'
  saveWorld(state,'creator',{...form,content:post},id,1,1)
  assert.throws(()=>saveWorld(state,'creator',{...form,content:post},id,1,1),/content changed/)
  state.role='player';enterWorld(state,selection)
  let w=worldById(state,id)
  const selectionA={...selection,topicId:w.content.topicId,entryId:entryKey(activeEntry(w,soul))}
  addNote(state,selectionA,'North Station.')
  state.role='creator'
  saveWorld(state,'creator',{...form,content:{...post,prompt:'Next station?'}},id,1,2)
  w=worldById(state,id)
  assert.deepEqual(policyVersions(w).map(p=>p.revision),[1])
  state.role='player';assert.throws(()=>addNote(state,selectionA,'old draft'),/topic changed/)
  assert.equal(w.notes[0].topicText,post.prompt)
  leaveWorld(state,selectionA)
  assert.equal(activeEntry(w,soul),undefined)
  assert.throws(()=>addNote(state,{...selection,topicId:w.content.topicId},'outside'))
  enterWorld(state,selection)
  assert.throws(()=>addNote(state,{...selectionA,topicId:w.content.topicId},'earlier visit'))
  soul.owner='buyer';soul.epoch++;assert.equal(activeEntry(w,soul),undefined)
})
test('Restricted topics and archived replies follow entry, ownership and original audience',async()=>{
  const {topicView,worldContent}=await import('../src/worlds.js')
  const {state,id,soul,selection}=setup()
  const publish=(prompt,topicVisibility)=>{
    state.role='creator'
    const w=worldById(state,id)
    saveWorld(state,'creator',{...form,content:{...worldContent(w),prompt,topicVisibility,topicImage:'local:picture'}},id,w.revision)
    return worldById(state,id)
  }
  let w=publish('Inside topic','members')
  const privateTopic=w.content.topicId
  state.role='player';assert.equal(topicView(state,w).prompt,'')
  assert.equal(topicView(state,w).image,'')
  enterWorld(state,selection);addNote(state,{...selection,topicId:privateTopic},'Resident reply')
  assert.equal(topicView(state,w).replies.length,1)
  soul.owner='buyer';soul.epoch++
  assert.equal(topicView(state,w).locked,true)
  state.role='buyer';assert.deepEqual(topicView(state,w).replies,[])
  w=publish('Inside topic','public')
  assert.notEqual(w.content.topicId,privateTopic)
  assert.equal(topicView(state,w).archives.length,1)
  state.connected=false
  assert.deepEqual(topicView(state,w).archives,[])
  assert.equal(topicView(state,w).prompt,'Inside topic');assert.equal(w.revision,1)
})
test('Wallet and speaking identity stay distinct across wallet switches, sale and reacquisition',async()=>{
  const {person,savePerson,selectSpeaker,speaker}=await import('../src/account.js')
  const {state,id,soul,selection}=setup()
  savePerson(state,'player',0,'Night courier','Letters');assert.equal(person(state,'player').name,'Night courier')
  selectSpeaker(state,'player',soul.id,soul.epoch)
  assert.equal(state.role,'player');assert.equal(activeEntry(worldById(state,id),soul),undefined)
  assert.throws(()=>addNote(state,selection,'Not admitted'))
  enterWorld(state,selection);selectSpeaker(state,'player','')
  assert.throws(()=>addNote(state,selection,'Wrong identity'),/identity/)
  selectSpeaker(state,'player',soul.id,soul.epoch);addNote(state,selection,'First dispatch')
  assert.equal(worldById(state,id).notes[0].ownerName,'Night courier')
  state.role='buyer';assert.equal(speaker(state),null);assert.throws(()=>selectSpeaker(state,'buyer',soul.id,soul.epoch))
  state.role='player';assert.equal(speaker(state).id,soul.id);soul.owner='buyer';soul.epoch++;assert.equal(speaker(state),null)
  soul.owner='player';soul.epoch++;assert.equal(speaker(state),null)
  assert.throws(()=>savePerson(state,'buyer',0,'Other',''))
})
