import { releaseStatus } from './maker-lifecycle.js'
import { capacityOf, isSlot, makerRelease, partOf, publicStyle } from './equipment.js'

export function slotPath(makerId, version, partKey) {
  if (!makerId || !version) return '/ac/slots'
  return '/ac/slots/' + makerId + '/v' + version + (partKey ? '/' + partKey : '')
}
export function slotCatalogData(state,maker,version) {
  const data=maker?.versions.find(v=>v.number===version)?.data
  if (!data) return null
  const reservations=(data.packSlotReservations || []).map(part => ({extensionPart:{...part,packId:part.packId || 'Reserved Pack slot'}}))
  const extensions=reservations.concat(state.packs.filter(p=>p.makerId===maker.id && p.makerVersion===version && p.status==='Published' && p.extensionPart))
  if (!extensions.length) return data
  const parts=[...data.parts]
  for (const pack of extensions) {
    if (!parts.some(p=>p.key===pack.extensionPart.key)) parts.splice(1,0,pack.extensionPart)
  }
  return {...data,parts}
}
export function canAuthorSlot(state, maker, version, partKey) {
  const data = slotCatalogData(state,maker,version)
  const part = data && partOf(data, partKey)
  if (!data?.composable || !part || !isSlot(part,data)) return false
  if (releaseStatus(maker,version) === 'Active') return true
  if (maker.status !== 'Private source') return false
  return maker.sharedSlots?.[version]?.includes(partKey) || state.connected && state.souls.some(s =>
    s.owner === state.role && s.makerId === maker.id && s.makerVersion === version)
}
export function slotSpecs(state, includePrivate = false) {
  return state.makers.flatMap(m => m.versions.flatMap(({number:version}) => {
    const data=slotCatalogData(state,m,version)
    return data.parts.filter(part =>
    canAuthorSlot(state,m,version,part.key) && (includePrivate || m.status === 'Published' || m.sharedSlots?.[version]?.includes(part.key)))
    .map(part => ({makerId:m.id, version, part, data}))}))
}
export const publicSlotSpecs = state => slotSpecs(state)
function editableSlot(state,soulId,partKey,actor) {
  const soul = state.souls.find(s => s.id === soulId)
  const target = soul && makerRelease(state,soul.makerId,soul.makerVersion)
  if (!state.connected || state.role !== actor || soul?.owner !== actor || soul.price != null || soul.wardrobeSource !== 'Uploaded layers' || !target)
    throw Error('Open your own unlisted uploaded Soul to configure its slot.')
  const part = partOf(soul.wardrobeDefinition,partKey)
  if (!part || !isSlot(part,soul.wardrobeDefinition)) throw Error('Choose an equipment slot.')
  return {soul,target,part}
}
export function shareSlot(state,soulId,partKey,actor) {
  const {target, soul} = editableSlot(state,soulId,partKey,actor)
  const maker = target.maker
  if (maker.status !== 'Private source') throw Error('This release already has a public source.')
  maker.sharedSlots ||= {}
  const keys = maker.sharedSlots[target.release.number] ||= []
  if (!keys.includes(partKey)) keys.push(partKey)
  soul.revision++
}
export function adoptSlot(state,soulId,localKey,makerId,version,remoteKey,actor) {
  const {soul,target,part} = editableSlot(state,soulId,localKey,actor)
  if (target.maker.status !== 'Private source') throw Error('Published releases keep their original specifications.')
  const remote = publicSlotSpecs(state).find(r=>r.makerId===makerId && r.version===version && r.part.key===remoteKey)
  if (!remote || remote.part.packId || (target.maker.id===makerId && target.release.number===version)) throw Error('Choose another public slot specification.')
  if (remote.data.width!==target.data.width || remote.data.height!==target.data.height) throw Error('The two slot canvases must have matching dimensions.')
  if (capacityOf(part)!==capacityOf(remote.part)) throw Error('The two slots must have matching capacity.')
  const prev=soul.adoptedSlots?.[localKey]
  if (prev && (prev.makerId!==makerId || prev.version!==version || prev.partKey!==remoteKey)) throw Error('This slot already uses another published specification.')
  soul.adoptedSlots ||= {}
  soul.adoptedSlots[localKey]={makerId,version,partKey:remoteKey}
  // Future Souls minted from this exact source inherit the adopted reference.
  for (const data of [target.data,target.maker.draft,soul.wardrobeDefinition]) {
    const slot=partOf(data,localKey)
    if (slot) slot.adoptedSpec={makerId,version,partKey:remoteKey}
  }
  soul.revision++
}
export function referenceStyle(part) {
  const options = part?.items || []
  const item = options.find(i => i.id === part.defaultItem && i.styles.some(publicStyle)) || options.find(i=>i.styles.some(publicStyle))
  return item?.styles.find(publicStyle)
}

export function addPrivateSlot(state,soulId,actor,name,style,canvas,revision) {
  const soul=state.souls.find(row=>row.id===soulId)
  const target=soul && makerRelease(state,soul.makerId,soul.makerVersion)
  if (!state.connected || state.role!==actor || soul?.owner!==actor || soul.price!=null ||
      soul.wardrobeSource!=='Uploaded layers' || target?.maker.status!=='Private source' || soul.revision!==revision)
    throw Error('This wardrobe changed. Reopen the slot editor.')
  if (!name?.trim() || !style?.asset || canvas.width!==target.data.width || canvas.height!==target.data.height)
    throw Error('Choose a name and a reference PNG aligned with this wardrobe.')
  const key='part-'+crypto.randomUUID().slice(0,8)
  const part={key,name:name.trim(),visible:true,wardrobeMode:'SLOT',capacity:1,required:false,
    items:[{id:'reference',name:'Reference style',styles:[style]}]}
  for (const data of [target.data,target.maker.draft]) data.parts=[...data.parts,structuredClone(part)]
  soul.tracks=[...soul.tracks,structuredClone(part)]
  soul.wardrobeDefinition={...soul.wardrobeDefinition,parts:structuredClone(soul.tracks)}
  soul.equipment[key]='none'
  soul.original[key]='none'
  soul.revision++
  return key
}
