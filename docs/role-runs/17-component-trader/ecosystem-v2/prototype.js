/* Design-only renderer. Screen navigation works with a local file and a URL hash. */
const screenNames = {
  entry: '进入对象', inspect: '查看实例', source: '查看准确来源', policy: '登记策略',
  qualification: '核验资格', recipient: '核对接收钱包', lock: '查看锁与退出',
  proof: '校验证据', quote: '交易审核', sign: '钱包确认', receipt: '读回原请求',
  holdings: '按钱包读回', use: '使用结果', history: '查原历史', stale: '重审最新状态',
  wrongWallet: '准备钱包不符', recovery: '查询或恢复原请求', blocked: '当前动作受限',
  wardrobe: '衣柜与目标槽', style: '选择款式', fulfillment: '核对履约范围', order: '读取独立订单', reauthorize: '重新审核原意图'
}
const forward = {
  entry: '打开本路径', inspect: '继续核对', source: '核对已发布来源', policy: '预检策略',
  qualification: '读取当前资格', recipient: '核对目标钱包', lock: '核对当前占用',
  proof: '核对原 Soul 证明', quote: '继续到钱包审核', sign: '确认本步', receipt: '打开同一对象',
  holdings: '打开使用入口', use: '查看后继旅程', history: '查看后继旅程', stale: '返回重新审核',
  wrongWallet: '回准备钱包查请求', recovery: '查询原交易', reauthorize: '重审后继续原请求', fulfillment: '读取订单状态', order: '查看原订单记录'
}
const blockerScreens = new Set(['blocked', 'stale', 'wrongWallet', 'recovery'])
const art = {
  'item-base': ['body-b.png', 'Arctic Vanguard B'],
  'item-external': ['signal-amber.png', 'Amber Signal Gear'],
  'physical-base': ['body-b.png', 'Arctic Vanguard B'],
  'physical-pack': ['gear-c.png', 'Expedition Gear C']
}
const get = id => document.getElementById(id)

function node(tag, value, style) {
  const el = document.createElement(tag)
  if (value) el.textContent = value
  if (style) el.className = style
  return el
}

function selectOptions(select, entries, value) {
  select.replaceChildren(...entries.map(([id, label]) => {
    const option = node('option', label)
    option.value = id
    return option
  }))
  select.value = value
}

function rows(items) {
  const dl = node('dl', '', 'meta')
  for (const [key, value] of items) {
    const row = node('div')
    row.append(node('dt', key), node('dd', value))
    dl.append(row)
  }
  return dl
}

function notice(text, warning = false) {
  return node('div', text, 'notice' + (warning ? ' warning' : ''))
}

function fields(path, screen) {
  const form = node('div', '', 'fields')
  const field = (label, value) => {
    const control = node('label', label)
    const input = node('input')
    input.readOnly = true
    input.value = value
    control.append(input)
    form.append(control)
  }
  if (screen === 'policy') {
    const mode = path.mode || (path.id.startsWith('H02') ? 'PAID_PURCHASE / NONE' : 'FREE_CLAIM / NONE')
    const price = mode.startsWith('PAID') ? '8.00 · 演示币种' : '0'
    field('策略模式 · 样例', mode)
    field('发行价 · 样例', path.variant?.id === 'invalid-terms' ? '8.00 · 模式不符' : price)
    field('发行上限 · 样例', '50')
    field('是否可转让 · 样例', '允许')
  }
  if (screen === 'recipient') field('收件钱包 · 样例', 'OC Owner · 0xa1…a1')
  if (screen === 'proof') {
    const lacksBinding = path.id === 'H05.03' && path.variant?.id === 'screenshot'
    field('Canonical Soul · 样例', lacksBinding ? '待核验' : 'SOUL-00109')
    field('Complete / Output · 样例', lacksBinding ? '仅有图片或回执' : 'COMPLETE-009 / OUTPUT-009')
  }
  return form
}

