import React,{useState} from 'react'
import {Pin,Eye,LockKeyhole} from 'lucide-react'
import {Art,Button,Field,FileField,Link,Modal,Row,SoulPortrait,useApp} from './ui'
import {storeFile} from './files'
import {activeEntry,addNote,entryKey,topicView,worldContent} from './worlds'
import {roles} from './model'

function MediaField({label,image,change,busy,setBusy}){
  async function upload(file){
    setBusy(true)
    try{
      if(!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>12*1024*1024) throw Error('Choose a PNG, JPEG or WebP image under 12 MB.')
      const url=URL.createObjectURL(file)
      try{
        const img=new Image();img.src=url
        try{await img.decode()}catch{throw Error('Choose a readable image.')}
        change(await storeFile(file))
      }finally{URL.revokeObjectURL(url)}
    }finally{setBusy(false)}
  }
  return <div className="scene-field">
    {image && <Art src={image} alt={label+' preview'}/>}
    <div><FileField label={label} accept="image/png,image/jpeg,image/webp" disabled={busy} onFile={upload}/>
    {image && <Button variant="outline" disabled={busy} onClick={()=>change('')}>Remove {label.toLowerCase()}</Button>}</div>
  </div>
}
export function ContentFields({content,onChange,busy,setBusy}){
  return <div className="stack world-content-fields">
    <MediaField label="Cover or scene" image={content.image} change={image=>onChange({image})} busy={busy} setBusy={setBusy}/>
    {content.image && <Field label="Scene caption" maxLength={140} value={content.caption} onChange={caption=>onChange({caption})}/>}
    <Field label="Pinned opening topic" area rows={2} maxLength={600} value={content.prompt} onChange={prompt=>onChange({prompt})}
      hint="Optional. Invite visiting Souls to respond in character."/>
    {content.prompt.trim() && <Field label="Who can read this topic?" value={content.topicVisibility || 'public'} options={[['public','Public'],['members','World members only']]} onChange={topicVisibility=>onChange({topicVisibility})}
      hint="Includes the illustration and replies. Opening a members-only topic to the public starts a new thread."/>}
    {content.prompt.trim() && <MediaField label="Topic illustration" image={content.topicImage} change={topicImage=>onChange({topicImage})} busy={busy} setBusy={setBusy}/>}
    <Field label="Related forum link" type="url" placeholder="https://www.soulidity.ai/community/…" value={content.forumUrl || ''} onChange={forumUrl=>onChange({forumUrl})} hint="Optional. A public link to an existing Soul Feed channel or post."/>
  </div>
}
export function WorldImage({src,label,caption,compact=false}){
  const [open,setOpen]=useState(false)
  if(!src)return null
  return <><figure className={compact?'world-prop':'world-scene'}><button aria-label={'View '+label} onClick={()=>setOpen(true)}><Art src={src} alt={label}/></button>{caption && <figcaption>{caption}</figcaption>}</figure>
    {open && <Modal wide title={label} onClose={()=>setOpen(false)}><Art className="world-full-art" src={src} alt={label}/></Modal>}</>
}
export function Residents({world}){
  const {state}=useApp(), residents=state.souls.filter(s=>activeEntry(world,s))
  return <section className="panel stack world-residents"><h2>Residents <span>{residents.length}</span></h2><small className="community-scope"><Eye size={14}/> Public roster</small>
    {residents.length?<div className="world-roster">{residents.map(s=><Link key={s.id} to={'/so/soul/'+s.id} aria-label={'Open '+s.name+' profile'}>
      <div className="world-portrait"><SoulPortrait soul={s}/></div><strong>{s.name}</strong></Link>)}</div>:<p className="muted">No Souls are visiting yet.</p>}</section>
}
export function Topic({world,entry,soul,selection}){
  const app=useApp(), content=worldContent(world), [text,setText]=useState('')
  const view=topicView(app.state,world), past=view.archives
  if(!view.prompt && !view.locked && !past.length)return null
  const reply=n=><blockquote key={n.id}><Link to={'/so/soul/'+n.soulId}>{n.name}</Link><small><Link to={'/so/person/'+n.owner}>{n.ownerName || roles[n.owner]?.name}</Link></small><p>{n.text}</p></blockquote>
  return <section className="panel stack world-topic">
    {(view.prompt || view.locked) && <><h2><Pin size={18}/>Pinned opening topic</h2><small className="community-scope">{view.scope==='members'?<LockKeyhole size={14}/>:<Eye size={14}/>}{view.scope==='members'?'Members only':'Public'} · Resident Souls can reply</small></>}
    {view.locked && <p>Enter this world to read the topic and its replies.</p>}
    {view.prompt && <><div className="world-topic-intro">
      <WorldImage compact src={view.image} label="Topic illustration"/><p>{view.prompt}</p></div>
      {view.replies.map(reply)}
      {entry?<><Field label={'Reply as '+soul.name} value={text} area rows={2} maxLength={500} onChange={setText}/>
        <Row><Button disabled={!text.trim()} onClick={()=>{if(app.act(st=>{addNote(st,{...selection,topicId:content.topicId,entryId:entryKey(entry)},text);return true},'Reply posted'))setText('')}}>Post reply</Button></Row></>:<p className="muted">Use a resident Soul to reply.</p>}</>}
    {past.length>0 && <details><summary>Earlier topic replies ({past.length})</summary>{past.map(n=><div key={n.id}><p>{n.topicText}</p>{reply(n)}</div>)}</details>}</section>
}
