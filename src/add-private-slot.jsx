import React,{useState} from 'react'
import { Art, Button, Field, FileField, FormActions, Modal, Notice, useApp } from './ui'
import { readLayer } from './files'
import { addPrivateSlot } from './slot-spec'

export function AddPrivateSlot({soul}) {
  const app=useApp()
  const [draft,setDraft]=useState(null)
  const canvas=soul.wardrobeDefinition
  const source=app.state.makers.find(m=>m.id===soul.makerId)
  if(soul.wardrobeSource!=='Uploaded layers' || source?.status!=='Private source' || soul.price!=null || soul.owner!==app.state.role) return null
  function save() {
    const key=app.act(s=>addPrivateSlot(s,soul.id,app.state.role,draft.name,
      {id:'default',name:'Default',asset:draft.file.asset,visible:true},draft.file,draft.revision))
    if(key){setDraft(null);app.nav('/so/wardrobe/'+soul.id+'/slot-'+key)}
  }
  return <><Button variant="outline" onClick={()=>setDraft({name:'',revision:soul.revision})}>Add equipment slot</Button>
    {draft&&<Modal title="Add equipment slot" onClose={()=>setDraft(null)}>
      <Notice>The slot will be added to this Soul’s private wardrobe source. Its current outfit stays in place.</Notice>
      <Field label="Slot name" value={draft.name} onChange={name=>setDraft(d=>({...d,name}))} maxLength={60}/>
      <FileField label="Slot reference PNG" accept="image/png" hint={canvas.width+' × '+canvas.height+' px'} onFile={async f=>{
        const file=await readLayer(f,canvas);setDraft(d=>d&&({...d,file}))
      }}/>
      {draft.file&&<Art src={draft.file.asset} alt="Slot reference" className="slot-art"/>}
      <FormActions onBack={()=>setDraft(null)}><Button disabled={!draft.name.trim()||!draft.file} onClick={save}>Save equipment slot</Button></FormActions>
    </Modal>}</>
}
