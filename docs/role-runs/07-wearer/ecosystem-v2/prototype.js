const scenarios = window.wearerScenarios
const view = document.querySelector('#view')

function element(tag, label, className) {
  const node = document.createElement(tag)
  if (label) node.textContent = label
  if (className) node.className = className
  return node
}

function link(label, target, className) {
  const anchor = element('a', label, className)
  anchor.href = target
  return anchor
}

function catalog() {
  const grid = element('ul', '', 'catalog')
  for (const [id, title, rows, kind] of scenarios) {
    const card = element('li', '', 'panel')
    card.append(link(id + ' · ' + title, '#' + id + '/1'), element('p', rows), element('p', kind))
    grid.append(card)
  }
  view.replaceChildren(element('h1', '衣柜、组件权属与装备状态'),
    element('p', '逐屏原型。页面操作切换画面，画面标明实测构建或设计状态。'), grid)
}

function sourceLabel(path) {
  if (path.startsWith('pack-wardrobe/')) return '本轮角色候选实拍 · ccfc45d'
  if (path.startsWith('../round-3-prototypes/')) return '既有设计稿'
  if (path.startsWith('../round-3-screens/')) return '既有第三轮 H5 截图'
  if (path.startsWith('../round-2-replay/')) return '既有第二轮 H5 截图'
  if (path.startsWith('screens/uploaded-handoff/') || path.startsWith('screens/version-pack/')) {
    return '本轮实拍 · ffcd748'
  }
  return '本轮实拍 · 05c0cea'
}

function boundComponent(index) {
  const frame = element('div', '', 'bound')
  const art = element('img')
  art.src = '../../../../dist/assets/oc/oc-look-a.png'
  art.alt = 'Starfarer'
  const description = element('div')
  description.append(element('p', '设计稿 · Soul-bound'), element('h3', 'Signal overlay'))
  const details = element('dl')
  const values = [
    ['绑定 Soul', 'SOUL-DEMO-TINY'],
    ['部位 / 来源', 'Signal · V1'],
    ['当前槽', index === 0 ? '已装备' : '空'],
    ['绑定状态', '仍绑定到原 Soul']
  ]
  for (const [term, value] of values) details.append(element('dt', term), element('dd', value))
  description.append(details)
  frame.append(art, description)
  return frame
}

function scene(scenario, index) {
  const [id, title, rows, kind, setup, steps, handoff] = scenario
  const current = steps[index]
  const base = '#' + id + '/'
  const stepsNav = element('nav', '', 'steps')
  stepsNav.setAttribute('aria-label', '旅程步骤')
  for (const [i, step] of steps.entries()) {
    const item = link(step.title, base + (i + 1))
    if (i === index) item.setAttribute('aria-current', 'step')
    stepsNav.append(item)
  }
  const stage = element('section', '', 'panel stage')
  stage.append(element('h2', current.title), element('p', current.instruction))
  if (current.image) {
    const image = element('img', '', 'evidence')
    image.src = current.image
    image.alt = current.title
    const full = link('', current.image, 'evidence-link')
    full.setAttribute('aria-label', '查看全尺寸画面')
    full.append(image)
    stage.append(full, element('small', sourceLabel(current.image), 'kind'))
  } else if (id === 'W07.01') {
    stage.append(boundComponent(index))
  }
  const actions = element('div', '', 'actions')
  if (index > 0) actions.append(link('上一步', base + index))
  const target = index + 1 < steps.length ? base + (index + 2)
    : handoff ? '#' + handoff + '/1' : '#catalog'
  actions.append(link(current.next, target, 'primary'))
  stage.append(actions)
  view.replaceChildren(link('返回目录', '#catalog'), element('h1', id + ' · ' + title),
    element('p', kind + ' · ' + rows, 'kind'), element('p', setup), stepsNav, stage)
}

function render() {
  const [id, position] = location.hash.slice(1).split('/')
  const scenario = scenarios.find(candidate => candidate[0] === id)
  const index = Number(position || 1) - 1
  if (scenario && scenario[5][index]) scene(scenario, index)
  else catalog()
  window.scrollTo(0, 0)
}

window.addEventListener('hashchange', render)
render()
