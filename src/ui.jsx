import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, CircleHelp, X } from 'lucide-react'
import { Button as ProductButton } from './vendor/button'
import { Alert } from './vendor/alert'
import { Tag } from './vendor/tag'
import { SectionHeader } from './vendor/section-header'
import { soulAppearance } from './soul-sale-snapshot'
import { CoverImagePicker } from './vendor/cover-image-picker'
import { getFile, storeFile, download } from './files'
import { layerSpec, defaultParts, roles } from './model'

export const Context = createContext(null)
export const useApp = () => useContext(Context)
export function href(path) { return '#' + path }
export function Link({ to, children, className = '', ...props }) {
  return <a href={href(to)} className={className} {...props}>{children}</a>
}
export function Button({ variant = 'primary', type = 'button', to, children, ...props }) {
  const { nav } = useApp()
  return <ProductButton variant={variant} type={type} {...props} onClick={to ? () => nav(to) : props.onClick}>{children}</ProductButton>
}
export function Row({ children, className = '' }) { return <div className={'row ' + className}>{children}</div> }
export function Badge({ children, color = 'muted' }) { return <Tag color={color}>{children}</Tag> }
export function PageTitle({ title, label, subtitle, action }) {
  return <SectionHeader title={title} label={label} subtitle={subtitle} action={action} className="section-heading" />
}
export function Back({ to, children = 'Back' }) {
  return <Link to={to} className="back"><ArrowLeft size={16} />{children}</Link>
}
export function Notice({ children, variant = 'info' }) {
  return <Alert variant={variant} className="notice" icon={variant === 'success' ? <Check size={16} /> : <CircleHelp size={16} />}>{children}</Alert>
}
export function Meta({ rows }) {
  return <dl className="meta">{rows.map(([key, val]) => <div key={key}><dt>{key}</dt><dd>{val}</dd></div>)}</dl>
}
export function Field({ label, value, onChange, options, area, hint, type = 'text', ...props }) {
  const inputs = { 'aria-label': label, value: value ?? '', onChange: e => onChange(e.target.value), ...props }
  return <label className="field"><span>{label}</span>{options
    ? <select {...inputs}>{options.map(option => Array.isArray(option) ? <option key={option[0]} value={option[0]}>{option[1]}</option> : <option key={option}>{option}</option>)}</select>
    : area ? <textarea rows={props.rows || 4} {...inputs} /> : <input type={type} {...inputs} />}{hint && <small>{hint}</small>}</label>
}
export function CheckField({ label, checked, onChange, ...props }) {
  return <label className="check"><input aria-label={label} type="checkbox" checked={!!checked} onChange={e => onChange(e.target.checked)} {...props} />{label}</label>
}
export function FormActions({ onBack, children, back = 'Back' }) {
  return <Row className="form-actions">{onBack && <Button variant="outline" onClick={onBack}><ArrowLeft size={14} /> {back}</Button>}<span className="spacer" />{children}</Row>
}
export function Modal({ title, label, children, onClose, wide = false }) {
  const el = useRef(null)
  useLayoutEffect(() => {
    const dialog = el.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement && trigger.isConnected && document.activeElement === document.body) trigger.focus({ preventScroll:true })
    }
  }, [])
  return <dialog ref={el} className={'dialog ' + (wide ? 'dialog-wide' : '')} aria-label={title}
    onCancel={e => { e.preventDefault(); onClose?.() }} onClick={e => { if (e.target === el.current) onClose?.() }}>
    <div className="dialog-inner"><div className="dialog-head"><div>{label && <div className="eyebrow">{label}</div>}<h2>{title}</h2></div>
      {onClose && <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>}</div>{children}</div>
  </dialog>
}
export function useAsset(ref) {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    if (!ref?.startsWith('local:')) return
    let url
    let mounted = true
    getFile(ref).then(file => {
      if (mounted) { url = URL.createObjectURL(file); setCurrent({ ref, url }) }
    }).catch(() => { if (mounted) setCurrent(null) })
    return () => { mounted = false; if (url) URL.revokeObjectURL(url) }
  }, [ref])
  return ref?.startsWith('local:') ? current?.ref === ref ? current.url : null : ref || null
}
export function Art({ src, alt = '', ...props }) {
  const url = useAsset(src)
  return url ? <img src={url} alt={alt} {...props} /> : <div className="blank-art" role="img" aria-label={alt || 'Empty artwork'} />
}
export function CoverPicker({ cover, onChange }) {
  const previewUrl = useAsset(cover)
  const [localCover,setLocalCover] = useState(null)
  useEffect(() => {
    let active = true
    if (cover?.startsWith('local:')) getFile(cover).then(file => {
      if (active) setLocalCover({ ref:cover,file })
    }).catch(() => {})
    return () => { active = false }
  },[cover])
  const [error, setError] = useState('')
  return <div className="cover-picker"><CoverImagePicker file={localCover?.ref === cover ? localCover?.file : null} previewUrl={previewUrl} onChange={async file => {
    try { setError(''); onChange(file ? await storeFile(file) : '') } catch (e) { setError(e.message) }
  }} />{error && <Notice variant="warning">{error}</Notice>}</div>
}
export function FileField({ label, accept, onFile, current, hint, disabled }) {
  const [error, setError] = useState('')
  return <label className="field upload-field"><span>{label}</span><input aria-label={label} type="file" accept={accept} disabled={disabled} onChange={async e => {
    const f = e.target.files[0]
    if (!f) return
    e.target.value = ''
    setError('')
    try { await onFile(f) } catch (err) { setError(err.message) }
  }} />{current && <small><Check size={13} /> {current}</small>}{hint && <small>{hint}</small>}{error && <small role="alert" className="error">{error}</small>}</label>
}
export function TextContent({ label, value, onChange, name }) {
  return <><Field label={label} area value={value} onChange={onChange} />
    <FileField label={'Upload ' + name} accept=".md,.txt,text/plain,text/markdown" onFile={async file => {
      if (file.size > 300000) throw new Error('Choose a text file under 300 KB.')
      onChange(await file.text())
    }} /></>
}

