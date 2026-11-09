import { journeys } from './journeys.mjs'

const app = document.querySelector('#app')
const picker = document.querySelector('#journey-select')
const environment = document.querySelector('#environment')
document.querySelector('.skip').addEventListener('click',event => {
  event.preventDefault()
  document.querySelector('#scene-title')?.focus()
})
const byId = new Map(journeys.map(journey => [journey.id, journey]))
const buttonBase = 'ui-button inline-flex items-center justify-center gap-1.5 font-semibold rounded-lg px-4 py-2.5 text-[13px] border'
const primary = 'border-transparent bg-[var(--ui-action)] text-[var(--ui-action-text)]'
const secondary = 'border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text)]'
const alertClass = 'notice rounded-[10px] px-4 py-3 text-sm bg-gold/10 border border-gold/30'
const storageKey = 'soulidity-12-journey-target-v2'
const defaultDraft = { selected:false, character:'', memory:'', file:'' }
const sampleCharacter = 'Starfarer keeps the route journal by the lantern.'
const sampleMemory = 'First memory of the northern archive.'
let draft = { ...defaultDraft }
try { draft = { ...defaultDraft, ...JSON.parse(sessionStorage.getItem(storageKey) || '{}') } } catch {}

function save(patch) {
  Object.assign(draft, patch)
  try { sessionStorage.setItem(storageKey, JSON.stringify(draft)) } catch {}
}
function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}
function link(label, target, prominent=false) {
  const node = element('a',label, buttonBase + ' ' + (prominent ? primary : secondary))
  node.href = '#' + target
  return node
}
function button(label, listener, prominent=false) {
  const node = element('button',label,buttonBase + ' ' + (prominent ? primary : secondary))
  node.type = 'button'
  node.addEventListener('click',listener)
  return node
}
function meta(rows) {
  const dl = element('dl',null,'meta')
  for (const [label,value] of rows) {
    const row = element('div')
    row.append(element('dt',label),element('dd',value))
    dl.append(row)
  }
  return dl
}
function detail(label,value) {
  const section = element('details',null,'preview-detail')
  section.append(element('summary',label),element('pre',value))
  return section
}
function starfarer(selectable=false) {
  const card = element(selectable ? 'button' : 'div',null,'select-asset')
  const img = element('img')
  img.src = './assets/oc-look-a.png'
  img.alt = ''
  const title = element('span')
  title.append(element('strong',selectable ? 'TINY Starfarer Original' : 'TINY Starfarer'),
    element('small',selectable ? 'NFT-STARFARER-001' : 'SOUL-00102'))
  card.append(img,title)
  if (selectable) {
    card.type = 'button'
    const state = element('span')
    card.append(state)
    const sync = () => {
      card.classList.toggle('active',draft.selected)
      card.setAttribute('aria-pressed',String(draft.selected))
      state.textContent = draft.selected ? '✓ Selected' : ''
    }
    card.addEventListener('click', () => {
      save({selected:true})
      sync()
      const error = document.querySelector('#form-error')
      if (error) { error.textContent = ''; error.hidden = true }
    })
    sync()
  }
  return card
}

function contentForm(scope, retain) {
  const form = element('div',null,'stack')
  const fields = [['character','Soul Character'],['memory','Founding Memory']]
  const inputs = new Map()
  for (const [key,label] of fields) {
    const group = element('label',null,'field')
    const area = element('textarea')
    area.rows = 3
    area.value = retain ? draft[key] : ''
    if (retain) area.addEventListener('input',() => save({[key]:area.value}))
    inputs.set(key,area)
    group.append(element('span',label),area)
    form.append(group)
  }
  const label = element('label',null,'field')
  const file = element('input')
  file.type = 'file'
  file.accept = '.md,.txt,text/plain,text/markdown'
  const result = element('small',retain && draft.file ? '已读入 ' + draft.file : '', 'muted')
  result.setAttribute('role','status')
  file.addEventListener('change',async () => {
    const source = file.files[0]
    if (!source) return
    if (source.size > 300000) { result.textContent = '请选择 300 KB 以下的文本文件。'; return }
    try {
      const value = await source.text()
      inputs.get('memory').value = value
      if (retain) save({memory:value,file:source.name})
      result.textContent = '已读入 ' + source.name
    } catch { result.textContent = '读取未完成。请重选文本文件。' }
  })
  label.append(element('span','Upload memory.md'),file,result)
  const sample = button('Load sample content',() => {
    inputs.get('character').value = sampleCharacter
    inputs.get('memory').value = sampleMemory
    if (retain) save({character:sampleCharacter,memory:sampleMemory,file:''})
    result.textContent = '示例内容已填入。'
  })
  form.append(label,sample)
  if (scope === 'S05.01') {
    form.append(meta([['Appearance mode','Keep the original NFT artwork']]))
  }
  return form
}

