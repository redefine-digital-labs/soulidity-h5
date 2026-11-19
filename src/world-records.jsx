import React from 'react'
import {Badge,Row} from './ui'
import {roles} from './model'
import {entryKey,entryState,modes,policyVersions,ruleLabel,types} from './worlds'

export function RegistryTags({options,conditions,onSelect}){
  return <details className="world-registry"><summary>Choose registered tags</summary>
    <p>Choose an existing reference from the simulated chain registry.</p>
    {Object.entries(options).map(([type,items])=><div className="stack" key={type}><h4>{types[type]}</h4><Row>{items.map(v=>{
      const used=conditions.some(c=>c.type===type && c.target===v.id)
      return <button type="button" key={v.id} className="world-tag" disabled={used} onClick={()=>onSelect({type,target:v.id})}>{v.name}<small>{v.id}{used?' · Selected':''}</small></button>
    })}</Row></div>)}</details>
}
export function WorldRecords({world,options,state}){
  const records=policyVersions(world)
  return <details className="panel world-records"><summary>Rules &amp; visit records</summary>
    <p className="muted">Simulated chain · Stored in this browser</p><h3>Published rules</h3>
    {[...records].reverse().map(p=><article key={p.revision}><strong>Rules v{p.revision} · {modes[p.mode]}</strong><small>{world.id} / v{p.revision} · {roles[p.actor]?.name}</small>
      {p.conditions.map(c=><div key={c.type+c.target}>{types[c.type]} · {ruleLabel(options,c)} <code>{c.target}</code></div>)}</article>)}
    <h3>World visits</h3>{!world.entries.length && <p>No visits yet.</p>}
    {[...world.entries].reverse().map(e=>{
      const soul=state.souls.find(s=>s.id===e.soulId),status=entryState(world,e,soul)
      const exit=world.exits?.find(x=>x.entryId===entryKey(e))
      return <article key={entryKey(e)}><Row><strong>{soul?.name||e.soulId}</strong><Badge color={status==='Inside'?'teal':'muted'}>{status}</Badge></Row>
        <small>{roles[e.owner]?.name} · {e.soulId} · Ownership epoch {e.epoch}</small>
        <div>Entered · Rules v{e.revision} · {new Date(e.at).toLocaleString()}</div>
        {exit && <div>Left · {new Date(exit.at).toLocaleString()} · {exit.id}</div>}
        {status==='Ownership changed' && <div>Former holder’s visit ended on transfer.</div>}</article>
    })}</details>
}
