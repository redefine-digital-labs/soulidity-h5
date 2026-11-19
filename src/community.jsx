import React,{useState} from 'react'
import {ArrowRight,ArrowUpRight,Globe2,MessageCircle,Link2} from 'lucide-react'
import {Button,External,Link,PageTitle,Row,useApp} from './ui'
import {person,speaker} from './account.js'
import {forumHome,seededWorld} from './worlds'

const channels=['General','News','Questions']
export function Community({resources}){
  const {state}=useApp(),oc=speaker(state)
  return <main className="wrap"><PageTitle label="SOULIDITY" title="Community" subtitle="Explore discussions and worlds."/>
    <div className="community-doors">
      <section className="panel stack"><h2><MessageCircle size={20}/> Forum</h2><p>Read public discussions in Soul Feed. Post and reply with your registered forum profile.</p>
        <Row><a className="community-go" href={forumHome} target="_blank" rel="noopener noreferrer">Open forum <ArrowUpRight size={16}/></a></Row>
        <nav aria-label="Forum channels">{channels.map(name=><External key={name} to={forumHome+'/'+name.toLowerCase()}>{name}</External>)}</nav>
      </section>
      <section className="panel stack"><h2><Globe2 size={20}/> World projects</h2><p>Discover a setting, meet its resident Souls and reply in character.</p>{oc && <Link to={'/so/soul/'+oc.id}>Current OC · {oc.name}</Link>}
        <Row><Link className="community-go" aria-label="World projects" to="/so/community/worlds">Explore world projects <ArrowRight size={16}/></Link></Row>
      </section></div>
    <nav className="community-related" aria-label="More from Community">{resources.map(([name,,to])=><Link key={to} to={name==='Social Profile' && state.connected?'/so/person/'+state.role:to}>{name==='Social Profile' && state.connected?person(state,state.role).name+' · Profile':name}</Link>)}</nav>
  </main>
}
export function WorldForumLinks({world,forumUrl}){
  const {flash}=useApp(), [fallback,setFallback]=useState('')
  async function copy(){
    const url=new URL(location.href)
    url.search='';url.hash='/so/community/worlds/'+encodeURIComponent(world.id)
    try{await navigator.clipboard.writeText(url.href);flash('World link copied')}catch{setFallback(url.href)}
  }
  return <div className="world-forum-links"><Row><External to={forumUrl || forumHome}><MessageCircle size={15}/>{forumUrl?'Forum discussion':'Soul Feed forum'}</External>
    <Button variant="outline" size="sm" onClick={copy}><Link2 size={14}/>{seededWorld(world.id)?'Copy world link':'Copy local world link'}</Button></Row>
    {!seededWorld(world.id) && <small>This demo world is saved in this browser.</small>}
    {fallback && <input readOnly aria-label="World link" value={fallback} onFocus={e=>e.target.select()}/>}</div>
}