function body(path, screen) {
  const condition = path.variant?.reason || path.gate
  const resolution = path.variant?.recover || path.recover
  const summary = {
    entry: [['站内入口', path.entry], ['目标', path.title]],
    inspect: [['实例 / 策略', path.object], ['当前状态与可操作条件', condition]],
    source: [['精确目标', path.object], ['来源、发布与当前准入', condition]],
    qualification: [['目标与选择', path.object], ['资格核对', condition], ['业务金额', path.fee]],
    policy: [['目标 Style', path.object], ['策略校验', condition], ['费用范围', path.fee]],
    recipient: [['交付对象', path.object], ['接收条件', condition]],
    lock: [['目标对象', path.object], ['锁定 / 托管', condition], ['可用退出', resolution]],
    proof: [['目标策略', path.object], ['原证明与当前 epoch', condition]],
    quote: [['签名钱包', path.wallet], ['对象与规则', path.object], ['当前门禁', condition], ['费用 / 分账', path.fee], ['确认后的交付', path.result]],
    sign: [['当前钱包', path.wallet], ['交易范围', path.object], ['交易费用', path.fee], ['确认后', path.result]],
    receipt: [['样例结果', path.result], ['对象', path.object], ['用原凭证核对', resolution]],
    holdings: [['钱包', path.wallet], ['对照对象', path.object], ['持有 / 出仓读回', path.result]],
    wardrobe: [['当前钱包', path.wallet]],
    style: [['本次对象', path.object]],
    use: [['本次对象', path.object], ['实际使用目标', path.result], ['权利条件', condition]],
    history: [['原对象', path.object], ['原记录与终态', path.result], ['查询入口', resolution]],
    stale: [['阻断原因', condition], ['当前应做', resolution]],
    wrongWallet: [['准备钱包', path.wallet], ['阻断原因', condition], ['正确接续', resolution]],
    recovery: [['准备钱包与原请求', path.wallet], ['可恢复状态', condition], ['恢复动作', resolution]],
    blocked: [['阻断原因', condition], ['仍可完成的结果', path.result], ['下一步', resolution]],
    fulfillment: [['链上对象', path.object], ['订单条件', condition], ['链外费用 / 条款', path.fee]],
    order: [['当前服务', condition], ['独立订单终态', path.result], ['异常或售后', resolution]],
    reauthorize: [['原准备钱包', path.wallet], ['重审对象', path.object], ['当前费用 / 报价', path.fee], ['前提', '确认此前未成功扣款或交付，再按当前资格签署。']]
  }
  const part = document.createDocumentFragment()
  const inputs = fields(path, screen)
  if (inputs.childElementCount) part.append(inputs)
  part.append(rows([...summary[screen], ...(path.view?.[screen]?.rows || [])]))
  if (path.sample && ['receipt','holdings','use','history'].includes(screen)) {
    part.append(notice(path.sample.join(' · ')))
  }
  if (blockerScreens.has(screen)) part.append(notice(resolution, true))
  if (screen === 'sign') part.append(notice('本页显示审核字段。确认按钮只进入样例读回。'))
  return part
}

function href(path, screen) { return '#' + path.id + '/' + screen }

function link(text, target, style = '') {
  const el = node('a', text, style)
  el.href = target
  return el
}

function hero(path, screen) {
  const show = ['entry', 'inspect', 'source', 'policy', 'holdings', 'wardrobe', 'style', 'use'].includes(screen)
  if (!show) return null
  const img = node('img')
  const [file, alt] = screen === 'use' && path.scene.startsWith('item') && !path.assetLabel
    ? ['oc-look-a.png', 'TINY Starfarer 原始立绘']
    : art[path.scene]
  img.src = 'assets/' + file
  img.alt = path.assetLabel || alt
  const content = node('div')
  content.append(node('h2', path.object), node('p', '原 H5 素材 · ' + img.alt + '。实例与链上状态见本页标记。'))
  const box = node('div', '', 'hero')
  box.append(img, content)
  return box
}

