import React, {useState} from 'react'
import { Art, Back, Badge, Button, Composition, Field, Meta, Notice, PageTitle, Row, useApp } from './ui'
import { capacityOf, starterSelection } from './equipment'
import { slotPath, slotSpecs, referenceStyle } from './slot-spec'
import { download, getFile } from './files'

export function SlotDirectory({ id, version, partKey }) {
  const app=useApp()
  const specs=slotSpecs(app.state,true)
  const pinned=Number(version?.replace(/^v/,''))
  const matches=specs.filter(s=>(!id||s.makerId===id)&&(!version||s.version===pinned)&&(!partKey||s.part.key===partKey))
  const selected=matches.find(s=>s.part.key==='gear') || matches[0]
  const [mode,setMode]=useState('Equipped')
  const [styleKey,setStyleKey]=useState('')
  if(!selected) return <main className="wrap narrow"><PageTitle title="Equipment slots"/><Notice>This slot specification is unavailable for this wallet and release.</Notice><Button to="/ac/slots">Browse visible slots</Button></main>
  const {makerId,version:number,part,data}=selected
  const maker=app.state.makers.find(m=>m.id===makerId)
  const owner=maker.status==='Published'||app.state.connected&&app.state.souls.some(s=>s.owner===app.state.role&&s.makerId===makerId&&s.makerVersion===number)
  const variants=part.items.flatMap(i=>i.styles.filter(s=>s.visible!==false&&s.asset).map(s=>({key:i.id+'/'+s.id,item:i,style:s})))
  const selectedStyle=variants.find(v=>v.key===styleKey)||variants.find(v=>v.style===referenceStyle(part))||variants[0]
  const previewParts=owner?data.parts.filter(p=>!p.packId || p.key===part.key):[part]
  const look={...starterSelection(previewParts),[part.key]:mode==='Empty slot'?'none':selectedStyle?.item.id}
  const specId=makerId+' / V'+number+' / '+part.key
  async function downloadRef(){try{download(part.key+'-reference.png',await getFile(selectedStyle.style.asset),'image/png')}catch(e){app.flash(e.message)}}
  const listings=app.state.items.filter(i=>i.makerId===makerId&&(i.makerVersion||1)===number&&i.slot===part.key&&i.price!=null)
  return <main className="wrap"><Back to="/ac/studio">Creator Studio</Back><PageTitle title="Equipment slots" subtitle="Choose a specification, preview its layers and create an independently owned Item."/>
    <div className="split align-start"><section className="panel stack"><Row><h2>{part.name}</h2><Badge>{owner?'Character preview':'Shared slot layer'}</Badge></Row>
    {mode==='Layer only'?<Art className="slot-art" src={selectedStyle?.style.asset} alt={part.name+' reference layer'}/>:<Composition look={look} parts={previewParts} styles={{[part.key]:selectedStyle?.style.id}} width={data.width} height={data.height} label={part.name+' '+mode}/>}
    <Row>{['Equipped','Layer only','Empty slot'].map(label=><Button key={label} size="sm" variant={mode===label?'primary':'outline'} onClick={()=>setMode(label)}>{label}</Button>)}</Row>
    </section><section className="panel stack"><h2>Slot specification</h2>
    <Field label="Equipment slot" value={slotPath(makerId,number,part.key)} options={specs.map(s=>[slotPath(s.makerId,s.version,s.part.key),s.makerId+' · V'+s.version+' · '+s.part.name])} onChange={v=>app.nav(v)}/>
    {variants.length>1&&<Field label="Reference style" value={selectedStyle?.key} onChange={setStyleKey} options={variants.map(v=>[v.key,v.item.name+' · '+v.style.name])}/>}
    <Meta rows={[[ 'Specification',specId ],['PNG canvas',data.width+' × '+data.height+' px'],['Layer order',data.parts.indexOf(part)+1],['Capacity',capacityOf(part)],['Alignment','Keep the full canvas and transparent margins.']]}/>
    <Row><Button variant="outline" disabled={!selectedStyle} onClick={downloadRef}>Download reference PNG</Button><Button to={'/ac/items/'+makerId+'/v'+number+'/'+part.key}>Create Item for this slot</Button></Row>
    {listings.length>0&&<><h3>Available Components</h3>{listings.map(i=><Button key={i.id} variant="outline" to={'/so/item/'+i.id}>{i.name} · {i.price} demo USDC</Button>)}</>}
    </section></div></main>
}
