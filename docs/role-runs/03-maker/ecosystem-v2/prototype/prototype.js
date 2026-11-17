const menu = document.querySelector('#journeys')
const select = document.querySelector('#journey')
const screen = document.querySelector('#screen')
const evidence = {
  'public-release': '../screens/public-release.jpg',
}
const reviewFields = {
  'A02.01/2': [['工程','signal-project'],['导入配置','独立浏览器配置'],['画布','800 × 800'],['素材','Base PNG · Signal PNG'],['规则','Signal requires Base'],['许可','Personal use']],
  'A02.03/2': [['目标','signal-project'],['当前 revision','1'],['预期结果','相同 Draft ID · revision 2']],
  'A06.04/2': [['请求','原发布请求与签名'],['确认状态','交易确认，等待读回 ACTIVE'],['接续条件','实际 Root、版本与承诺可查']],
  'A07.07/1': [['目标改稿','明确所选 Soul 的错版原因'],['该 Pack','MAKER-00101 · V1'],['所打开的 Soul','SOUL-00109 · V2'],['下一步','选择自己的 V1 Soul 或创建兼容 Soul']],
  'A07.08/4': [['试穿','钱包仍持有实例'],['转入成功','实例归当前 Soul 的衣柜'],['收纳与实装','分别读归属与实际槽位'],['错版时','保留原归属，说明准确版本与 Slot']],
  'A08.02/3': [['状态','ARCHIVED'],['追溯','原 Root / 版本 / 内容承诺'],['资金','当前 Cap 可查同 Root Treasury']],
  'A09.01/3': [['标的','当前版本 Maker 控制权'],['状态','PAUSED'],['挂牌前可用余额','0'],['托管','精确 MakerAdminCap'],['报价','读取协议、原作者、卖家实际份额']],
  'A09.02/1': [['挂牌','OPEN'],['签署方','挂牌卖家'],['取消成功','原 Cap 退回原卖家']],
  'A09.02/2': [['允许回收时','归档或协议降级'],['返还收件人','原挂牌卖家']],
  'A09.03/2': [['操作','直接移交'],['当前金库','测试样例须非零'],['待决','目标产品的未提余额政策']],
  'A10.01/1': [['版本与报价','读取挂牌所绑定的 Root / 版本 / 承诺'],['买家','与卖家钱包不同'],['签名前','读取总额及分账']],
  'A10.01/2': [['回执','成交 → 读对象'],['买家','新 MakerAdminCap'],['控制版本','epoch +1'],['生命周期','PAUSED，待新控制者 Resume']],
  'A10.02/1': [['报价已旧','重新读取挂牌状态'],['退出条件','已撤、已成交或本人不得再次买入']],
}
const link = (label, target, className = '') => {
  const node = document.createElement('a')
  node.textContent = label
  node.href = target
  node.className = className
  return node
}
function node(tag, label, className = '') {
  const item = document.createElement(tag)
  item.textContent = label
  item.className = className
  return item
}

for (const [id, title] of cases) {
  const label = id + ' · ' + title
  menu.append(link(label, '#' + id))
  select.add(new Option(label, id))
}
select.addEventListener('change', () => { location.hash = select.value })

function show() {
  const [id, rawStep] = location.hash.slice(1).split('/')
  const [caseId, title, level, setup, checks, flow, ...handoffs] = cases.find(row => row[0] === id) || cases[0]
  const step = Number.isInteger(Number(rawStep)) ? Math.min(Math.max(Number(rawStep), 1), flow.length) : 1
  const [heading, route, action, outcome, screenshot] = flow[step - 1].split('|')
  select.value = caseId
  for (const item of menu.children) {
    if (item.hash === '#' + caseId) item.setAttribute('aria-current','page')
    else item.removeAttribute('aria-current')
  }
  const category = node('p', level, 'category')
  const caseTitle = node('h1', title)
  const pre = node('p', setup, 'setup')
  const flags = node('p', checks, 'checks')
  const steps = node('nav', '', 'steps')
  steps.setAttribute('aria-label','画面顺序')
  flow.forEach((text, index) => {
    const anchor = link(text.split('|')[0], '#' + caseId + '/' + (index + 1))
    if (index === step - 1) anchor.setAttribute('aria-current','step')
    steps.append(anchor)
  })
  const panel = node('article', '', 'panel')
  const actions = node('div', '', 'actions')
  if (step > 1) actions.append(link('上一步', '#' + caseId + '/' + (step - 1), 'secondary'))
  if (step < flow.length) {
    actions.append(link(action + ' →', '#' + caseId + '/' + (step + 1), 'primary'))
  } else {
    actions.append(link('重看这个情境', '#' + caseId, 'secondary'))
    for (const [label, target] of handoffs) actions.append(link(label + ' →', '#' + target, 'primary'))
  }
  panel.append(node('h2', heading), node('p', route, 'route'), node('p', outcome), actions)
  const fields = reviewFields[caseId + '/' + step]
  if (fields) {
    const table = node('dl', '', 'review-fields')
    for (const [label, value] of fields) table.append(node('dt', label), node('dd', value))
    panel.insertBefore(table, actions)
  }
  if (screenshot) {
    const photo = document.createElement('img')
    photo.src = evidence[screenshot] || '../screens/' + (screenshot.startsWith('restart-')
      ? 'pack-restart/' + screenshot.slice('restart-'.length)
      : screenshot) + '.jpg'
    photo.alt = heading + ' · ' + (screenshot.startsWith('original') ? '原版参考' : '浏览器证据')
    const figure = document.createElement('figure')
    figure.append(photo, node('figcaption', screenshot.startsWith('original') ? '原版参考画面' : '浏览器实拍。此处上方按钮用于浏览原型。'))
    panel.append(figure)
  } else {
    panel.append(node('p', '交互说明。画面使用上方对应操作与状态，链上结果待目标环境读回。','note'))
  }
  screen.replaceChildren(category, caseTitle, pre, flags, steps, panel)
  document.title = caseId + ' · ' + title
  if (location.hash) screen.focus({preventScroll:true})
}
window.addEventListener('hashchange',show)
show()
