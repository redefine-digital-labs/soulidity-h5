import { scenarios, art } from './scenarios.js'

const el = id => document.getElementById(id)
const byId = new Map(scenarios.map(item => [item.id, item]))
const make = (tag, text, cls) => {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (cls) node.className = cls
  return node
}
const link = (label, href, cls) => {
  const node = make('a', label, cls)
  node.href = href
  return node
}
const hash = (id, screen) => '#' + id + '/' + screen

for (const group of ['B04','I04','I05','I10']) {
  const optgroup = make('optgroup')
  optgroup.label = group
  for (const item of scenarios.filter(item => item.id.startsWith(group))) {
    const option = make('option', item.id + ' · ' + item.title)
    option.value = item.id
    optgroup.append(option)
  }
  el('scenario').append(optgroup)
}

function render() {
  const [id, step] = location.hash.slice(1).split('/')
  const item = byId.get(id) ?? scenarios[0]
  const screen = item.screens.find(screen => screen.id === step) ?? item.screens[0]
  const route = screen.route ?? item.route
  const dark = route.startsWith('/so/')
  document.documentElement.dataset.theme = dark ? 'soulidity' : 'animacraft'
  el('brand-title').textContent = dark ? 'Soulidity' : 'Animacraft'
  el('wallet').textContent = screen.wallet ?? item.wallet
  el('basis').textContent = item.basis
  el('scenario').value = item.id
  el('stage').textContent = item.id + ' · ' + screen.label
  el('scene-title').textContent = screen.title
  el('goal').textContent = screen.goal ?? item.goal
  el('scope').textContent = item.check
  const frozen = (screen.build ?? item.build) === 'frozen-c03'
  const candidate = screen.build !== 'history' && item.basis.startsWith('本地候选')
  const port = frozen ? 8980 : candidate ? 8807 : 8806
  el('h5-entry').href = 'http://127.0.0.1:' + port + '/' + (route.startsWith('?') ? '' : '#') + route
  el('h5-entry').textContent = frozen ? '打开冻结 H5 入口 ↗' : candidate ? '打开本地候选入口 ↗' : '打开历史 H5 参照 ↗'
  el('steps').replaceChildren(...item.screens.map(s => {
    const stepLink = link(s.label, hash(item.id,s.id))
    if (s === screen) stepLink.setAttribute('aria-current','step')
    const li = make('li')
    li.append(stepLink)
    return li
  }))
  const layout = make('div', '', screen.art ? 'scene-layout' : '')
  const data = make('div','','stack scene-data')
  if (screen.art) {
    const figure = make('figure','','preview-art')
    const canvas = make('div','','asset')
    const artwork = art[screen.art]
    for (const [i,file] of artwork.files.entries()) {
      const img = make('img')
      img.src = 'assets/' + file
      img.alt = i ? '' : artwork.label
      canvas.append(img)
    }
    figure.append(canvas,make('figcaption',artwork.label,'muted'))
    layout.append(figure)
  }
  const meta = make('dl','','meta')
  for (const [name,value] of screen.rows) {
    const row = make('div')
    row.append(make('dt',name),make('dd',value))
    meta.append(row)
  }
  data.append(meta)
  const alert = make('div','','scene-alert')
  alert.dataset.tone = screen.tone ?? 'info'
  alert.append(make('p',screen.notice))
  data.append(alert)
  const actions = make('div','','row scene-actions')
  for (const {label,to,kind} of screen.actions) {
    if (to) {
      const href = to.includes('/') ? '#' + to : hash(item.id,to)
      actions.append(link(label,href,'h5-button ' + (kind ?? '')))
    } else {
      const btn = make('button',label,'h5-button')
      btn.type='button'
      btn.disabled=true
      actions.append(btn)
    }
  }
  if (screen.evidence) {
    actions.append(link('查看对应实跑截图 ↗','../screens/'+screen.evidence,'h5-button'))
  }
  if (screen.archive) {
    actions.append(link('查看同对象浏览器实跑 ↗','../evidence/'+screen.archive,'h5-button'))
  }
  data.append(actions)
  layout.append(data)
  el('scene').replaceChildren(layout)
}

document.querySelector('.skip').addEventListener('click',event => {
  event.preventDefault()
  el('scene-title').focus()
})

el('scenario').addEventListener('change',event => {
  const item = byId.get(event.target.value)
  location.hash = hash(item.id,item.screens[0].id)
})
window.addEventListener('hashchange', () => {
  render()
  el('scene-title').focus({preventScroll:true})
  if (innerWidth < 741) el('scene-title').scrollIntoView({block:'start'})
})
render()
