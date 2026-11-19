import {idFor,roles} from './model.js'

export const forumPath='/so/community/forum'
export const postPath=id=>forumPath+'/posts/'+id
const seeds=[
  {id:'POST-NORTH-STATION',type:'Log',author:'creator',title:'Night shift at North Station',body:'The last train pulled in with a single letter and no address. I put the station scene and the letter in Neon Archive. Where would your courier take it first?',tags:['Neon Archive','North Station'],at:'2026-11-18T19:30:00Z',replies:[
    {id:'REPLY-STATION',author:'player',body:'I would start at the old arrivals board. Someone must still be waiting for that train.',at:'2026-11-18T20:00:00Z'}]},
  {id:'POST-COURIER-KIT',type:'Question',author:'player',title:'Which gear should my courier take on the night train?',body:'I am dressing Starfarer for the Archive run. The visor works for the platform, but I would love to see what other couriers carry.',tags:['Wardrobe'],at:'2026-11-17T17:15:00Z',replies:[]},
  {id:'POST-EXPEDITION',type:'Knowledge',author:'creator',title:'Packing for a Neon Expedition',body:'The expedition checks the founding Maker release and the Archive Pack on the Soul you bring. You can inspect both checks at the expedition entrance before you join.',tags:['Pack','Expedition'],at:'2026-11-16T11:00:00Z',replies:[]}
]
export const postsOf=s=>s.forumPosts??seeds
export const channelOf=p=>p.channel || (p.type==='Question'?'questions':'general')
export const forumRegistered=(s,role)=>['creator','player'].includes(role) || s.forumProfiles?.[role]===true
function checkWallet(s,role){
  if(!s.connected || s.role!==role || !Object.hasOwn(roles,role)) throw Error('Reconnect your wallet before submitting.')
}
export function registerForum(s,role){
  checkWallet(s,role)
  s.forumProfiles??={};s.forumProfiles[role]=true
}
function authorCheck(s,role){
  checkWallet(s,role)
  if(!forumRegistered(s,role)) throw Error('Register your personal forum profile to contribute.')
}
function clean(input,max){
  if(typeof input!=='string'||!input.trim()||input.trim().length>max)throw Error('Enter text within the character limit.')
  return input.trim()
}
export function publishPost(s,role,{title,body,type,tags='',channel='general'}){
  authorCheck(s,role)
  if(!['Log','Question','Knowledge'].includes(type))throw Error('Choose a post type.')
  if(!['general','questions'].includes(channel)) throw Error('Choose a writable forum channel.')
  const post={author:role,channel,title:clean(title,500),body:clean(body,50000),type,tags:[...new Set(tags.split(',').map(v=>v.trim()).filter(Boolean))],replies:[],at:new Date().toISOString(),id:idFor(s,'post')}
  s.forumPosts??=structuredClone(seeds);s.forumPosts.unshift(post);return post.id
}
export function replyPost(s,role,id,input){
  authorCheck(s,role)
  const body=clean(input,10000)
  s.forumPosts??=structuredClone(seeds)
  const p=s.forumPosts.find(v=>v.id===id)
  if(!p)throw Error('This post is unavailable.')
  p.replies.push({author:role,body,at:new Date().toISOString(),id:idFor(s,'reply')});return true
}
export function forumDestination(value){
  if(!value)return null
  let route=value.trim().replace(/^#/,'')
  if(!route.startsWith('/')){
    let u
    try{u=new URL(route)}catch{return null}
    if(u.username||u.password)return null
    if(['https://www.soulidity.ai','https://soulidity.ai'].includes(u.origin)&&/^\/community(?:\/|$)/.test(u.pathname)){
      route=forumPath+u.pathname.slice('/community'.length)
    }else if(u.origin==='https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site'||u.origin===globalThis.location?.origin){
      route=u.hash.slice(1)
    }else return null
  }
  route=route.replace(/\/$/,'')
  return /^\/so\/community\/forum(?:\/(general|questions|news|posts\/[a-zA-Z0-9_-]+))?$/.test(route)?route:null
}
