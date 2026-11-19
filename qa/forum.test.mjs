import test from 'node:test'
import assert from 'node:assert/strict'
import {initialState} from '../src/model.js'
import {channelOf,forumDestination,forumRegistered,postPath,postsOf,publishPost,registerForum,replyPost} from '../src/forum.js'
import {selectSpeaker} from '../src/account.js'
const draft={title:'North Station',body:'Meet us at the platform.',type:'Log',channel:'questions'}
test('Forum posts and replies use the registered wallet profile in either speaking mode',()=>{
  const s=initialState(),soul=s.souls.find(a=>a.owner===s.role)
  selectSpeaker(s,s.role,soul.id,soul.epoch)
  const id=publishPost(s,s.role,draft)
  const p=postsOf(s).find(p=>p.id===id)
  assert.equal(p.author,'creator');assert.equal(channelOf(p),'questions')
  s.role='player';assert.throws(()=>replyPost(s,'creator',id,'No'))
  replyPost(s,'player',id,'I will be there.');assert.equal(p.replies[0].author,'player')
  assert.equal(postsOf(initialState()).some(p=>p.id===id),false)
})
test('Reading is public. Writing requires the current wallet and registration',()=>{
  const s=initialState();s.role='buyer'
  assert.equal(forumRegistered(s,s.role),false);assert.throws(()=>publishPost(s,s.role,draft))
  registerForum(s,s.role)
  assert.throws(()=>publishPost(s,s.role,{...draft,channel:'news'}))
  const id=publishPost(s,s.role,draft)
  s.connected=false;assert.ok(postsOf(s).find(p=>p.id===id))
  assert.throws(()=>replyPost(s,s.role,id,'Guest'));assert.throws(()=>registerForum(s,s.role))
})
test('Forum references stay inside the H5, including existing canonical links',()=>{
  for(const ref of ['https://www.soulidity.ai/community/posts/17','#/so/community/forum/posts/17','https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/community/forum/posts/17'])assert.equal(forumDestination(ref),postPath('17'))
  for(const ref of ['https://elsewhere.example/community/general','https://www.soulidity.ai.example/community','//example.org/','javascript:alert(1)'])assert.equal(forumDestination(ref),null)
})
