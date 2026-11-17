const main = document.querySelector('#main')
const wallet = document.querySelector('#wallet')
const art = '../../../../dist/assets/oc/'
const byId = new Map(cases.map(scenario => [scenario.id, scenario]))

function element(tag, value, className) {
  const node = document.createElement(tag)
  if (value) node.textContent = value
  if (className) node.className = className
  return node
}

function link(label, href, className) {
  const node = element('a', label, className)
  node.href = href
  return node
}

function renderDirectory() {
  wallet.textContent = ''
  main.append(element('h1', 'Soul 买家、受赠与接管'),
    element('p', '交互原型按情境切换画面。钱包与回执为示例。'))
  const grid = element('ul', '', 'case-grid')
  for (const scenario of cases) {
    const card = element('li', '', 'case-card')
    card.append(link(scenario.id + ' · ' + scenario.name, '#' + scenario.id + '/1'),
      element('p', scenario.scope))
    grid.append(card)
  }
  main.append(grid)
}

function renderScreen(scenario, index) {
  const [title, role, text, facts, actions] = scenario.steps[index]
  wallet.textContent = role || ''
  const sequence = element('ol', '', 'steps')
  sequence.setAttribute('aria-label', '旅程步骤')
  scenario.steps.forEach(([label], i) => {
    const item = element('li')
    const step = link(label, '#' + scenario.id + '/' + (i + 1))
    if (i === index) step.setAttribute('aria-current', 'step')
    item.append(step)
    sequence.append(item)
  })
  main.append(link('← 情境目录', '#cases', 'crumb'), element('p', scenario.id + ' · ' + scenario.scope, 'muted'), sequence)
  const layout = element('div', '', 'screen')
  const sheet = element('section', '', 'sheet')
  sheet.append(element('h1', title), element('p', text))
  if (facts.length) {
    const list = element('dl', '', 'facts')
    for (const [label, value] of facts) {
      const row = element('div')
      row.append(element('dt', label), element('dd', value))
      list.append(row)
    }
    sheet.append(list)
  }
  const controls = element('ul', '', 'actions')
  for (const [label, target] of actions) {
    const item = element('li')
    const href = typeof target === 'number' ? '#' + scenario.id + '/' + target : '#' + target
    item.append(link(label, href, 'step-action'))
    controls.append(item)
  }
  sheet.append(controls)
  layout.append(sheet)
  if (scenario.art) {
    const image = element('img')
    image.src = art + scenario.art
    image.alt = '原 H5 角色封面'
    layout.append(image)
  }
  main.append(layout)
}

function render() {
  const [id, step] = location.hash.slice(1).split('/')
  const scenario = byId.get(id)
  const index = Number(step || 1) - 1
  main.replaceChildren()
  if (scenario && scenario.steps[index]) renderScreen(scenario, index)
  else renderDirectory()
}

addEventListener('hashchange', () => {
  render()
  window.scrollTo(0, 0)
  main.focus({ preventScroll:true })
})
render()
