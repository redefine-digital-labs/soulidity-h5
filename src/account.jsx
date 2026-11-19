import React,{useEffect,useRef,useState} from 'react'
import {Bell,ChevronDown,UserRound,Palette,Wallet} from 'lucide-react'
import {Back,Button,External,Field,Link,Notice,PageTitle,Row,SoulPortrait,useApp} from './ui'
import {roles,currency} from './model'
import {person,savePerson,selectSpeaker,speaker} from './account.js'
import {postsOf,postPath} from './forum.js'
import {topicView,worldsOf} from './worlds'

export function AccountMenu(){
  const app=useApp(), s=app.state, oc=speaker(s), p=person(s,s.role)
  const [open,setOpen]=useState(false), ref=useRef(null), [manual,setManual]=useState(false)
  useEffect(()=>{setOpen(false);setManual(false)},[app.route,s.role,s.connected])
  useEffect(()=>{
    if(!open)return
    function outside(e){if(!ref.current?.contains(e.target))setOpen(false)}
    function escape(e){if(e.key==='Escape'){setOpen(false);ref.current?.querySelector('button')?.focus()}}
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}
  },[open])
  const choose=id=>{const soul=s.souls.find(x=>x.id===id);app.act(st=>selectSpeaker(st,s.role,id,soul?.epoch),'Identity updated')}
  const trigger=s.connected?(oc?.name || p.name):'Appearance'
  return <div className="account-area" ref={ref}><button className="account-trigger" type="button" aria-expanded={open} aria-label={s.connected?'Account menu · '+trigger:'Appearance'} onClick={()=>setOpen(!open)}>
    {s.connected?(oc?<span className="account-thumb"><SoulPortrait soul={oc}/></span>:<UserRound size={16}/>):<Palette size={16}/>}
    {s.connected && <span><small>{oc?'OC':'Personal'}</small><strong>{trigger}</strong></span>}<ChevronDown size={13}/></button>
    {open && <section aria-label="Account and identity" className="account-pop panel stack">
      {s.connected && <><Field label="Current identity" value={oc?.id || ''} options={[[ '',p.name+' · Personal' ],...s.souls.filter(v=>v.owner===s.role).map(v=>[v.id,v.name+' · OC'])]} onChange={choose}/>
        <div className="account-links"><Link to={'/so/person/'+s.role}>Personal profile</Link>{oc && <Link to={'/so/soul/'+oc.id}>OC profile · {oc.name}</Link>}
        <Link to="/so/account/settings">Profile settings</Link><Link to="/so/mine">My Souls</Link><External to="https://www.soulidity.ai/account/pets">My Pets</External><Link to="/so/create/join">Wrap + Link</Link>
        <Link to="/so/account/notifications"><Bell size={15}/> Notifications</Link></div>
        <details><summary><Wallet size={14}/> {roles[s.role].name} · Demo wallet</summary><div className="stack"><small>Browser simulation · {currency(s.balances[s.role])}</small>
          <Row><Button variant="outline" size="sm" onClick={async()=>{try{await navigator.clipboard.writeText(roles[s.role].address);app.flash('Demo address copied')}catch{setManual(true)}}}>Copy demo address</Button><Button variant="outline" size="sm" onClick={()=>{setOpen(false);app.wallet()}}>Switch wallet</Button></Row>
          {manual && <input readOnly aria-label="Demo address" value={roles[s.role].address} onFocus={e=>e.target.select()}/>}
          <External to="https://www.soulidity.ai/profile">Official wallet settings</External></div></details></>}
      <Field label="Visual theme" value={s.visualTheme || 'auto'} options={[[ 'auto','Automatic' ],['soulidity','Soulidity'],['animacraft','Animacraft']]} onChange={v=>app.act(st=>{st.visualTheme=v})}/>
      {s.connected && <Button variant="outline" size="sm" onClick={()=>app.act(st=>{st.connected=false},'Signed out')}>Sign out</Button>}
    </section>}</div>
}
export function PersonalProfile({id}){
  const app=useApp(),s=app.state,p=person(s,id)
  if(!p)return <main className="wrap"><Back to="/so/community">Community</Back><PageTitle title="Profile unavailable"/></main>
  const notes=worldsOf(s).flatMap(w=>{
    const view=topicView({...s,connected:false},w)
    return [...view.replies,...view.archives].filter(n=>n.owner===id).map(n=>({w,n}))
  })
  const discussions=postsOf(s).filter(p=>p.author===id||p.replies.some(r=>r.author===id))
  const creations=s.souls.filter(v=>v.creator===id && (v.showcaseOpen || v.price!=null))
  return <main className="wrap"><Back to="/so/community">Community</Back><PageTitle label="PUBLIC PERSONAL PROFILE" title={p.name} subtitle={p.bio} action={s.connected && s.role===id?<Button variant="outline" to="/so/account/settings">Profile settings</Button>:undefined}/>
    <div className="world-layout"><section className="panel stack"><h2>Public Souls</h2>{creations.length?creations.map(v=><Link key={v.id} className="profile-soul" to={'/so/soul/'+v.id}><span className="world-portrait"><SoulPortrait soul={v}/></span>{v.name}</Link>):<p className="muted">No listed or showcased creations.</p>}</section>
    <section className="panel stack"><h2>Forum activity</h2>{discussions.length?discussions.map(v=><article key={v.id}><small>{v.author===id?'Posted':'Replied'}</small><br/><Link to={postPath(v.id)}>{v.title}</Link></article>):<p className="muted">No forum contributions yet.</p>}</section>
    <section className="panel stack"><h2>Public world replies</h2>{notes.length?notes.map(({w,n})=><article key={w.id+n.id}><Link to={'/so/community/worlds/'+w.id}>{w.name}</Link><p><strong>{n.name}</strong> · {n.text}</p></article>):<p className="muted">No public world replies yet.</p>}</section></div></main>
}
export function AccountPage({tab}){
  const app=useApp(),s=app.state,p=person(s,s.role)
  const [name,setName]=useState(p.name),[bio,setBio]=useState(p.bio),[revision]=useState(p.revision)
  if(!s.connected)return <main className="wrap"><PageTitle title="Account"/><Button onClick={app.wallet}>Connect demo wallet</Button></main>
  if(tab==='notifications'){
    const earnings=(s.earnings || []).filter(e=>e.wallet===s.role), grants=s.souls.flatMap(v=>v.grants.filter(g=>g.address===roles[s.role].address && (!g.expiry || Date.parse(g.expiry)>Date.now())).map(g=>({v,g})))
    return <main className="wrap narrow"><Back to={'/so/person/'+s.role}>Personal profile</Back><PageTitle label={p.name} title="Notifications"/><section className="panel stack">
      {earnings.map(e=><Link key={e.sale+e.reason} to="/so/mine/activity">{e.reason} · {e.assetName} · {currency(e.amount)}</Link>)}{grants.map(({v,g})=><Link key={g.id} to={'/so/soul/'+v.id}>Access grant · {v.name}</Link>)}
      {!earnings.length && !grants.length && <p>No sales, royalties or active access grants for this demo wallet.</p>}</section></main>
  }
  if(tab!=='settings')return <main className="wrap"><Notice>Account page unavailable.</Notice></main>
  return <main className="wrap narrow"><Back to={'/so/person/'+s.role}>Personal profile</Back><PageTitle label="ACCOUNT" title="Profile settings"/>
    <section className="panel stack"><Field label="Public display name" value={name} onChange={setName} maxLength={40}/><Field label="Public bio" value={bio} onChange={setBio} area maxLength={280}/>
    <Row><Button onClick={()=>{if(app.act(st=>{savePerson(st,s.role,revision,name,bio);return true},'Profile saved'))app.nav('/so/person/'+s.role)}}>Save profile</Button></Row></section></main>
}
