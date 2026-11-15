(() => {
  'use strict'
  const scenarios = new Map(window.atlas.map(scenario => [scenario.id, scenario]))
  const el = id => document.getElementById(id)

  function element(tag, value = '', cls = '') {
    const node = document.createElement(tag)
    if (value) node.textContent = value
    if (cls) node.className = cls
    return node
  }
  const href = (id, index = 0) => '#' + id + '/' + (index + 1)
  function link(text, url, cls = '') {
    const anchor = element('a', text, cls)
    anchor.href = url
    return anchor
  }
  function meta(rows) {
    const list = element('dl', '', 'meta')
    for (const [key, value] of rows) {
      const row = element('div')
      row.append(element('dt', key), element('dd', value))
      list.append(row)
    }
    return list
  }
  function panel(...children) {
    const body = element('section', '', 'panel stack')
    body.append(...children)
    return body
  }
  function picture(src, text) {
    const figure = element('figure', '', 'atlas-visual')
    const img = element('img')
    img.src = src
    img.alt = text
    figure.append(img, element('figcaption', text))
    return figure
  }
  function actionButton(text, target, variant = 'primary') {
    const style = variant === 'primary'
      ? 'border-transparent bg-[var(--ui-action)] text-[var(--ui-action-text)]'
      : 'border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text)]'
    const cls = 'ui-button inline-flex items-center justify-center rounded-lg border px-4 py-2.5 text-[13px] font-semibold ' + style
    if (target) return link(text, target, cls)
    const disabled = element('button', text, cls + ' opacity-50')
    disabled.disabled = true
    return disabled
  }

  function render() {
    const [key, number] = location.hash.slice(1).split('/')
    const scenario = scenarios.get(key) || scenarios.values().next().value
    const index = Math.min(scenario.screens.length - 1, Math.max(0, (Number(number) || 1) - 1))
    const screen = scenario.screens[index]
    const target = el('scene')
    document.documentElement.dataset.theme = screen.theme || 'animacraft'
    el('case-select').value = scenario.id
    el('wallet').textContent = screen.actor || scenario.actor
    el('summary').textContent = scenario.goal
    el('provenance').textContent = scenario.provenance
    el('evidence').replaceChildren(...scenario.evidence.map(([caption, src]) => link(caption, src)))
    el('steps').replaceChildren(...scenario.screens.map((step, i) => {
      const item = element('li')
      const jump = link(String(i + 1).padStart(2, '0') + ' · ' + step.title, href(scenario.id, i))
      if (i === index) jump.setAttribute('aria-current', 'step')
      item.append(jump)
      return item
    }))
    const heading = element('div', '', 'section-heading')
    heading.append(
      element('div', scenario.id + ' · ' + scenario.mode + ' · ' + (index + 1) + '/' + scenario.screens.length, 'eyebrow'),
      element('h1', screen.title, 'page-title'),
      element('p', screen.intro, 'page-copy mt-2')
    )
    const actions = element('div', '', 'row atlas-actions')
    for (const [text, destination, variant] of screen.actions) {
      const next = destination === '+' ? href(scenario.id, index + 1) : destination === '-' ? href(scenario.id, index - 1) : destination ? '#' + destination : null
      actions.append(actionButton(text, next, variant))
    }
    const content = element('div', '', screen.art ? 'atlas-details' : 'stack')
    content.append(meta(screen.rows))
    if (screen.art) content.append(picture(screen.art[0], screen.art[1]))
    const outcome = element('div', screen.result, 'atlas-note' + (screen.warning ? ' warning' : ''))
    target.replaceChildren(heading, element('code', screen.route || scenario.route, 'atlas-route'),
      panel(element('span', screen.status, 'atlas-badge'), content, outcome, actions))
    document.title = scenario.id + ' · ' + screen.title + ' · 装备商品'
  }

  const select = el('case-select')
  for (const scenario of scenarios.values()) {
    const option = element('option', scenario.id + ' · ' + scenario.name)
    option.value = scenario.id
    select.append(option)
  }
  select.addEventListener('change', () => {
    location.hash = href(select.value).slice(1)
    el('scene').focus()
  })
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault()
    el('scene').focus()
  })
  window.addEventListener('hashchange', () => {
    render()
    el('scene').focus()
  })
  render()
})()