function render(focus = false) {
  const [id, requested, condition] = location.hash.slice(1).split('/')
  const path = paths.find(row => row.id === id) || paths.find(row => row.id === 'M16.01')
  const variant = path.variants?.find(row => row.id === condition)
  const data = { ...path, variant }
  const canReauthorize = ['cancelled','declined','failed','unsigned'].includes(variant?.id)
  const allowedScreens = path.scenes.filter(s => s !== 'reauthorize' || canReauthorize)
  const screen = requested === 'reauthorize' && !canReauthorize && path.scenes.includes('reauthorize')
    ? 'recovery'
    : allowedScreens.includes(requested) ? requested : allowedScreens[0]
  const index = path.scenes.indexOf(screen)
  const group = path.id.split('.')[0]
  let next = path.scenes[index + 1]
  if (screen === 'recovery' && next === 'reauthorize') {
    next = variant?.id === 'pending' ? null : canReauthorize ? 'reauthorize' : 'receipt'
  }
  const previous = allowedScreens[allowedScreens.indexOf(screen) - 1]
  const target = s => href(path, s) + (variant ? '/' + variant.id : '')
  selectOptions(get('group-select'), Object.entries(groups).map(([key, name]) => [key, key + ' · ' + name]), group)
  selectOptions(get('path-select'), paths.filter(row => row.id.startsWith(group + '.')).map(row => [row.id, row.id + ' · ' + row.title]), path.id)
  selectOptions(get('step-select'), allowedScreens.map((s, i) => [s, (i + 1) + ' · ' + screenNames[s]]), screen)
  get('wallet-name').textContent = path.wallet
  get('brand-name').textContent = path.entry.includes('Animacraft') ? 'Animacraft' : 'Soulidity'
  get('trail').textContent = path.entry
  get('screen-title').textContent = screen === 'quote' && path.verb ? '审核 · ' + path.verb : screenNames[screen]
  get('screen-intro').textContent = path.title
  get('status-line').replaceChildren(node('span', source[path.basis], 'tag source'), node('span', '目标画面', 'tag'), node('span', (index + 1) + ' / ' + path.scenes.length, 'tag'))
  if (blockerScreens.has(screen)) get('status-line').append(node('span', '需处理后继续', 'tag alert'))
  get('visual').replaceChildren(...[hero(path, screen)].filter(Boolean))
  get('screen-data').replaceChildren(body(data, screen))

  const actions = get('screen-actions')
  actions.replaceChildren()
  if (previous) actions.append(link('返回 · ' + screenNames[previous], target(previous), 'button'))
  if (next) {
    let label = screen === 'sign' && path.verb ? '确认 · ' + path.verb : forward[screen] || '继续查看'
    if (screen === 'recovery' && next === 'reauthorize') label = '重新核对原意图'
    if (screen === 'quote' && next === 'recovery') label = '打开已保存请求'
    if (path.basis.startsWith('h5')) {
      if (screen === 'quote' && path.verb === 'Buy Component') label = 'Prepare purchase request'
      if (screen === 'sign') label = 'Approve and continue'
      if (screen === 'receipt' && next === 'holdings') label = 'My Souls → Components'
    }
    actions.append(link((path.view?.[screen]?.action || label) + ' → ' + screenNames[next], target(next), 'button ' + (screen === 'sign' ? 'trade' : 'primary')))
  }
  if (screen === 'blocked') {
    const unavailable = node('button', path.verb || '提交当前动作', 'button')
    unavailable.disabled = true
    actions.append(unavailable)
  }
  if (screen === 'recovery' && variant?.id === 'pending') {
    actions.append(link('查询同一个请求 → 继续等待', target('recovery'), 'button primary'))
  }
  const nextPath = paths.find(row => row.id === path.next)
  if (!next && nextPath && variant?.id !== 'pending') actions.append(link('接续 ' + nextPath.id + ' · ' + nextPath.title, href(nextPath, path.nextScreen || nextPath.scenes[0]), 'button primary'))
  if (!next) actions.append(link('回本情境起点', href(path, path.scenes[0]), 'button'))

  get('path-title').textContent = path.id + ' · ' + path.title
  if (variant) get('path-title').append(node('small', ' · ' + path.id + '/' + variant.id))
  get('path-data').replaceChildren(...rows([['前提', path.gate], ['费用与权限', path.fee], ['可验收结果', path.result], ['反向 / 恢复', path.recover]]).children)
  const crossLinks = get('cross-links')
  crossLinks.replaceChildren()
  if (path.variants && !['entry','quote','sign','receipt','holdings'].includes(screen)) {
    const picker = node('label', '对照条件')
    const select = node('select')
    selectOptions(select, [['', '共同门禁'], ...path.variants.map(row => [row.id, row.label])], condition || '')
    select.addEventListener('change', () => { location.hash = href(path, screen) + (select.value ? '/' + select.value : '') })
    picker.append(select)
    crossLinks.append(picker)
  }
  if (path.id.startsWith('M')) {
    crossLinks.append(link('打开已发布 H5 角色入口', 'https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#17-component-trader'))
  }
  const evidence = get('native-evidence')
  const capture = path.view?.[screen]?.evidence || path.evidence
  evidence.hidden = !capture
  if (capture) {
    const src = 'screens/' + capture
    get('native-link').href = src
    get('native-image').src = src
  } else {
    get('native-image').removeAttribute('src')
  }
  get('group-select').onchange = event => {
    const first = paths.find(row => row.id.startsWith(event.target.value + '.'))
    location.hash = href(first, first.scenes[0])
  }
  get('path-select').onchange = event => {
    const chosen = paths.find(row => row.id === event.target.value)
    location.hash = href(chosen, chosen.scenes[0])
  }
  get('step-select').onchange = event => { location.hash = target(event.target.value) }
  if (focus) {
    get('screen-title').focus({ preventScroll: true })
    get('product-screen').scrollIntoView({ block: 'start' })
  }
}

window.addEventListener('hashchange', () => render(true))
render()
