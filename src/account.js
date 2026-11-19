import {roles} from './model.js'

export function person(state,role){
  if(!Object.hasOwn(roles,role)) return null
  return {name:roles[role].name,bio:'',revision:0,...state.people?.[role]}
}
export function speaker(state){
  const choice=state.connected && state.speakers?.[state.role]
  return choice && state.souls.find(s=>s.id===choice.id && s.owner===state.role && s.epoch===choice.epoch) || null
}
export function selectSpeaker(state,actor,id,epoch){
  if(!state.connected || state.role!==actor) throw Error('Reconnect the current wallet before choosing an identity.')
  const soul=id && state.souls.find(s=>s.id===id && s.owner===actor && s.epoch===epoch)
  if(id && !soul) throw Error('This wallet no longer holds that Soul.')
  state.speakers??={}
  if(soul) state.speakers[actor]={id:soul.id,epoch:soul.epoch}
  else delete state.speakers[actor]
}
export function savePerson(state,actor,revision,name,bio){
  if(!state.connected || state.role!==actor || person(state,actor).revision!==revision) throw Error('The profile changed. Reopen settings.')
  if(!name.trim() || name.trim().length>40 || bio.trim().length>280) throw Error('Enter a display name up to 40 characters and a bio up to 280.')
  state.people??={}
  state.people[actor]={name:name.trim(),bio:bio.trim(),revision:revision+1}
}
