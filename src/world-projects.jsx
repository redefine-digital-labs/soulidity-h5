import {selectSpeaker,speaker} from './account.js'
import {WorldForumLinks} from './community'
import {ContentFields,Residents,Topic,WorldImage} from './world-community'
import { RegistryTags, WorldRecords } from './world-records'
import React,{useState} from 'react'
import {Compass, Globe2, Plus} from 'lucide-react'
import {roles} from './model'
import {Back,Badge,Button,Field,Link,Modal,Notice,PageTitle,Row,SoulPortrait,Tile,useApp} from './ui'
import {activeEntry,addNote,catalog,enterWorld,entryKey,entryState,leaveWorld,evaluate,modes,ruleLabel,saveWorld,types,worldById,worldContent,worldsOf} from './worlds'

const base='/so/community/worlds'
const path=id=>base+'/'+id
export function WorldProjects({worldId,action}){
  const app=useApp(), state=app.state
  if (!worldId) return <main className="wrap world-page"><Back to="/so/community">Community</Back>
    <PageTitle label="COMMUNITY" title="World projects" subtitle="Discover a setting to explore with your Soul." action={<Button to={path('new')}><Plus size={16}/>Create world</Button>}/>
    <div className="home-paths">{worldsOf(state).map(w=><Tile key={w.id} src={worldContent(w).image} icon={worldContent(w).image?undefined:w.mode==='open'?Globe2:Compass} badge={modes[w.mode]} title={w.name} subtitle={w.story} to={path(w.id)}/>)}</div></main>
  const w=worldById(state,worldId)
  if(worldId==='new' || (w && action==='edit')) return <Editor world={w}/>
  if(!w) return <main className="wrap"><Back to={base}>World projects</Back><PageTitle title="World unavailable" subtitle="Choose a world from the directory in this browser."/></main>
  return <Detail world={w}/>
}
function Editor({world}){
  const app=useApp(), state=app.state, options=catalog(state)
  const [form,setForm]=useState(()=>world?{...world,conditions:[...world.conditions]}:{name:'',story:'',mode:'open',conditions:[]})
  const [content,setContent]=useState(()=>worldContent(world)), [busy,setBusy]=useState(false)
  const [editRevision]=useState(world?.editRevision||0)
  const [error,setError]=useState('')
  const [revision]=useState(world?.revision)
  const change=fields=>{setForm({...form,...fields});setError('')}
  const first=type=>({type,target:options[type]?.[0]?.id || ''})
  const changeRule=(i,rule)=>change({conditions:form.conditions.map((r,n)=>n===i?rule:r)})
  const add=()=>{const type=Object.keys(types).find(t=>options[t].length && !form.conditions.some(c=>c.type===t)) || 'maker';change({conditions:[...form.conditions,first(type)]})}
  function publish(){
    try{const id=app.update(s=>saveWorld(s,state.role,{...form,content},world?.id,revision,editRevision));app.nav(path(id));app.flash(world?'World updated':'World published')}
    catch(e){setError(e.message)}
  }
  return <main className="wrap world-page world-editor"><Back to={world?path(world.id):base}>{world?world.name:'World projects'}</Back>
    <PageTitle label="COMMUNITY" title={world?'Edit world':'Create world'}/>
    {!state.connected?<section className="panel stack"><p>Connect your wallet to publish a world.</p><Button onClick={app.wallet}>Connect wallet</Button></section>
    :world && world.planner!==state.role?<Notice>Only the world planner can edit this project.</Notice>
    :<section className="panel stack world-form"><Field label="World name" value={form.name} maxLength={80} onChange={name=>change({name})}/>
      <Field label="World introduction" area rows={3} maxLength={2000} value={form.story} onChange={story=>change({story})}/>
      <ContentFields content={content} onChange={patch=>setContent(c=>({...c,...patch}))} busy={busy} setBusy={setBusy}/>
      <div className="world-section"><h2>Entry rules</h2><p>Publish a versioned rule to the simulated chain. Each condition is verified against the selected Soul.</p></div>
      <Field label="Admission policy" options={Object.entries(modes)} value={form.mode} onChange={mode=>change({mode})}/>
      {form.mode!=='open' && <>{form.conditions.map((c,i)=><div className="world-condition" key={i}>
        <Field label={'Condition '+(i+1)} options={Object.entries(types)} value={c.type} onChange={type=>changeRule(i,first(type))}/>
        <Field label={'Target '+(i+1)} options={options[c.type].map(v=>[v.id,v.name])} value={c.target} onChange={target=>changeRule(i,{...c,target})}/>
        <Button variant="outline" onClick={()=>change({conditions:form.conditions.filter((_,n)=>i!==n)})}>Remove</Button></div>)}
        <RegistryTags options={options} conditions={form.conditions} onSelect={rule=>change({conditions:[...form.conditions,rule]})}/>
        <Row><Button variant="outline" onClick={add}><Plus size={14}/>Add condition</Button></Row></>}
      {world && <p className="muted">Updated rules apply to future entries. Souls already admitted under this holder keep their entry.</p>}
      {error && <Notice variant="warning">{error}</Notice>}
      <Row><Button disabled={busy} onClick={publish}>{world?'Publish changes':'Publish world'}</Button></Row>
    </section>}</main>
}
function Detail({world:w}){
  const app=useApp(), s=app.state, options=catalog(s)
  const owned=s.connected?s.souls.filter(v=>v.owner===s.role):[]
  const [note,setNote]=useState('')
  const [leaving,setLeaving]=useState(null)
  const currentSpeaker=speaker(s), soul=currentSpeaker || owned[0]
  const choose=id=>{const target=owned.find(v=>v.id===id);if(target)app.act(st=>selectSpeaker(st,s.role,id,target.epoch));setNote('')}
  const entry=activeEntry(w,soul), result=evaluate(s,w,soul)
  const selection={id:w.id,actor:s.role,soulId:soul?.id,epoch:soul?.epoch,revision:w.revision}
  const content=worldContent(w), notes=w.notes.filter(n=>!n.topicId)
  const latest=soul && [...w.entries].reverse().find(e=>e.soulId===soul.id)
  const lastState=latest && entryState(w,latest,soul)
  return <main className="wrap world-page"><Back to={base}>World projects</Back>
    <PageTitle label={<span className="community-kind"><Globe2 size={14}/> World project</span>} title={w.name} action={s.connected && w.planner===s.role?<Button variant="outline" to={path(w.id)+'/edit'}>Edit world</Button>:undefined}/>
    <WorldImage src={content.image} label={content.caption||w.name} caption={content.caption}/>
    <div className="world-layout"><div className="world-column"><section className="panel stack world-lore">{!content.image && <div className="world-emblem"><Globe2 size={32}/></div>}
      <h2>World introduction</h2><p>{w.story}</p><span className="muted">Planner · {roles[w.planner]?.name}</span>
      <div className="world-section"><h3>Entry rules</h3><Badge color="teal">{modes[w.mode]}</Badge></div>
      {w.mode==='open'?<p>Any Soul held by the entering wallet can join.</p>:<ul>{w.conditions.map(c=><li key={c.type+c.target}>{types[c.type]} · {ruleLabel(options,c)}</li>)}</ul>}
      <small className="muted">Rules v{w.revision} · Simulated chain · Checked on entry</small><WorldForumLinks world={w} forumUrl={content.forumUrl}/></section><Residents world={w}/></div><div className="world-column">
    <section className="panel stack world-entry"><h2>{entry?'Inside the world':'Enter with a Soul'}</h2>
      {!s.connected?<><p>Connect a wallet to see which of your Souls can enter.</p><Row><Button onClick={app.wallet}>Connect wallet</Button></Row></>
      :!soul?<><p>This wallet has no Souls. Choose a wallet with a Soul or explore the market.</p><Row><Button onClick={app.wallet}>Switch wallet</Button><Button variant="outline" to="/so/market">Market</Button></Row></>
      :<><div className="world-identity"><div className="world-portrait"><SoulPortrait soul={soul}/></div><div><Field label="Your Soul" value={soul.id} options={owned.map(v=>[v.id,v.name])} onChange={choose}/><small>{roles[s.role].name} · {soul.id}</small></div></div>
        {entry?<><Notice variant="success">{soul.name} has entered · Rules v{entry.revision}</Notice><Row>{!currentSpeaker && <Button onClick={()=>choose(soul.id)}>Use {soul.name} to reply</Button>}<Button variant="outline" onClick={()=>setLeaving({...selection,entryId:entryKey(entry)})}>Leave world</Button></Row><details className="world-notebook" open={!content.prompt}><summary>Field notes · Residents only</summary>
          <Field disabled={!currentSpeaker} label="Write as your Soul" area rows={2} maxLength={500} value={note} onChange={setNote}/>
          <Row><Button disabled={!currentSpeaker || !note.trim()} onClick={()=>{if(app.act(st=>{addNote(st,selection,note);return true},'Field note posted'))setNote('')}}>Post field note</Button></Row>
          {notes.length?notes.map(n=><blockquote key={n.id}><Link to={'/so/soul/'+n.soulId}>{n.name}</Link> <small><Link to={'/so/person/'+n.owner}>{n.ownerName || roles[n.owner]?.name}</Link></small><p>{n.text}</p></blockquote>):<p className="muted">No field notes yet.</p>}</details></>
        :<>{lastState==='Left' && <Notice>You left this world. Re-entry uses the current rules.</Notice>}{lastState==='Ownership changed' && <Notice>This Soul changed holders. Enter under your own wallet.</Notice>}<div className="world-checks">{result.rows.map(c=><div key={c.type+c.target}><div><small>{types[c.type]}</small><strong>{c.label}</strong><span>{c.actual}</span></div>
          <Badge color={c.match?'success':'gold'}>{c.match?'Meets':'Missing'}</Badge></div>)}</div>
          <strong className="world-verdict" role="status">{result.eligible?'Ready to enter':'Entry unavailable'}</strong>
          <Row><Button disabled={!result.eligible} onClick={()=>app.act(st=>enterWorld(st,selection),'Entered world')}>Enter world</Button></Row></>}
      </>}</section><Topic key={[content.topicId,soul?.id,entry && entryKey(entry)].join('/')} world={w} selection={selection} soul={soul} entry={currentSpeaker && entry}/></div></div><WorldRecords world={w} state={s} options={options}/>
    {leaving && <Modal title="Leave this world?" onClose={()=>setLeaving(null)}><div className="stack"><p>Leave {w.name} with {soul?.name}. Your wallet keeps the Soul, its wardrobe and its Packs. Your field notes and visit record stay here.</p><p>To enter again, your Soul must meet the latest published rules.</p><Row>{!currentSpeaker && <Button onClick={()=>choose(soul.id)}>Use {soul.name} to reply</Button>}<Button variant="outline" onClick={()=>setLeaving(null)}>Stay here</Button><Button onClick={()=>{app.act(st=>leaveWorld(st,leaving),'Left world');setLeaving(null)}}>Confirm exit</Button></Row></div></Modal>}
    </main>
}
