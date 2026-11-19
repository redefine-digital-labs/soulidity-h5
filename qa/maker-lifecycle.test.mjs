import assert from 'node:assert/strict'
import test from 'node:test'
import { deleteLocalMaker, draftSnapshot, releaseStatus, transitionMaker } from '../src/maker-lifecycle.js'

test('Release changes require the pinned version, controller, and current lifecycle revision',()=>{
  const maker={id:'test',owner:'alice',status:'Unlisted',versions:[{number:1},{number:2}]}
  const state={makers:[maker]}
  assert.equal(releaseStatus(maker,1),'Active')
  assert.equal(releaseStatus(maker,2),'Paused')
  const resume={makerId:'test',version:2,revision:0,from:'Paused',to:'Active'}
  assert.throws(()=>transitionMaker(state,resume,'bob'))
  transitionMaker(state,resume,'alice')
  assert.throws(()=>transitionMaker(state,resume,'alice'))
  transitionMaker(state,{...resume,revision:1,from:'Active',to:'Archived'},'alice')
  assert.equal(releaseStatus(maker,1),'Active')
  assert.throws(()=>transitionMaker(state,{...resume,revision:2,from:'Archived'},'alice'))
})

test('A draft with a resumable publish is retained until the request is archived',()=>{
  const maker={id:'draft',owner:'alice',status:'Draft',versions:[],draft:{name:'OC'},history:[]}
  const request={status:'failed',payload:{makerId:maker.id}}
  const state={connected:true,role:'alice',makers:[maker],requests:[request]}
  const snapshot=draftSnapshot(maker)
  assert.throws(()=>deleteLocalMaker(state,maker.id,'alice',snapshot))
  request.status='archived'
  assert.throws(()=>deleteLocalMaker(state,maker.id,'alice','stale'))
  deleteLocalMaker(state,maker.id,'alice',snapshot)
  assert.deepEqual(state.makers,[])
})

test('Deleting local work after release keeps the published Maker and its exact version',()=>{
  const release={number:1,lifecycle:'Archived',data:{name:'Released'}}
  const maker={id:'test',owner:'alice',status:'Archived',versions:[release],draft:{name:'Local edit'},history:[],successorOf:1}
  const state={connected:true,role:'alice',makers:[maker],requests:[]}
  deleteLocalMaker(state,maker.id,'alice',draftSnapshot(maker))
  assert.equal(state.makers[0],maker)
  assert.deepEqual(maker.draft,release.data)
  assert.notEqual(maker.draft,release.data)
  assert.equal(releaseStatus(maker,1),'Archived')
  assert.equal(maker.successorOf,undefined)
})
