import {person,selectSpeaker,speaker} from './account.js'
import { idFor } from './model.js'
import { soulPackPass } from './equipment.js'

export const modes = {open:'Open entry', all:'Match all conditions', any:'Match any condition'}
export const types = {maker:'Maker release', collection:'Collection membership', pack:'Soul Pack unlock'}
const seeds = [
  {id:'NEON-ARCHIVE',name:'Neon Archive',story:'In the Neon Archive, memories travel by night train inside sealed letters. Couriers meet at North Station to carry the last deliveries into the city.',mode:'open',conditions:[]},
  {id:'COURIER-GUILD',name:'Archive Courier Guild',story:'A dispatch room for Archive Couriers. Enter with a Soul from the founding Maker release or a member of the Archive collection.',mode:'any',conditions:[{type:'maker',target:'MAKER-TINY/v1'},{type:'collection',target:'COLL-ARCHIVE'}]},
  {id:'NEON-EXPEDITION',name:'Neon Expedition',story:'Expedition crews record their journeys beyond the city grid. Bring your Archive courier and its expedition kit.',mode:'all',conditions:[{type:'maker',target:'MAKER-TINY/v1'},{type:'pack',target:'PACK-ARCHIVE'}]},
].map(w=>({...w,planner:'creator',revision:1,entries:[],notes:[]}))
const archiveScene = {
  image:'./assets/worlds/north-station.jpg',caption:'North Station · The last train',
  prompt:'The last train has brought a letter with no address. Who would your Soul deliver it to, and why?',
  topicImage:'./assets/worlds/memory-letter.jpg',topicId:'NEON-FIRST-LETTER',
}
export function worldContent(world){
  return world?.content ?? (world?.id==='NEON-ARCHIVE'?archiveScene:{image:'',caption:'',prompt:'',topicImage:'',topicId:null})
}
export const forumHome='https://www.soulidity.ai/community'
export const seededWorld=id=>seeds.some(w=>w.id===id)
function forumReference(value){
  if (!value?.trim()) return ''
  let url
  try{url=new URL(value.trim())}catch{}
  if(!url || url.protocol!=='https:' || !['www.soulidity.ai','soulidity.ai'].includes(url.hostname) || url.port || url.username || url.password || !/^\/community(?:\/|$)/.test(url.pathname))
    throw Error('Use a Soulidity Community channel or post URL.')
  return forumHome+url.pathname.slice('/community'.length)+url.search+url.hash
}
export function topicView(state,w){
  const c=worldContent(w), scope=c.topicVisibility || 'public'
  const member=state.connected && (state.role===w.planner || state.souls.some(s=>s.owner===state.role && activeEntry(w,s)))
  const readable=scope==='public' || member
  const archives=w.notes.filter(n=>n.topicId && n.topicId!==c.topicId && (member || (w.topicScopes?.[n.topicId] || n.topicVisibility || 'public')==='public'))
  return {locked:!!c.prompt && !readable,scope,prompt:readable?c.prompt:'',image:readable?c.topicImage:'',
    replies:readable?w.notes.filter(n=>n.topicId && n.topicId===c.topicId):[],archives}
}
const ruleKeys=conditions=>conditions.map(c=>JSON.stringify([c.type,c.target])).sort().join('|')
export const worldsOf = state => state.worlds ?? seeds
export const worldById = (state,id) => worldsOf(state).find(w=>w.id===id)
function writable(state){return state.worlds ??= structuredClone(seeds)}
function wallet(state,actor){
  if (!state.connected || state.role!==actor) throw Error('Reconnect your wallet and review this action.')
}
export function catalog(state){
  return {
    maker:state.makers.filter(m=>m.status!=='Private source').flatMap(m=>m.versions.map(v=>({id:m.id+'/v'+v.number,name:v.data.name+' · V'+v.number}))),
    collection:state.collections.map(c=>({id:c.id,name:c.name})),
    pack:state.packs.filter(p=>p.status==='Published' || p.status==='Archived' || p.status==='Paused').map(p=>({id:p.id,name:p.name})),
  }
}
export function ruleLabel(options,c){return options[c.type]?.find(v=>v.id===c.target)?.name || c.target}
export function evaluate(state,world,soul){
  const options=catalog(state)
  const rows=world.conditions.map(c=>{
    let match=false, actual=''
    if (soul && c.type==='maker'){
      const release=soul.makerId+'/v'+soul.makerVersion
      match=soul.origin==='Animacraft' && c.target===release
      actual=soul.origin==='Animacraft' ? ruleLabel(options,{type:'maker',target:release}) : soul.origin
    }
    if (soul && c.type==='collection'){
      match=soul.collectionId===c.target
      actual=soul.collectionId ? ruleLabel(options,{type:'collection',target:soul.collectionId}) : 'No collection'
    }
    if (soul && c.type==='pack'){
      match=!!soulPackPass(soul,c.target)
      actual=match?'Unlocked on this Soul':'Locked on this Soul'
    }
    return {...c,label:ruleLabel(options,c),match,actual}
  })
  return {rows,eligible:!!soul && (world.mode==='open' || (rows.length>0 && (world.mode==='all'?rows.every(r=>r.match):rows.some(r=>r.match))))}
}
function validateRules(state,mode,conditions){
  const options=catalog(state)
  if (mode!=='open' && !conditions.length) throw Error('Add at least one condition.')
  if (conditions.some(c=>!options[c.type]?.some(v=>v.id===c.target))) throw Error('Select an available target for every condition.')
  if (new Set(conditions.map(c=>JSON.stringify(c))).size!==conditions.length) throw Error('Each condition must have a different target or type.')
  if (mode==='all'){
    const releases=new Set(), collections=new Set()
    for (const c of conditions){
      if(c.type==='maker') releases.add(c.target)
      if(c.type==='collection') collections.add(c.target)
      if(c.type==='pack'){
        const pack=state.packs.find(p=>p.id===c.target)
        releases.add(pack.makerId+'/v'+(pack.makerVersion??1))
      }
    }
    if (releases.size>1 || collections.size>1) throw Error('One Soul cannot belong to multiple Maker releases or collections. Change the targets or use Match any condition.')
  }
}
export function saveWorld(state,actor,form,id,revision,editRevision){
  wallet(state,actor)
  const existing=id && worldById(state,id)
  if (id && (!existing || existing.planner!==actor || existing.revision!==revision)) throw Error('World or planner changed. Reopen the editor.')
  if (existing && editRevision!==undefined && (existing.editRevision||0)!==editRevision) throw Error('The world content changed. Reopen the editor before saving.')
  const name=form.name.trim(), story=form.story.trim()
  if (!name || !story) throw Error('Give your world a name and an introduction.')
  if (name.length>80 || story.length>2000) throw Error('Shorten the world name or introduction.')
  if (!Object.hasOwn(modes,form.mode)) throw Error('Choose an admission policy.')
  const conditions=form.mode==='open'?[]:form.conditions.map(({type,target})=>({type,target}))
  const changed=!existing || existing.mode!==form.mode || ruleKeys(existing.conditions)!==ruleKeys(conditions)
  if(changed) validateRules(state,form.mode,conditions)
  const old=worldContent(existing)
  const input=form.content || old
  const prompt=input.prompt.trim(), caption=input.image?input.caption.trim():''
  if (prompt.length>600 || caption.length>140) throw Error('Shorten the topic or scene caption.')
  const scope=input.topicVisibility || 'public'
  if (!['members','public'].includes(scope)) throw Error('Choose a topic audience.')
  const broader=old.topicVisibility==='members' && scope==='public'
  const content={topicVisibility:scope,forumUrl:forumReference(input.forumUrl),image:input.image,caption,prompt,topicImage:prompt?input.topicImage:'',topicId:null}
  if (prompt) content.topicId=old.prompt===prompt && !broader?old.topicId:idFor(state,'topic')
  const world={...existing,name,story,mode:form.mode,conditions:changed?conditions:existing.conditions,content,editRevision:(existing?.editRevision||0)+1,
    revision:(existing?.revision??0)+(changed?1:0),planner:actor}
  if(old.topicId && old.topicId!==content.topicId) world.topicScopes={...world.topicScopes,[old.topicId]:old.topicVisibility||'public'}
  if(changed){
    const prior=existing?policyVersions(existing):[]
    world.policies=[...prior,{revision:world.revision,mode:world.mode,conditions:structuredClone(conditions),actor,at:new Date().toISOString()}]
  }
  const list=writable(state)
  if (id) list[list.findIndex(w=>w.id===id)]=world
  else list.unshift(Object.assign(world,{id:idFor(state,'world'),entries:[],notes:[]}))
  return world.id
}
export function policyVersions(world){
  return world.policies || [{revision:world.revision,mode:world.mode,conditions:world.conditions,actor:world.planner}]
}
export const entryKey=e=>e.id || [e.soulId,e.owner,e.epoch,e.at].join('/')
export const entryState=(world,e,soul)=>{
  if(world.exits?.some(exit=>exit.entryId===entryKey(e))) return 'Left'
  return soul && soul.owner===e.owner && soul.epoch===e.epoch?'Inside':'Ownership changed'
}
export const activeEntry=(world,soul)=>soul && world.entries.find(e=>e.soulId===soul.id && entryState(world,e,soul)==='Inside')
export function leaveWorld(state,selection){
  const {world,soul}=context(state,selection)
  const entry=activeEntry(world,soul)
  if (!entry || entryKey(entry)!==selection.entryId) throw Error('This visit has changed. Review the current visit before leaving.')
  const current=writable(state).find(w=>w.id===world.id)
  current.exits??=[]
  current.exits.push({id:idFor(state,'exit'),entryId:selection.entryId,soulId:soul.id,owner:soul.owner,epoch:soul.epoch,revision:entry.revision,at:new Date().toISOString()})
}
function context(state,{id,actor,soulId,epoch}){
  wallet(state,actor)
  const world=worldById(state,id), soul=state.souls.find(s=>s.id===soulId)
  if (!world || !soul || soul.owner!==actor || soul.epoch!==epoch) throw Error('Ownership changed. Select a Soul held by this wallet.')
  return {world,soul}
}
export function enterWorld(state,selection){
  const {world,soul}=context(state,selection)
  if (activeEntry(world,soul)) return selectSpeaker(state,selection.actor,soul.id,soul.epoch)
  if (world.revision!==selection.revision) throw Error('Admission rules changed. Review the current conditions.')
  if (!evaluate(state,world,soul).eligible) throw Error('This Soul does not meet the entry conditions.')
  selectSpeaker(state,selection.actor,soul.id,soul.epoch)
  writable(state).find(w=>w.id===world.id).entries.push({id:idFor(state,'visit'),soulId:soul.id,owner:soul.owner,epoch:soul.epoch,revision:world.revision,at:new Date().toISOString()})
}
export function addNote(state,selection,body){
  const {world,soul}=context(state,selection)
  const text=body.trim()
  const entry=activeEntry(world,soul)
  if (!entry || (selection.entryId && selection.entryId!==entryKey(entry)) || !text || text.length>500) throw Error('Enter with your Soul and write a note of up to 500 characters.')
  if(speaker(state)?.id!==soul.id) throw Error('Choose this Soul as your current identity before posting.')
  const current=worldContent(world)
  if (selection.topicId && current.topicId!==selection.topicId) throw Error('The pinned topic changed. Review it before replying.')
  const topic=selection.topicId?{topicId:current.topicId,topicText:current.prompt,topicVisibility:current.topicVisibility||'public'}:{}
  writable(state).find(w=>w.id===world.id).notes.unshift({...topic,id:idFor(state,'note'),text,soulId:soul.id,name:soul.name,owner:soul.owner,ownerName:person(state,soul.owner).name})
}