for (const family of ['S05','S06','S07','S12','S13']) {
  const group = element('optgroup')
  group.label = family
  for (const journey of journeys.filter(item => item.id.startsWith(family))) {
    const option = element('option',journey.id + ' · ' + journey.title)
    option.value = journey.id
    group.append(option)
  }
  picker.append(group)
}
picker.addEventListener('change',() => { location.hash = picker.value + '/01' })

function render({focus=false}={}) {
  const [id, step] = location.hash.slice(1).split('/')
  const journey = byId.get(id) || journeys[0]
  const screenId = Object.hasOwn(journey.steps,step) ? step : '01'
  const screen = journey.steps[screenId]
  const screenKeys = Object.keys(journey.steps)
  const previous = screenKeys[screenKeys.indexOf(screenId) - 1]
  const destination = to => to.includes('/') ? to : journey.id + '/' + to
  picker.value = journey.id
  environment.textContent = journey.mode
  const head = element('section',null,'stack')
  const counter = element('div',journey.id + ' · ' + screenId + ' / ' + screenKeys.length,'eyebrow')
  const title = element('h1',screen.title)
  title.id = 'scene-title'
  title.tabIndex = -1
  const nav = element('nav',null,'row step-nav')
  nav.setAttribute('aria-label','本情境的画面')
  for (const key of screenKeys) {
    const stepLink = link(key, journey.id + '/' + key)
    stepLink.title = journey.steps[key].title
    if (key === screenId) stepLink.setAttribute('aria-current','step')
    nav.append(stepLink)
  }
  head.append(counter,title,element('p',journey.entry,'route-ref'),nav)
  const panel = element('section',null,'panel stack')
  panel.append(element('span',screen.status,'eyebrow'),meta(screen.rows),element('p',screen.body))
  if (screen.art) {
    const card = starfarer(screen.select)
    if (screen.select) {
      const search = element('label',null,'field')
      const input = element('input')
      input.type = 'search'
      input.placeholder = 'Name or object ID'
      const empty = element('p','No matching NFT','muted')
      empty.hidden = true
      empty.setAttribute('role','status')
      input.addEventListener('input',() => {
        const query = input.value.trim().toLowerCase()
        card.hidden = !card.textContent.toLowerCase().includes(query)
        empty.hidden = !card.hidden
      })
      search.append(element('span','Search NFTs'),input)
      panel.append(search,empty)
    }
    panel.append(card)
  }
  if (screen.content && screen.readOnly) {
    panel.append(detail('Soul Character',draft.character || sampleCharacter),detail('Founding Memory',draft.memory || sampleMemory))
  } else if (screen.content) {
    panel.append(contentForm(journey.id, journey.id === 'S05.01'))
  }
  const error = element('p',null,alertClass)
  error.id = 'form-error'
  error.setAttribute('role','alert')
  error.hidden = true
  panel.append(error)
  const actions = element('nav',null,'row form-actions')
  actions.setAttribute('aria-label','当前画面动作')
  const hadForwardAction = previous && journey.steps[previous].actions.some(action => action.to === screenId)
  if (hadForwardAction) actions.append(link('Back',destination(previous)))
  for (const action of screen.actions) {
    if (!action.to) {
      const control = button(action.label,() => {})
      control.disabled = true
      actions.append(control)
      continue
    }
    const target = destination(action.to)
    const control = link(action.label,target,action.primary)
    const [journeyId,targetStep] = target.split('/')
    control.title = byId.get(journeyId).steps[targetStep].title
    if (journey.id === 'S05.01' && action.label === 'Continue') {
      control.addEventListener('click',event => {
        const message = screen.select && !draft.selected ? 'Select an NFT to continue.' :
          screen.content && (!draft.character.trim() || !draft.memory.trim()) ? 'Add the persona and founding memory.' : ''
        if (message) { event.preventDefault(); error.textContent = message; error.hidden = false }
      })
    }
    actions.append(control)
  }
  panel.append(actions)
  const notes = element('details',null,'panel compact')
  notes.append(element('summary','验收与前置条件'),meta([
    ['行动者',journey.actor],['对象',journey.object],['前置状态',journey.before],['使用结果',journey.done],['验收',journey.check]
  ]))
  app.replaceChildren(head,panel,notes)
  if (focus) { title.focus({preventScroll:true}); window.scrollTo(0,0) }
}
window.addEventListener('hashchange',() => render({focus:true}))
render()
