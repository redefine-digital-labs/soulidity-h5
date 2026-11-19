export function releaseStatus(maker,version) {
  const release=maker?.versions.find(v=>v.number===version)
  if(!release)return null
  if(release.lifecycle)return release.lifecycle
  if(maker.status==='Private source')return 'Private source'
  return maker.versions.at(-1)===release && ['Unlisted','Paused','Archived'].includes(maker.status)
    ? (maker.status==='Unlisted'?'Paused':maker.status) : 'Active'
}
export const nextLifecycle={Active:['Paused','Archived'],Paused:['Active','Archived'],Archived:[]}
export function transitionMaker(state,p,actor) {
  const maker=state.makers.find(m=>m.id===p.makerId)
  const release=maker?.versions.find(v=>v.number===p.version)
  if(!release || maker.owner!==actor || releaseStatus(maker,p.version)!==p.from ||
    (release.lifecycleRevision||0)!==p.revision || !nextLifecycle[p.from]?.includes(p.to))
    throw Error('Maker ownership or release status changed. Review the current version.')
  release.lifecycle=p.to
  release.lifecycleRevision=p.revision+1
  if(release===maker.versions.at(-1))maker.status=p.to==='Active'?'Published':p.to
}
export function hasLocalChanges(maker) {
  const last=maker.versions.at(-1)
  return !!last && !!(maker.successorOf || maker.history.length || JSON.stringify(maker.draft)!==JSON.stringify(last.data))
}
export function draftSnapshot(maker) {
  return JSON.stringify([maker.draft,maker.history,maker.versions.at(-1)?.number,maker.successorOf])
}
export function deleteLocalMaker(state,id,actor,reviewed) {
  const m=state.makers.find(m=>m.id===id)
  if(!state.connected || state.role!==actor || m?.owner!==actor || (m.status!=='Draft' && !hasLocalChanges(m)) || m.status==='Private source' ||
    draftSnapshot(m)!==reviewed || state.requests.some(r=>r.payload?.makerId===id && !['complete','archived'].includes(r.status)))
    throw Error('The draft changed or has a pending request. Reopen Manage to review it.')
  if (!m.versions.length) {
    state.makers=state.makers.filter(row=>row!==m)
    return
  }
  m.draft=structuredClone(m.versions.at(-1).data)
  m.history=[]
  delete m.successorOf
}
