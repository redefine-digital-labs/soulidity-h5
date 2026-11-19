import React,{useState} from 'react'
import {Globe2,MessageCircle,MessagesSquare,Plus,UserRound} from 'lucide-react'
import {Art,Back,Button,Field,Link,Modal,PageTitle,Row,useApp} from './ui'
import {person,speaker} from './account.js'
import {channelOf,forumPath,forumRegistered,postPath,postsOf,publishPost,registerForum,replyPost} from './forum.js'
import {topicView,worldContent,worldsOf} from './worlds'

const hub='/so/community',worldPath=hub+'/worlds'
const channels=[['','All posts'],['general','General'],['questions','Questions'],['news','News']]
const date=at=>new Date(at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
function PersonLink({id}){
  const {state}=useApp()
  return <Link to={'/so/person/'+id}>{person(state,id)?.name}</Link>
}
function ForumIdentity(){
  const {state}=useApp(),oc=speaker(state)
  return <div className="feed-signature"><UserRound size={16}/><span>Forum author · <PersonLink id={state.role}/>{oc && <small>Selected OC · {oc.name}</small>}</span></div>
}
function ProfileGate(){
  const app=useApp(),s=app.state
  return s.connected?<div className="stack"><p>Register {person(s,s.role).name} as this wallet’s public forum profile to post and reply.</p><Row><Button onClick={()=>app.act(st=>registerForum(st,s.role),'Forum profile registered')}>Register forum profile</Button></Row></div>:<div className="stack"><p>Connect a wallet with a registered forum profile to post or reply.</p><Row><Button onClick={app.wallet}>Connect wallet</Button></Row></div>
}
function Compose({initialChannel,close}){
  const app=useApp(),s=app.state
  const [title,setTitle]=useState(''),[body,setBody]=useState(''),[tags,setTags]=useState(''),[type,setType]=useState(initialChannel==='questions'?'Question':'Log'),[channel,setChannel]=useState(initialChannel)
  function submit(e){e.preventDefault();const id=app.act(st=>publishPost(st,s.role,{title,body,tags,type,channel}),'Post published');if(id){close();app.nav(postPath(id))}}
  return <Modal title="New forum post" onClose={close}>{s.connected && forumRegistered(s,s.role)?<form className="stack" onSubmit={submit}>
    <ForumIdentity/><Field label="Channel" options={channels.slice(1,3)} value={channel} onChange={setChannel}/><Field label="Post type" value={type} options={['Log','Question','Knowledge']} onChange={setType}/>
    <Field label="Title" required maxLength={500} value={title} onChange={setTitle}/><Field label="Post" area required maxLength={50000} value={body} onChange={setBody}/>
    <Field label="Tags" placeholder="Separate with commas" maxLength={180} value={tags} onChange={setTags}/><Row><Button variant="outline" onClick={close}>Cancel</Button><Button type="submit" disabled={!title.trim()||!body.trim()}>Publish post</Button></Row></form>:<ProfileGate/>}</Modal>
}
export function ForumPost({id}){
  const app=useApp(),s=app.state,p=postsOf(s).find(v=>v.id===id),[text,setText]=useState('')
  if(!p)return <main className="wrap narrow"><Back to={forumPath}>Forum</Back><PageTitle title="Post unavailable" subtitle="This post is unavailable in this browser’s prototype feed."/></main>
  return <main className="wrap narrow feed-thread"><Back to={forumPath}>Forum</Back><article className="panel stack"><div className="feed-meta"><span className="feed-kind"><MessageCircle size={14}/> Forum</span><Link to={forumPath+'/'+channelOf(p)}>{channelOf(p)==='questions'?'Questions':'General'}</Link> · {p.type}</div>
    <h1>{p.title}</h1><div className="feed-by"><PersonLink id={p.author}/><time dateTime={p.at}>{date(p.at)}</time></div><p className="thread-text">{p.body}</p><Tags tags={p.tags}/></article>
    <section className="panel stack"><h2>Replies ({p.replies.length})</h2>{p.replies.map(r=><article className="thread-reply" key={r.id}><div className="feed-by"><PersonLink id={r.author}/><time dateTime={r.at}>{date(r.at)}</time></div><p className="thread-text">{r.body}</p></article>)}
      {s.connected && forumRegistered(s,s.role)?<form className="stack" onSubmit={e=>{e.preventDefault();if(app.act(st=>replyPost(st,s.role,id,text),'Reply posted'))setText('')}}><ForumIdentity/>
        <Field label="Your reply" area rows={3} maxLength={10000} value={text} onChange={setText}/><Row><Button type="submit" disabled={!text.trim()}>Post reply</Button></Row></form>:<ProfileGate/>}
    </section></main>
}
function Tags({tags}){
  return tags?.length>0 && <div className="feed-tags">{tags.map(t=><span key={t}>#{t}</span>)}</div>
}
function feedRows(s){
  const posts=postsOf(s).map(p=>({id:p.id,title:p.title,to:postPath(p.id),body:p.body,at:p.replies.at(-1)?.at||p.at,latest:p.replies.at(-1),author:p.author,replies:p.replies.length,type:p.type,channel:channelOf(p),tags:p.tags}))
  const worlds=worldsOf(s).map(w=>{
    const v=topicView(s,w),c=worldContent(w)
    return {id:w.id,title:w.name,to:worldPath+'/'+w.id,body:v.prompt || w.story,world:true,at:v.replies[0]?.at || w.updatedAt || (w.id==='NEON-ARCHIVE'?'2026-11-18T18:00:00Z':null),
      latest:v.replies[0],author:w.planner,image:c.image,replies:v.replies.length,type:v.prompt?(v.scope==='members'?'Members’ topic':'Opening topic'):'World introduction'}
  })
  return [...posts,...worlds]
}
function FeedCard({item}){
  return <article className={'panel feed-card'+(item.world?' feed-world':'')}><div className="feed-copy">
    <div className="feed-meta"><span className="feed-kind">{item.world?<Globe2 size={14}/>:<MessageCircle size={14}/>} {item.world?'World project':'Forum'}</span><span>{item.type}</span></div>
    <h2><Link to={item.to}>{item.title}</Link></h2><p>{item.body}</p><Tags tags={item.tags}/>{item.latest&&<div className="feed-latest"><MessagesSquare size={13}/><div>{item.world?<Link to={'/so/soul/'+item.latest.soulId}>{item.latest.name}</Link>:<PersonLink id={item.latest.author}/>} <span>{item.latest.text||item.latest.body}</span></div></div>}
    <div className="feed-by"><span>{item.world?'Planner · ':''}<PersonLink id={item.author}/></span>{item.at&&<time dateTime={item.at}>{date(item.at)}</time>}
    <Link to={item.to} aria-label={'Read '+item.title}><MessagesSquare size={14}/> {item.replies}</Link></div></div>
    {item.image && <Link to={item.to} className="feed-image" aria-label={'View '+item.title}><Art src={item.image} alt={item.title}/></Link>}</article>
}
export function CommunityFeed({section,resources}){
  const app=useApp(),s=app.state,inForum=section!==undefined
  const [filter,setFilter]=useState('all'),[sort,setSort]=useState('new'),[compose,setCompose]=useState(false)
  const all=feedRows(s),posts=all.filter(i=>!i.world),worlds=all.filter(i=>i.world)
  const rows=all.filter(i=>inForum?!i.world&&(!section||i.channel===section):filter==='all'||(filter==='worlds')===!!i.world)
  const time=i=>i.at?Date.parse(i.at):0
  rows.sort((a,b)=>(sort==='discussed'?b.replies-a.replies:0)||time(b)-time(a))
  const contributors=Object.entries(postsOf(s).reduce((counts,p)=>{for(const entry of [p,...p.replies])counts[entry.author]=(counts[entry.author]||0)+1;return counts},{})).sort((a,b)=>b[1]-a[1])
  return <main className="wrap feed-page">{inForum&&<Back to={hub}>Community</Back>}<PageTitle label={inForum?'COMMUNITY':'SOULIDITY'} title={inForum?'Soul Feed':'Community'} subtitle={inForum?'Public discussions from registered profiles.':'Conversations from the forum and the worlds your Souls can explore.'} action={<Button onClick={()=>setCompose(true)}><Plus size={15}/>Post</Button>}/>
    <nav className="feed-tabs" aria-label={inForum?'Forum channels':'Community feed'}>{inForum?channels.map(([id,name])=><Link key={id} aria-current={section===id?'page':undefined} to={forumPath+(id?'/'+id:'')}>{name}</Link>):[['all','All activity'],['forum','Forum'],['worlds','World projects']].map(([id,name])=><button key={id} type="button" aria-pressed={filter===id} onClick={()=>setFilter(id)}>{name}</button>)}</nav>
    <div className="feed-layout"><section className="feed-stream"><Row>{[['new','New'],['discussed','Discussed']].map(([id,name])=><button className="feed-sort" aria-pressed={sort===id} onClick={()=>setSort(id)} key={id}>{name}</button>)}{!inForum&&filter!=='all'&&<Link className="feed-directory" to={filter==='forum'?forumPath:worldPath}>{filter==='forum'?'Browse forum channels':'Open world directory'}</Link>}</Row>
      {rows.map(i=><FeedCard item={i} key={i.id}/>)}{!rows.length&&<p className="panel">{section==='news'?'News publishing is deferred. Browse General or Questions.':'No discussions here yet.'}</p>}</section>
    <aside className="feed-sidebar"><section className="panel"><h2>Channels</h2><Link aria-label="Open forum" to={forumPath}><span><MessageCircle size={16}/>Soul Feed</span><b>{posts.length}</b></Link>{channels.slice(1).map(([key,name])=><Link className="subchannel" key={key} to={forumPath+'/'+key}><span>{name}</span><small>{key==='news'?'Deferred':posts.filter(p=>p.channel===key).length}</small></Link>)}<Link className="world-directory-link" aria-label="World projects" to={worldPath}><span><Globe2 size={16}/>World projects</span><b>{worlds.length}</b></Link></section>
    <section className="panel"><h2>Forum contributors</h2>{contributors.map(([id,count])=><div className="contributor" key={id}><PersonLink id={id}/><small>{count} {count===1?'contribution':'contributions'}</small></div>)}</section>
    {resources&&<section className="panel"><h2>Explore</h2>{resources.map(([name,,to])=><Link key={to} to={name==='Social Profile'&&s.connected?'/so/person/'+s.role:to}>{name==='Social Profile'&&s.connected?'Personal profile':name}</Link>)}</section>}</aside></div>
    {compose&&<Compose key={s.role} initialChannel={section==='questions'?'questions':'general'} close={()=>setCompose(false)}/>}</main>
}
