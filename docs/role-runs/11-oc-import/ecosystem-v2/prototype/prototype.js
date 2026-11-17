import { scenes } from './scenes.js'

const main = document.querySelector('#screen')
const relative = path => new URL(path, location.href)
const cover = '../../../../../dist/assets/oc/oc-wayfinder.png'

function node(tag, text = '', className = '') {
  const element = document.createElement(tag)
  if (text) element.textContent = text
  if (className) element.className = className
  return element
}

function link(label, destination, primary = false) {
  const anchor = node('a', label, 'ui-button rounded-lg border px-3 py-2 ' +
    (primary ? 'bg-[var(--ui-action)] text-[var(--ui-action-text)]' : 'border-border text-foreground'))
  anchor.href = scenes[destination] ? '#' + destination : relative(destination)
  if (label.startsWith('下载')) anchor.download = ''
  return anchor
}

function facts(rows) {
  const list = node('dl', '', 'meta')
  for (const [label, value] of rows ?? []) {
    const row = node('div')
    row.append(node('dt', label), node('dd', value))
    list.append(row)
  }
  return list
}

function render() {
  const id = location.hash.slice(1) || 'start'
  const scene = scenes[id] || scenes.start
  const picker = node('label', '跳到情境', 'field jump')
  const select = node('select')
  for (const [key, item] of Object.entries(scenes)) {
    const option = node('option', item.id + ' · ' + item.title)
    option.value = key
    select.append(option)
  }
  select.value = scenes[id] ? id : 'start'
  select.addEventListener('change', () => { location.hash = select.value })
  picker.append(select)

  const status = node('p', scene.id + ' · ' + scene.basis, 'eyebrow')
  const title = node('h1', scene.title)
  const panel = node('section', '', 'panel stack')
  if (scene.body) panel.append(node('p', scene.body, 'notice'))
  if (scene.cover) {
    const img = node('img', '', 'cover')
    img.alt = '示例封面，沿用原版 Wayfinder 素材'
    img.src = relative(cover)
    panel.append(img)
  }
  panel.append(facts(scene.rows))
  if (scene.content) {
    for (const [label, file] of [['Soul Character', 'soul.md'], ['Founding Memory', 'memory.md']]) {
      const details = node('details', '', 'preview-detail')
      const text = node('pre', '正在读取示例文件')
      details.append(node('summary', label), text)
      panel.append(details)
      fetch(relative('../../fixtures/' + file)).then(response => {
        if (!response.ok) throw new Error('fixture unavailable')
        return response.text()
      }).then(value => { text.textContent = value }).catch(() => { text.textContent = '示例文件暂不可读' })
    }
  }
  const actions = node('div', '', 'row form-actions')
  scene.actions.forEach(([label, destination], index) => actions.append(link(label, destination, index === 0 && !scene.disabled)))
  if (scene.disabled) {
    const disabled = node('button', scene.disabled, 'ui-button rounded-lg border border-border px-3 py-2 opacity-50')
    disabled.disabled = true
    actions.prepend(disabled)
  }
  panel.append(actions)
  if (scene.evidence) {
    const evidence = node('details', '', 'evidence')
    const img = node('img')
    img.alt = scene.evidenceLabel ?? '05c0cea 真实 H5 截图'
    img.src = relative(scene.evidence)
    evidence.append(node('summary', '展开真实 H5 画面'), img)
    panel.append(evidence)
  }
  main.replaceChildren(picker, status, title, panel)
  document.title = '11 · ' + scene.title
  if (location.hash) main.focus()
}
window.addEventListener('hashchange', render)
render()
