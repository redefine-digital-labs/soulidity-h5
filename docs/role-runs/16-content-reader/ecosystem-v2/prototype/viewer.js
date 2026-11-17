'use strict'

const el = id => document.getElementById(id)
const idFor = (trip, index) => '#' + trip.id + '/' + (index + 1)
const byId = new Map(trips.map(trip => [trip.id, trip]))

function link(label, href) {
  const item = document.createElement('a')
  item.href = href
  item.textContent = label
  return item
}

function actionFor(label, destination) {
  if (destination !== 'stay') {
    return link(label, '#' + destination)
  }
  const item = document.createElement('button')
  item.type = 'button'
  item.textContent = label
  item.addEventListener('click', () => el('result').focus())
  return item
}

function render() {
  const [id, number] = location.hash.slice(1).split('/')
  const trip = byId.get(id) ?? byId.get('C07.01')
  const stepNumber = Number.parseInt(number, 10) || 1
  const index = Math.max(0, Math.min(stepNumber - 1, trip.steps.length - 1))
  const current = trip.steps[index]
  const [file, title, source] = screens[current.screen]
  const path = '../screens/' + file
  const entry = trip.entry.replace(/^#/, '')
  el('journey').value = trip.id
  el('title').textContent = trip.id + ' · ' + trip.title
  el('context').textContent = trip.context
  el('entry').textContent = '实际站内路由 ' + entry + ' ↗'
  el('entry').href = new URL('/#' + entry, trip.origin || setup).href
  el('h5-start').href = trip.origin
    ? new URL('/journeys/index.html#16-content-reader', trip.origin).href
    : setup
  el('screen-title').textContent = (index + 1) + ' / ' + trip.steps.length + ' · ' + title
  el('evidence').textContent = source
  el('screen').alt = title + '。' + source
  el('screen').src = path
  el('image-link').href = path
  el('action').textContent = current.action
  el('result').textContent = current.result
  el('acceptance').textContent = trip.acceptance
  el('steps').replaceChildren(...trip.steps.map((scene, i) => {
    const item = link(String(i + 1) + ' · ' + screens[scene.screen][1], idFor(trip, i))
    if (i === index) item.setAttribute('aria-current', 'step')
    return item
  }))
  const actions = current.branches.map(([label, destination]) => actionFor(label, destination))
  if (current.next && index + 1 < trip.steps.length) {
    actions.unshift(link(current.next + ' →', idFor(trip, index + 1)))
  }
  if (index > 0) actions.push(link('← 上一步', idFor(trip, index - 1)))
  el('actions').replaceChildren(...actions)
}

for (const trip of trips) {
  const option = document.createElement('option')
  option.value = trip.id
  option.textContent = trip.id + ' · ' + trip.title
  el('journey').append(option)
}
el('journey').addEventListener('change', event => {
  location.hash = event.target.value + '/1'
})
window.addEventListener('hashchange', render)
render()
