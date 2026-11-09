const el = id => document.getElementById(id)
const roleSelect = el('role-select')
const stepSelect = el('step-select')
const steps = el('steps')
const pad = number => String(number).padStart(2, '0')
const fragment = (role, step, origin = '') => '#' + role.id + '/' + step.id + (origin ? '?from=' + origin : '')
const hrefForRoute = (route, launchScene) => '../' + (launchScene ? '?journey=' + launchScene : '') + '#' + route

function make(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function option(value, label) {
  const node = make('option', label)
  node.value = value
  return node
}

function setPager(id, role, step, origin) {
  const link = el(id)
  if (step) {
    link.href = fragment(role, step, origin)
    link.dataset.step = ''
    link.removeAttribute('aria-disabled')
  } else {
    link.removeAttribute('href')
    delete link.dataset.step
    link.setAttribute('aria-disabled', 'true')
  }
}

async function start() {
  const response = await fetch('./catalog.json')
  if (!response.ok) throw new Error('Failed to load catalog')
  const { roles, verification, imageLabels } = await response.json()
  const byRole = new Map(roles.map(role => [role.id, role]))
  roleSelect.replaceChildren(...roles.map(role => option(role.id, role.id.slice(0, 2) + ' · ' + role.name)))
  el('role-count').textContent = roles.length + ' 个角色'
  let focusStep = false
  let role
  let origin = ''

  function render() {
    const [destination, query] = location.hash.slice(1).split('?')
    const [id, stepId] = destination.split('/')
    role = byRole.get(id === '06-reviewer' ? '05-item-author' : id) ?? roles[0]
    const index = Math.max(0, role.steps.findIndex(step => step.id === stepId))
    const step = role.steps[index]
    const from = new URLSearchParams(query).get('from') ?? ''
    const [fromRole, fromStep] = from.split('/')
    const outgoing = byRole.get(fromRole)?.steps.find(item => item.id === fromStep)?.handoffs ?? []
    const arrival = outgoing.find(handoff => handoff.to === role.id)
    origin = arrival ? from : ''
    const onArrival = arrival?.at === step.id
    const arrivalNote = el('arrival')
    arrivalNote.hidden = !arrival
    arrivalNote.textContent = arrival ? '接续 ' + byRole.get(fromRole).name + ' · ' + arrival.note : ''
    roleSelect.value = role.id
    el('role-kicker').textContent = '角色 ' + role.id.slice(0, 2)
    el('role-title').textContent = role.name
    el('goal').textContent = role.goal
    el('verification').textContent = verification
    el('start-wallet').textContent = role.launchScene
      ? '场景起点 · ' + role.startWallet
      : '起点请手动切换 · ' + role.startWallet
    el('role-route').href = hrefForRoute(role.route, role.launchScene)
    const report = el('report')
    report.hidden = !role.report
    if (role.report) report.href = role.report
    else report.removeAttribute('href')

    stepSelect.replaceChildren(...role.steps.map((item, i) => option(item.id, pad(i + 1) + ' · ' + item.title)))
    stepSelect.value = step.id
    steps.replaceChildren(...role.steps.map((item, i) => {
      const link = make('a', '', 'step')
      link.href = fragment(role, item, origin)
      link.dataset.step = ''
      if (item === step) link.setAttribute('aria-current', 'step')
      link.append(make('span', pad(i + 1), 'step-number'), make('span', item.title))
      const li = make('li')
      li.append(link)
      return li
    }))

    el('step-counter').textContent = '步骤 ' + pad(index + 1) + ' / ' + pad(role.steps.length)
    el('scene-title').textContent = step.title
    el('wallet').textContent = (onArrival ? arrival.wallet : null) ?? step.wallet ?? arrival?.wallet ?? role.wallet
    el('action').textContent = step.action
    el('result').textContent = step.result
    const continuedRoute = onArrival ? arrival.route : null
    const productRoute = continuedRoute ?? step.route ?? role.route
    const startScene = index === 0 && !arrival && productRoute === role.route ? role.launchScene : null
    el('step-route').href = hrefForRoute(productRoute, startScene)
    el('route-note').textContent = startScene ? '打开此步将连接 ' + role.startWallet + '。' : continuedRoute ? arrival.note : step.routeNote ?? '沿用当前账本。首次复走可先打开角色起点。'

    const handoffs = step.handoffs ?? []
    el('handoffs-panel').hidden = handoffs.length === 0
    el('handoffs').replaceChildren(...handoffs.map(({ to, at, label, note }) => {
      const target = byRole.get(to)
      const link = make('a', target.id.slice(0, 2) + ' · ' + label + ' →')
      link.href = fragment(target, { id: at }, role.id + '/' + step.id)
      link.dataset.step = ''
      const row = make('p')
      row.append(link, make('span', '　' + note))
      return row
    }))

    const imageLink = el('image-link')
    const image = el('image')
    imageLink.hidden = !step.image
    el('image-empty').hidden = Boolean(step.image)
    el('image-kind').textContent = imageLabels[step.imageKind ?? 'pending']
    el('image-note').textContent = step.imageNote ?? '点图查看原尺寸'
    if (step.image) {
      imageLink.href = step.image
      image.alt = role.name + ' · ' + step.title
      image.src = step.image
    } else {
      imageLink.removeAttribute('href')
      image.removeAttribute('src')
    }
    setPager('previous', role, role.steps[index - 1], origin)
    setPager('next', role, role.steps[index + 1], origin)
    if (focusStep) {
      el('scene-title').focus()
      el('scene-title').scrollIntoView({ block: 'start' })
      focusStep = false
    }
  }

  roleSelect.addEventListener('change', () => {
    const target = byRole.get(roleSelect.value)
    location.hash = fragment(target, target.steps[0])
  })
  stepSelect.addEventListener('change', () => {
    focusStep = true
    location.hash = fragment(role, { id: stepSelect.value }, origin)
  })
  document.addEventListener('click', event => {
    const skip = event.target.closest('.skip')
    if (skip) {
      event.preventDefault()
      el('scene-title').focus()
      return
    }
    const link = event.target.closest('a[data-step]')
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    focusStep = true
    if (link.hash === location.hash) {
      event.preventDefault()
      render()
    }
  })
  window.addEventListener('hashchange', render)
  render()
  el('viewer').hidden = false
}

start().catch(error => {
  el('load-error').hidden = false
  console.error(error)
})
