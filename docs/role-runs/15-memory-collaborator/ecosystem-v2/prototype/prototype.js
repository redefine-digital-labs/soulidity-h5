const caseSelect = document.getElementById('case-select')
const scene = document.getElementById('scene')
const steps = document.getElementById('steps')
const drafts = new Map()
const memoryLink = 'http://127.0.0.1:8915/#' + MEMORY_ROUTE
const options = [
  ['approve', 'Approve and confirm'],
  ['decline', 'Decline signature'],
  ['unknown', 'Sign · result unknown'],
  ['failure', 'Simulate confirmed failure'],
]
const scriptedOutcomes = { 'C05.02': 'decline', 'C05.03': 'unknown', 'C05.04': 'failure' }
const outcomeTitle = {
  cancel: 'Review cancelled', decline: 'Signature declined',
  unknown: 'Result unknown', failure: 'Confirmed failure',
}
const statusInfo = {
  cancel: '原请求保留。恢复前先核对原准备钱包。',
  decline: '未确认本次写入。用原钱包打开 Saved requests。',
  unknown: '保留原签名引用。先查询原交易，再核对确认结果。',
  failure: '原尝试无成功回执。检查当前权限，再重审或结束请求。',
}

function element(tag, text='', classes='') {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (classes) node.className = classes
  return node
}
function fragment(caseId, index, outcome) {
  return '#' + caseId + '/' + (index+1) + (outcome ? '/' + outcome : '')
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
function action(label, callback, primary=false) {
  const classes = 'ui-button inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold border ' +
    (primary ? 'border-transparent bg-[var(--ui-action)] text-[var(--ui-action-text)]' : 'border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text)]')
  const button = element('button', label, classes)
  button.type = 'button'
  button.addEventListener('click', callback)
  return button
}
function field(labelText, input) {
  const label = element('label', '', 'field')
  label.append(element('span', labelText), input)
  return label
}
function check(labelText, checked) {
  const input = element('input')
  input.type = 'checkbox'
  input.checked = checked
  input.disabled = true
  const label = element('label', '', 'check')
  label.append(input, document.createTextNode(labelText))
  return label
}
function notice(message) {
  return element('p', message, 'notice rounded-[10px] px-4 py-3 text-sm border bg-purple/10 border-purple/30')
}
function showHistory(text, label) {
  const detail = element('details', '', 'preview-detail')
  detail.open = true
  detail.append(element('summary', label || 'Memory 1 · 原正文样例'), element('pre', text))
  return detail
}
function updateHash(id,index,outcome) {
  window.location.hash = fragment(id,index,outcome)
}
function render() {
  const [id, position, outcome] = location.hash.slice(1).split('/')
  const journey = casebook.find(entry=>entry.id===id) || casebook[0]
  const index = Math.max(0, Math.min(journey.steps.length-1, (Number(position)||1)-1))
  const current = journey.steps[index]
  const next = () => {
    const input = scene.querySelector('textarea')
    if (input) drafts.set(journey.id,input.value.trim())
    if (current.target) {
      const [targetId,targetIndex] = current.target
      if (input) drafts.set(targetId,input.value.trim())
      updateHash(targetId,targetIndex)
    } else {
      updateHash(journey.id,Math.min(index+1,journey.steps.length-1))
    }
  }
  const isCreated = journey.id === 'C03.07'
  document.getElementById('object-name').textContent = isCreated ? CREATED_NAME : 'TINY Wayfinder'
  document.getElementById('object-id').textContent = isCreated ? CREATED_ID : 'SOUL-WAYFINDER'
  document.querySelector('#object img').alt = isCreated ? CREATED_NAME + ' 提交的封面' : 'TINY Wayfinder 原封面'
  caseSelect.value = journey.id
  document.getElementById('wallet').textContent = current.wallet
  document.getElementById('basis').textContent = journey.basis
  document.getElementById('route').textContent = journey.route
  document.getElementById('acceptance').textContent = '验收 · ' + journey.acceptance
  steps.replaceChildren(...journey.steps.map((item,i) => {
    const link = element('a', (i+1) + ' · ' + item.title)
    link.href = fragment(journey.id,i)
    if (i===index) link.setAttribute('aria-current','step')
    return link
  }))
  const selected = steps.querySelector('[aria-current]')
  if (selected.offsetLeft+selected.offsetWidth>steps.scrollLeft+steps.clientWidth || selected.offsetLeft<steps.scrollLeft) {
    steps.scrollLeft = selected.offsetLeft - steps.offsetLeft
  }
  const eyebrow = element('p', journey.id + ' · 步骤 ' + (index+1) + '/' + journey.steps.length, 'eyebrow')
  const title = element('h1', outcomeTitle[outcome] || current.title)
  title.id = 'scene-title'
  scene.replaceChildren(eyebrow,title,notice(statusInfo[outcome] || current.message))
  if (outcomeTitle[outcome]) {
    scene.append(meta([['状态',outcomeTitle[outcome]],['钱包',current.wallet],['请求','原请求 / 原对象']]))
    const controls = element('div','','row')
    controls.append(action('Return to original page',()=>updateHash(journey.id,Math.max(0,index-1))))
    if (outcome==='unknown') {
      controls.append(action('Query original transaction',()=>{
        if (journey.id === 'C03.07' && current.title === 'Append memory') {
          next()
        } else if (current.title==='Append memory' && current.wallet===COLLABORATOR) {
          if (drafts.has(journey.id)) drafts.set('C05.03',drafts.get(journey.id))
          updateHash('C05.03',2)
        }
        else scene.querySelector('.notice').textContent = '设计样例 · 保留未知状态，等待同一钱包或客户端读回原交易。'
      },true))
    } else {
      controls.append(action('Resume original request',()=>updateHash(journey.id,index),true))
    }
    scene.append(controls)
    return
  }
  scene.append(meta(current.rows))
  if (current.scope) {
    const options = element('div','','fields two')
    options.append(check('Memory',current.scope.includes(READ)),check('Append Memory',current.scope.includes(WRITE)))
    scene.append(options)
  }
  if (current.draft) {
    const input = element('textarea')
    input.value = drafts.get(journey.id) || current.draft
    scene.append(field('New memory · 示例正文',input))
  }
  if (current.preview) {
    const text = drafts.get(journey.id) || current.preview
    if (current.view==='history') scene.append(showHistory(text,current.versionLabel))
    else {
      const preview = element('details','','preview-detail')
      preview.open = true
      preview.append(element('summary','Memory to append'),element('pre',text))
      scene.append(preview)
    }
  }
  const controls = element('div','','row form-actions')
  if (index>0) controls.append(action('上一步',()=>updateHash(journey.id,index-1)))
  if (current.copy) {
    controls.append(action('Copy Memory link',async ()=>{
      const status = scene.querySelector('.notice')
      try {
        await navigator.clipboard.writeText(memoryLink)
        status.textContent = '已复制同一 Soul 的 Memory 路由。请使用获授的钱包和同一演示账本。'
      } catch {
        status.textContent = memoryLink
      }
    }))
  }
  if (current.outcomes) {
    const select = element('select')
    for (const [value,label] of options) {
      const option = element('option',label)
      option.value = value
      select.append(option)
    }
    const scripted = index===0 ? scriptedOutcomes[journey.id] : undefined
    select.value = scripted || 'approve'
    scene.append(field('Simulated wallet response',select))
    controls.append(action('Cancel review',()=>{
      if (journey.id==='C05.02' && index===0) next()
      else updateHash(journey.id,index,'cancel')
    }))
    controls.append(action(current.next,()=>{
      if (select.value===scripted || select.value==='approve' && !scripted) next()
      else if (select.value==='approve') {
        if (drafts.has(journey.id)) drafts.set('C05.01',drafts.get(journey.id))
        updateHash('C05.01',2)
      }
      else updateHash(journey.id,index,select.value)
    },true))
  } else if (current.next) {
    const advance = action(current.next,next,true)
    const draft = scene.querySelector('textarea')
    if (draft) draft.addEventListener('input',()=>{advance.disabled=!draft.value.trim()})
    controls.append(advance)
  } else {
    controls.append(action('回到本情境起点',()=>updateHash(journey.id,0)))
  }
  scene.append(controls)
}
for (const journey of casebook) {
  const option = element('option',journey.id+' · '+journey.title)
  option.value = journey.id
  caseSelect.append(option)
}
caseSelect.addEventListener('change',()=>updateHash(caseSelect.value,0))
window.addEventListener('hashchange',render)
render()
