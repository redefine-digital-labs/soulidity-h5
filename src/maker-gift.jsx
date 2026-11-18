import React,{ useState } from 'react'
import { Art, Button, Field, Notice, useApp } from './ui'
import { issuanceIssue } from './item-issuance'

export function MakerGift({maker}) {
  const app = useApp()
  const [target,setTarget] = useState('')
  const [choice,setChoice] = useState(null)
  const releases = maker.versions.filter(v => v.data.composable)
  const release = releases.find(v => v.number === Number(target)) || releases.at(-1)
  if (!release || maker.status !== 'Published') return null
  const products = app.state.products.filter(product => product.controller === maker.owner && product.makerId === maker.id
    && product.makerVersion === release.number && release.data.parts.some(part => part.key === product.slot))
  const choices = products.flatMap(p => p.styles.filter(s => !issuanceIssue(p,s.id)).map(style => ({
    productId:p.id,styleId:style.id,name:p.name+' · '+style.name,style,
  })))
  const key = gift => gift ? JSON.stringify([gift.productId,gift.styleId]) : ''
  const gift = release.mintGift
  const existing = products.find(p => p.id === gift?.productId)
  const value = choice?.release === release.number ? choice.value : key(gift)
  const selected = choices.find(c => key(c) === value)
  const options = [['','No bonus'],...choices.map(c => [key(c),c.name])]
  if (gift && !options.some(([k]) => k === key(gift))) options.push([key(gift),(existing?.name || gift.productId)+' · unavailable'])
  function save() {
    const selection = choices.find(c => key(c) === value)
    const {number,mintOfferRev=0} = release
    app.act(state => {
      const current = state.makers.find(m => m.id === maker.id)
      const version = current?.versions.find(v => v.number === number)
      if (!state.connected || current?.owner !== state.role || !version || (version.mintOfferRev || 0) !== mintOfferRev) throw Error('The mint offer changed. Open the current release again.')
      if (value) {
        const p = state.products.find(p => p.id === selection?.productId)
        if (!p || p.controller !== state.role || p.makerId !== current.id || p.makerVersion !== number || issuanceIssue(p,selection?.styleId)) throw Error('Choose an available Style you control on this release.')
      }
      version.mintGift = value ? {productId:selection.productId,styleId:selection.styleId} : null
      version.mintOfferRev = mintOfferRev+1
    },'Mint bonus saved for V'+number)
    setChoice(null)
  }
  return <section className="stack">
    <strong>{release.data.name} · {maker.id}</strong>
    <Field label="Bonus release" value={String(release.number)} options={releases.map(v => [String(v.number),'V'+v.number])} onChange={v => {setTarget(v);setChoice(null)}}/>
    <Field label="Item and Style on mint" value={value} options={options} onChange={value => setChoice({release:release.number,value})}/>
    {selected && <div className="select-asset"><Art src={selected.style.asset} alt={selected.style.name}/><span><strong>{selected.name}</strong><small>{selected.productId} · {selected.styleId}</small></span></div>}
    <small>A new Soul receives one instance of the selected Style in its wardrobe. Each mint consumes one unit of the Product supply.</small>
    {!choices.length && <Notice>Publish an Item Product for a slot on this release to offer a mint bonus.</Notice>}
    <Button variant="outline" disabled={value === key(gift)} onClick={save}>Save mint bonus</Button>
  </section>
}
