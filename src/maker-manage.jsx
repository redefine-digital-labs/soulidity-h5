import React,{useState} from 'react'
import { releaseStatus,nextLifecycle,deleteLocalMaker,draftSnapshot,hasLocalChanges } from './maker-lifecycle'
import { activeRequest,phase } from './model'
import { Badge,Button,Field,FormActions,Meta,Modal,Notice,Row,useApp } from './ui'

const actions={Active:'Resume',Paused:'Pause',Archived:'Archive'}
export function MakerManage({maker,onClose}) {
  const app=useApp(), last=maker.versions.at(-1)
  const [version,setVersion]=useState(last?.number)
  const [review,setReview]=useState(null)
  const own=app.state.connected && maker.owner===app.state.role
  const current=maker.versions.find(v=>v.number===version)
  const status=releaseStatus(maker,version)
  const local=!last && maker.status==='Draft'
  const key='maker-lifecycle/'+maker.id+'/'+version
  const pending=activeRequest(app.state,key)
  const discard=()=>setReview({type:'delete',snapshot:draftSnapshot(maker)})
  function remove() {
    const ok=app.act(state=>{deleteLocalMaker(state,maker.id,app.state.role,review.snapshot);return true},'Local draft deleted')
    if(ok)app.nav('/ac/studio')
  }
  return <Modal title={review ? review.type==='delete'?(local?'Delete local draft?':'Delete local working copy?'):actions[review.to]+' Maker V'+version+'?' : 'Manage Maker'} onClose={onClose}>
    <Row><h3>{maker.draft.name}</h3><Badge>{local?'Local draft':'V'+version+' · '+status}</Badge></Row>
    {review ? <>
      <Notice variant="warning">{review.type==='delete'?(local?'The draft and its local checkpoints will be permanently removed from this workspace.':'Remove unpublished edits and checkpoints. The workspace will show the latest published version, and all released assets stay with their owners.'):
        review.to==='Archived'?'Archiving permanently stops new authorizations and minting for this version. Existing Souls, assets and saved work are retained.':
        review.to==='Paused'?'Pause new authorizations and minting for this version. You can resume it later.':'Reopen this version for authorizations and minting.'}</Notice>
      <FormActions onBack={()=>setReview(null)} back="Cancel"><Button variant={review.to==='Active'?'primary':'danger'} onClick={review.type==='delete'?remove:()=>app.request({
        key,kind:'makerLifecycle',title:actions[review.to]+' Maker',payload:{makerId:maker.id,version,name:maker.draft.name,...review},phases:[phase('Confirm '+actions[review.to],.02,'makerLifecycle')]
      })}>{review.type==='delete'?'Permanently delete':'Continue to wallet review'}</Button></FormActions>
    </> : local ? <>
      <p>This Maker is saved in this wallet’s local workspace. It has no published version.</p>
      <Row><Button onClick={onClose}>Continue editing</Button>{own && <Button variant="danger" onClick={discard}>Delete local draft</Button>}</Row>
    </> : <>
      <Field label="Published version" value={version} options={maker.versions.map(v=>[v.number,'V'+v.number+' · '+releaseStatus(maker,v.number)])} onChange={v=>setVersion(+v)}/>
      <Meta rows={[['Maker ID',maker.id],['Release status',status],['Working copy',maker.draft.draftAt?'Saved locally':'Current draft']]}/>
      {pending ? <Button to={'/request/'+pending.id}>Resume lifecycle request</Button> : own && <Row>{(nextLifecycle[status]||[]).map(to=><Button key={to} variant={to==='Archived'?'danger':'outline'} onClick={()=>setReview({from:status,to,revision:current.lifecycleRevision||0})}>{actions[to]} Maker</Button>)}</Row>}
      {own && status==='Archived' && current===last && <Button onClick={()=>{
        const ok=app.act(s=>{const m=s.makers.find(m=>m.id===maker.id);if(!s.connected || m.owner!==s.role || m.versions.at(-1).number!==version || releaseStatus(m,version)!=='Archived')throw Error('Review the latest archived release.')
          m.successorOf=version;return true},'Next version draft ready');if(ok)onClose()
      }}>{maker.successorOf===version?'Continue next version draft':'Create next version draft'}</Button>}
      {own && status!=='Private source' && hasLocalChanges(maker) && <Button variant="outline" onClick={discard}>Delete local working copy</Button>}
      {status==='Private source' && <Notice>Manage publication from the Soul that owns this wardrobe source.</Notice>}
    </>}
  </Modal>
}
