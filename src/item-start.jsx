import React, {useState} from 'react'
import {Back, Button, Field, Notice, PageTitle, Row, useApp} from './ui'
import {slotSpecs} from './slot-spec'

export function visibleCharacters(state) {
  return state.souls.filter(soul => soul.original && (state.connected && soul.owner === state.role ||
    soul.price != null && soul.showcaseOpen && state.makers.some(m => m.id === soul.makerId && m.status === 'Published' && !m.versions.find(v => v.number === soul.makerVersion)?.data.accessFee)))
}
export function matchingSlot(soul,spec) {
  const parts = soul.wardrobeDefinition?.parts || soul.tracks || []
  const adopted = parts.find(p => {
    const ref = soul.adoptedSlots?.[p.key] || p.adoptedSpec
    return ref?.makerId === spec.makerId && ref.version === spec.version && ref.partKey === spec.part.key
  })
  if (adopted) return adopted.key
  if (soul.makerId !== spec.makerId || soul.makerVersion !== spec.version) return null
  if (spec.part.packId && !soul.attachedPacks?.includes(spec.part.packId)) return null
  return spec.part.key
}
export function workshopPath(maker,version,part,character) {
  return '/ac/items/'+maker+'/v'+version+'/'+part+(character ? '/'+character : '')
}
export function ItemStart({mode}) {
  const app=useApp(), state=app.state
  const [who,setWho]=useState(''), [which,setWhich]=useState(''), [rep,setRep]=useState('')
  const forCharacter=mode==='character'
  const souls=visibleCharacters(state)
  const specs=slotSpecs(state,forCharacter)
  const makers=state.makers.filter(m=>m.status==='Published')
  const characters=[...souls.map(s=>[s.id,s.name+' · Soul']),...makers.flatMap(m=>m.versions.map(v=>[m.id+'/v'+v.number,v.data.name+' · Maker V'+v.number]))]
  const character=characters.find(([id])=>id===who)?.[0] || characters[0]?.[0]
  const selectedSoul=souls.find(s=>s.id===character)
  const options=forCharacter ? specs.filter(s=>selectedSoul ? matchingSlot(selectedSoul,s) : s.makerId+'/v'+s.version===character) : specs
  const path=s=>workshopPath(s.makerId,s.version,s.part.key)
  const spec=options.find(s=>path(s)===which) || options.find(s=>s.part.key==='gear') || options[0]
  const examples=spec ? souls.filter(s=>matchingSlot(s,spec)) : []
  const publicMaker=spec && makers.find(m=>m.id===spec.makerId)
  const representative=forCharacter ? selectedSoul : examples.find(s=>s.id===rep)
  return <main className="wrap narrow"><Back to={mode?'/ac/items':'/ac/studio'}>{mode?'New Item':'Creator Studio'}</Back>
    <PageTitle title="New Item" subtitle={mode ? (forCharacter?'Choose a character and equipment slot.':'Choose a published slot specification.') : 'Where would you like to start?'}/>
    {!mode ? <div className="split align-start">
      <section className="panel stack"><h2>For a character</h2><p>Design on a Soul you can view or a published Maker preview.</p><Button to="/ac/items/character">Choose a character</Button></section>
      <section className="panel stack"><h2>From a public slot</h2><p>Browse slot specifications and try a style on compatible characters.</p><Button to="/ac/items/public">Browse public slots</Button></section></div>
      : <section className="panel stack">
        {forCharacter && <Field label="Character" value={character || ''} options={characters} onChange={v=>{setWho(v);setWhich('')}}/>}
        {spec ? <><Field label="Equipment slot" value={path(spec)} options={options.map(s=>[path(s),s.part.name+' · '+s.data.name+' V'+s.version])} onChange={v=>{setWhich(v);setRep('')}}/>
          <p>{spec.data.width} × {spec.data.height} px · {spec.part.name}</p>
          {!forCharacter && <><p>Used by {[publicMaker && spec.data.name+' V'+spec.version,...examples.map(s=>s.name)].filter(Boolean).join(', ') || 'no publicly visible characters yet'}.</p>
            <Field label="Try-on reference" value={representative?.id || ''} options={[[ '',publicMaker?'Maker preview':'Slot reference only' ],...examples.map(s=>[s.id,s.name])]} onChange={setRep}/></>}
          <Row><Button to={workshopPath(spec.makerId,spec.version,spec.part.key,representative?.id)}>Create Item for this slot</Button></Row>
        </> : <Notice>No equipment slots are available for this selection.</Notice>}
      </section>}
  </main>
}
