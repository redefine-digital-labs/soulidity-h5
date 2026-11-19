import React,{useState} from 'react'
import {MessageCircle,Link2} from 'lucide-react'
import {Button,Link,Row,useApp} from './ui'
import {forumDestination,forumPath} from './forum.js'
import {seededWorld} from './worlds'

export function WorldForumLinks({world,forumUrl}){
  const {flash}=useApp(), [fallback,setFallback]=useState('')
  async function copy(){
    const url=new URL(location.href)
    url.search='';url.hash='/so/community/worlds/'+encodeURIComponent(world.id)
    try{await navigator.clipboard.writeText(url.href);flash('World link copied')}catch{setFallback(url.href)}
  }
  return <div className="world-forum-links"><Row><Link to={forumDestination(forumUrl) || forumPath}><MessageCircle size={15}/>{forumUrl?'Forum discussion':'Soul Feed forum'}</Link>
    <Button variant="outline" size="sm" onClick={copy}><Link2 size={14}/>{seededWorld(world.id)?'Copy world link':'Copy local world link'}</Button></Row>
    {!seededWorld(world.id) && <small>This demo world is saved in this browser.</small>}
    {fallback && <input readOnly aria-label="World link" value={fallback} onFocus={e=>e.target.select()}/>}</div>
}