const defaultTracks = defaultParts()
const compositeImages = new Map()
function decodeImage(ref) {
  if (!compositeImages.has(ref)) {
    const promise = (async () => {
      const blob = await getFile(ref)
      return createImageBitmap(blob)
    })()
    compositeImages.set(ref, promise)
    promise.catch(() => compositeImages.delete(ref))
  }
  return compositeImages.get(ref)
}
export async function paint(canvas, look, { parts = defaultTracks, styles, width = 800, height = 800, transparent = false, tint, tints } = {}, active = () => true) {
  const layers = layerSpec(look, parts, styles).filter(l => !transparent || l.slot !== 'background')
  const images = await Promise.all(layers.map(l => decodeImage(l.asset)))
  if (!active()) return
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, width, height)
  layers.forEach((layer, i) => {
    const scale = Number(layer.scale) || 1
    ctx.save()
    ctx.translate(width / 2 + Number(layer.x || 0), height / 2 + Number(layer.y || 0))
    ctx.rotate(Number(layer.rotation || 0) * Math.PI / 180)
    ctx.scale(scale, scale)
    ctx.globalAlpha = (layer.opacity ?? 100) / 100
    ctx.globalCompositeOperation = layer.blend || 'source-over'
    const color = tints?.[layer.slot] || (['gear','body'].includes(layer.slot) ? tint : null)
    if (color) {
      const temp = document.createElement('canvas')
      temp.width = width
      temp.height = height
      const tc = temp.getContext('2d')
      tc.drawImage(images[i], 0, 0, width, height)
      tc.globalCompositeOperation = 'source-atop'
      tc.globalAlpha = .35
      tc.fillStyle = color
      tc.fillRect(0, 0, width, height)
      ctx.drawImage(temp, -width / 2, -height / 2)
    } else {
      ctx.drawImage(images[i], -width / 2, -height / 2, width, height)
    }
    ctx.restore()
  })
}
export function Composition({ look, label = 'Composed preview', parts, styles, width, height, transparent, tint, tints }) {
  const canvas = useRef(null)
  const [error, setError] = useState('')
  const spec = JSON.stringify({ look, parts, styles, width, height, transparent, tint, tints })
  useEffect(() => {
    let active = true
    const { look, ...opts } = JSON.parse(spec)
    paint(canvas.current, look, opts, () => active)
      .then(() => { if (active) setError('') })
      .catch(() => { if (active) setError('One of the local layers could not be loaded.') })
    return () => { active = false }
  }, [spec])
  return <div className="composition"><canvas ref={canvas} role="img" aria-label={label} />{error && <small role="alert">{error}</small>}</div>
}
export async function exportPNG(name, look, options) {
  const canvas = document.createElement('canvas')
  await paint(canvas, look, options)
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG export is unavailable.')
  download(name + '.png', blob)
}
export function SoulPortrait({soul}) {
  const {state}=useApp()
  const listed=soul.price!=null && soul.listingPresentation
  const appearance=listed ? listed.appearance : soulAppearance(state,soul)
  return appearance ? <div className="soul-portrait"><Composition {...appearance} label={soul.name+' current outfit'}/></div> :
    <Art src={listed?.cover || soul.cover} alt={soul.name}/>
}
export function Tile({ title, to, subtitle, src, artwork, badge, children, icon: Icon }) {
  const content = <>{(src || artwork) && <div className="tile-art">{artwork || <Art src={src} alt={title} />}</div>}{Icon && <span className="tile-icon"><Icon size={21} /></span>}
    <div className="tile-copy">{badge && <Badge color="teal">{badge}</Badge>}<h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div></>
  return <article className={'tile' + ((src || artwork) ? ' art-tile' : '')}>{to ? <Link to={to} className="tile-link">{content}<ChevronRight className="tile-arrow" size={17} /></Link> : content}
    {children && <div className="tile-actions">{children}</div>}</article>
}
export function WalletIdentity({ role }) {
  return <><strong>{roles[role].name}</strong><code title={roles[role].address}>{roles[role].address.slice(0, 10)}…{roles[role].address.slice(-6)}</code></>
}
export function External({ to, children }) {
  return <a href={to} target="_blank" rel="noopener noreferrer" className="external">{children}<ArrowUpRight size={15}/></a>
}
