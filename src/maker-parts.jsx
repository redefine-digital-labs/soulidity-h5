import React, { useEffect, useRef, useState } from 'react'
import { createMakerPartListModel, renderMakerPartList } from './vendor/maker-definition-editor'
import { Art } from './ui'
import { getFile } from './files'

export function itemThumbnail(item, styleId) {
  const styles=item?.styles || []
  return item?.thumbnailAssetId || styles.find(s=>s.id===styleId)?.asset ||
    styles.find(s=>s.id===item?.defaultStyleId)?.asset || styles.find(s=>s.asset)?.asset
}
export function partThumbnail(part,itemId,styleId) {
  const selected=part.items.find(i=>i.id===itemId)
  return part.iconAssetId || itemThumbnail(selected,styleId) || itemThumbnail(part.items.find(i=>itemThumbnail(i)))
}
export function ThumbnailChoice({name,src,active,onClick,disabled}) {
  return <button type="button" className={'item-choice'+(active?' active':'')} aria-label={name}
    aria-pressed={!!active} disabled={disabled} onClick={onClick}><Art src={src} alt=""/><span>{name}</span></button>
}

export function MakerParts({ parts, selected, previewHidden, editable, composable, explicitEquipment, onAction, onMove }) {
  const [images,setImages] = useState({})
  const urls = useRef(new Map())
  const drag = useRef('')
  const thumbnails = parts.map(p => partThumbnail(p,p.defaultItem) || '')
  const localRefs = JSON.stringify([...new Set(thumbnails.filter(src => src.startsWith('local:')))].sort())
  useEffect(() => {
    let active = true
    const sources = JSON.parse(localRefs).filter(src => !urls.current.has(src))
    Promise.all(sources.map(async src => {
      try { return [src,await getFile(src)] } catch { return [src,null] }
    })).then(rows => {
      if (!active || !rows.length) return
      for (const [src,file] of rows) {
        if (file) urls.current.set(src,URL.createObjectURL(file))
      }
      setImages(Object.fromEntries(urls.current))
    })
    return () => { active = false }
  },[localRefs])
  useEffect(() => {
    const thumbnails = urls.current
    return () => {
      for (const url of thumbnails.values()) URL.revokeObjectURL(url)
      thumbnails.clear()
    }
  },[])
  const model = createMakerPartListModel(parts.map((part,index) => {
    const thumbnail = thumbnails[index]
    const slot = part.wardrobeMode === 'SLOT'
    const mode = slot ? 'FIXED' : 'SLOT'
    const direct = composable && explicitEquipment
    return {
      id:part.key,name:part.name,thumbnailUrl:thumbnail.startsWith('local:') ? images[thumbnail] : thumbnail,itemCount:part.items.length,
      required:part.required,trackMode:'linked',trackLabel:'Layer Track · ' + part.name,
      hidden:previewHidden.includes(part.key),readonly:!editable,draggable:editable,
      capabilities:{select:true,preview:true,slot:true,moveUp:editable && index>0,
        moveDown:editable && index<parts.length-1,duplicate:editable,
        delete:editable && !part.items.some(i=>i.styles.some(s=>s.locked))},
      slot:{active:slot,action:direct ? 'wardrobe-part-mode' : 'open-part-slot-settings',mode:direct ? mode : '',
        disabled:!editable,label:direct ? part.name + (slot ? ' · keep fixed' : ' · make a Slot') : part.name + ' · open Slot settings'},
    }
  }),{selectedId:selected,listLabel:'Parts',emptyLabel:'Add your first Part.'})
  return <div className="native-maker-parts" dangerouslySetInnerHTML={{__html:renderMakerPartList(model)}}
    onClick={event => {
      const control = event.target.closest('button[data-part-id]')
      if (control && !control.disabled) onAction(control.dataset)
    }}
    onDragStart={event => {
      if (!editable) return
      const row = event.target.closest('[data-drag-kind="part"]')
      if (row) { drag.current=row.dataset.dragId; event.dataTransfer.setData('text/plain',drag.current); event.dataTransfer.effectAllowed='move' }
    }}
    onDragOver={event => { if (drag.current && event.target.closest('[data-part-row]')) event.preventDefault() }}
    onDrop={event => {
      const row = event.target.closest('[data-part-row]')
      if (!drag.current || !row) return
      event.preventDefault()
      onMove(drag.current,row.dataset.partId)
      drag.current=''
    }}
    onDragEnd={() => { drag.current='' }} />
}
