import { combos, equipment, packs, player, screens, stories } from './spec.mjs'

const view = document.querySelector('#view')
const assets = '../../../../../dist/assets/layers/'
const escapeHtml = text => String(text).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[char]))
const badge = text => '<span class="badge">' + escapeHtml(text) + '</span>'
const link = (text, hash, primary = false) => '<a class="ui-button ' + (primary ? 'primary' : '') + '" href="#' + escapeHtml(hash) + '">' + escapeHtml(text) + '</a>'
const rows = pairs => '<dl class="meta">' + pairs.map(([title,value]) => '<div><dt>' + escapeHtml(title) + '</dt><dd>' + escapeHtml(value) + '</dd></div>').join('') + '</dl>'
const notice = text => '<div class="notice">' + escapeHtml(text) + '</div>'
const select = (label,options,selected,id) => '<label class="choice">' + escapeHtml(label) + '<select id="' + id + '">' + options.map(([key,name]) =>
  '<option value="' + escapeHtml(key) + '"' + (selected === key ? ' selected' : '') + '>' + escapeHtml(name) + '</option>').join('') + '</select></label>'
const art = (gear = 'b',body = 'b') => {
  const layers = ['base-background','body-' + body,'base-face','base-mouth','base-eye','base-hair','gear-' + gear]
  return '<div class="composition art-frame" role="img" aria-label="TINY man visual fixture">' + layers.map(name => '<img src="' + assets + name + '.png" alt="">').join('') + '</div>'
}
const thumb = gear => '<img class="pack-figure" src="' + assets + 'gear-' + gear + '.png" alt="Expedition Gear style">'
const page = (title,label,content) => '<section class="v4-player-shell"><header class="v4-player-header"><div>' +
  badge(label) + '<h1>' + escapeHtml(title) + '</h1></div></header>' + content + '</section>'
const release = 'MAKER-TINY · V1'
const fixtureSoul = 'SOUL-DEMO-TINY'
const fixtureItem = 'ITEM-GEAR-C'
const fixturePass = 'PASS · OC Owner · PACK-ARCHIVE'
const summary = (kind,s) => {
  if (kind === 'license' || kind === 'access' || kind === 'templates') {
    return rows([['Maker',release],['License','Personal use'],['Wallet',s.id === 'P01.a' && kind !== 'access' ? 'Connect or confirm current wallet' : 'OC Owner'],
      ['Access fee',s.id.startsWith('P03') ? '1.20 demo USDC · illustrative' : 'Check this exact release']])
  }
  if (kind === 'wallet') return rows([['Target release',release],['Preparing wallet','OC Owner'],['Network','Demo wallet · local fixture']])
  if (kind === 'versions') return rows([['Original release',release],['Current comparison','MAKER-TINY · V2 · design fixture'],['Selection','Read old recipe under V1; check V2 access separately']])
  if (['packList','pack','styles','packReview','packReceipt'].includes(kind)) {
    const oneTime = s.id === 'P07.b' ? '0.00 demo USDC · free claim' : s.id === 'P07.c' ? 'Included with Maker' : '4.00 demo USDC · seeded H5 example'
    return thumb('c') + rows([['Release','PACK-ARCHIVE'],['Maker',release],['Part','Gear'],['Style','Expedition Gear C'],
      ['One-time access',oneTime],['Player Complete','Revalidate only when actually used'],
      ...(kind === 'packReceipt' ? [['Wallet Pass',fixturePass],['Applied','No · select explicitly']] : [])])
  }
  if (['walletItems','item','target','loadout'].includes(kind)) {
    return thumb('c') + rows([['Item instance',fixtureItem + ' · visual fixture'],['Source',release],['Target Part','Gear'],['Current check',s.setup],
      ['Independent inventory','Native design fixture; actual Item state must be read from the deployed target']])
  }
  if (kind === 'export') {
    return rows([['Format','800 × 800 PNG + Recipe JSON'],['Output','Same visual fixture and same exact source'],['Complete','Separate confirmation']])
  }
  if (kind === 'quote' || kind === 'storage' || kind === 'issue') {
    const blocked = ['P10.b','P10.c'].includes(s.id)
    return rows([['Release',release],['Storage','0.04 demo USDC'],['Issue','0.06 demo USDC'],['Maker Complete','0.00 demo USDC in TINY V1'],
      ...(s.id === 'P08.b' ? [['Pack A · actually used','1.50 · illustrative'],['Pack B · actually used','2.50 · illustrative'],['Total','4.10 demo USDC · distinct compatible Parts']] : []),
      ...(s.id === 'P09.b' ? [['Pack A · actually used','1.50 · illustrative'],['Owned External Item','Exact instance and lock check; no Pack purchase fee for Item'],['Illustrative total','1.60 demo USDC before any deployment-specific policy']] : []),
      ...(blocked ? [['Current issue',s.setup],['Action','Change selections or recheck the original request']] : []),
      ['Result','Only confirmed phases are charged']])
  }
  if (kind === 'recovery') return rows([['Original request','REQ-PLAYER-FIXTURE'],['Preparing wallet','OC Owner'],['Resume guard',s.guard],['Frozen source',release]])
  if (['result','owned','manage','wardrobeTab','wardrobe'].includes(kind)) {
    return rows([['Soul',fixtureSoul + ' · representative visual fixture'],['Maker',release],['Original cover','Read the original export separately from current equipment'],
      ['Wardrobe',kind === 'wardrobe' ? 'Permanently enabled in this fixture' : 'Check current holder and capability']])
  }
  if (kind === 'source') return rows([['Source',release],['Current evidence',s.setup],['Historic access',s.guard]])
  return rows([['Part','Gear'],['Current base selection','Phantom Scope B'],['Recipe','Changes only on explicit selection'],['Source',release]])
}
function storyboard(hash) {
  const [id, stepValue] = hash.split('/')
  const s = stories.find(story => story.id === id) || stories[0]
  const index = Math.min(Math.max(Number.parseInt(stepValue || '1',10) - 1 || 0,0),s.steps.length - 1)
  const [kind,button] = s.steps[index]
  const [heading,route,body] = screens[kind]
  const next = s.id + '/' + (index === s.steps.length - 1 ? 1 : index + 2)
  const back = s.id + '/' + index
  const listed = s.id === 'P12.b' && index === 0
  const transfer = s.id === 'P12.c'
  const relay = transfer || s.id === 'P05.b'
  const revoked = s.id === 'P09.k'
  const newPaid = ['paidOffer','paidTarget','paidReview','paidReceipt'].includes(kind)
  const packTarget = s.id === 'P07.i' && index >= 3 ? 'Pack Target B · SOUL-00108' : 'Pack Target A · SOUL-00102'
  const handoffRows = newPaid ? [['Pack','Archive Expedition Pack · PACK-ARCHIVE'],['Compatible Maker','MAKER-TINY · V1'],['Price','4.00 demo USDC per Soul'],
    ['Target',kind === 'paidOffer' ? 'This wallet has no compatible Soul' : s.id === 'P07.j' && index === 0 ? 'Unavailable to the current wallet' :
      s.id === 'P07.k' && index === 0 ? 'V2 Soul is unavailable. Choose a V1 Soul.' : packTarget],
    ...(kind === 'paidReceipt' || s.id === 'P07.i' && index === 0 ? [['Pass','PASS-00104 · SOUL-00102']] : [])]
    : revoked && ['wardrobe','item','itemPurchase','buyerWardrobe'].includes(kind) ? [['Item fixture','ITEM-00120 · MAKER-TINY V1 · Gear'],['Admission','Revoked'],
    ['Status',index === 0 ? 'Equipped on SOUL-00104' : index === 6 ? 'Held by OC Owner · new placement blocked' : 'Unequipped · available for sale'],
    ...(kind === 'itemPurchase' ? [['Buyer pays','5.00 demo USDC']] : [])]
    : transfer && kind === 'sellReview' ? [['Soul fixture','SOUL-00104 · MAKER-TINY V1'],['Remove at listing','Gear · PACK-ARCHIVE'],['Pack attachment','Clears at purchase'],['Access pass','Seller wallet'],['Listing fee','0.02 demo USDC']]
    : transfer && kind === 'buyReview' ? [['Soul fixture','SOUL-00104 · MAKER-TINY V1'],['Buyer pays','10.00 demo USDC'],['Delivered','Same Soul, original art and permanent Wardrobe'],['Pack access','Buyer must acquire its own qualification']]
    : relay && kind === 'buyerWardrobe' ? [['Soul fixture','SOUL-00104 · MAKER-TINY V1'],['Current selection','Phantom Scope B · preview'],['Pack target','Only V1 Pack appears'],['New use','Fresh authorization for the current wallet']]
    : relay && ['result','manage','owned','wardrobe','wardrobeTab'].includes(kind) ? [['Soul fixture','SOUL-00104 · MAKER-TINY V1'],['Latest Maker release','V2'],['Current owner',transfer && index >= 7 ? 'Market Buyer' : 'OC Owner'],['Wardrobe','Permanently enabled']]
    : relay && kind === 'source' ? [['V1 Pack','PACK-ARCHIVE · eligible for V1'],['V2 Pack','Different release · absent from the V1 chooser']]
    : null
  const usePack = s.id === 'P06.b' || s.id === 'P10.a' || s.id === 'P08.a' && index >= 2 && index <= 4 ||
    s.id === 'P08.b' && index >= 1 || s.id === 'P09.b' && index >= 3
  view.innerHTML = '<div class="stack">' +
    select('选择旅程', stories.map(story => [story.id,story.id + ' · ' + story.title]), s.id, 'story') +
    page(heading, s.id + ' · ' + (index + 1) + '/' + s.steps.length, '<div class="player-grid">' +
      '<section class="player-canvas stack">' + badge('来源素材 · 视觉样例') + art(usePack || transfer && index < 4 || s.id === 'P05.b' && index < 4 || revoked && index === 0 ? 'c' : 'b') + '</section>' +
      '<section class="player-inspector stack"><h2>' + escapeHtml(s.title) + '</h2>' + badge(s.level + ' · 设计步骤') +
      '<p>' + escapeHtml(body) + '</p>' + '<code>' + escapeHtml(route) + '</code>' +
      (handoffRows ? rows(handoffRows) : summary(kind,s)) + notice(s.guard) +
      '<div class="row">' + (index ? link('上一屏',back) : '') +
      (kind === 'owned' && transfer ? link('Manage','P12.a/3') : '') +
      (kind === 'owned' && !transfer ? '<a class="ui-button" href="' + escapeHtml('http://127.0.0.1:8793/#/so/soul/' + fixtureSoul + (listed ? '/listing' : '/sell')) + '">' + (listed ? 'Manage listing' : 'Sell') + '</a>' : '') +
      (button === 'Download PNG' || button === 'Recipe JSON'
        ? '<button class="primary" id="sample-download">' + escapeHtml(button) + '</button>'
        : link(button,next,true)) +
      '</div></section></div>') +
    '<section class="panel stack"><h2>操作与验收</h2><p><strong>前提</strong> ' + escapeHtml(s.setup) +
      '</p><ol>' + s.steps.map(([key,action],i) => '<li' + (i === index ? ' aria-current="step"' : '') + '>' +
      link(screens[key][0] + ' → ' + action,s.id + '/' + (i + 1)) + '</li>').join('') +
    '</ol><p><strong>预期结果</strong> ' + escapeHtml(s.end) + '</p><p><strong>权限和恢复</strong> ' + escapeHtml(s.guard) + '</p></section></div>'
  document.querySelector('#story').addEventListener('change', event => { location.hash = event.target.value })
  document.querySelector('#sample-download')?.addEventListener('click', async () => {
    let blob
    if (button === 'Recipe JSON') {
      blob = new Blob([JSON.stringify({ type:'design-fixture',maker:'MAKER-TINY',version:1,selections:{body:'b',gear:usePack?'PACK-ARCHIVE':'b'} },null,2)], {type:'application/json'})
    } else {
      const layers = [...document.querySelectorAll('.art-frame img')]
      await Promise.all(layers.map(img => img.decode()))
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 800
      const ctx = canvas.getContext('2d')
      layers.forEach(img => ctx.drawImage(img,0,0,800,800))
      blob = await new Promise(resolve => canvas.toBlob(resolve,'image/png'))
    }
    const download = document.createElement('a')
    download.href = URL.createObjectURL(blob)
    download.download = button === 'Recipe JSON' ? 'design-recipe.json' : 'design-preview.png'
    download.click()
    setTimeout(() => URL.revokeObjectURL(download.href),1000)
    location.hash = next
  })
}
function combination(hash) {
  const [packId,itemId,variant] = hash.split('/')
  const pack = packs.find(entry => entry.id === packId) || packs[0]
  const item = equipment.find(entry => entry.id === itemId) || equipment[0]
  const cell = combos.find(row => row.id === pack.id + '/' + item.id)
  const options = [...pack.detail,...item.detail]
  const active = options.find(([id]) => id === variant)
  const renderPanel = obj => {
    const detail = obj.detail.includes(active) ? active : undefined
    const record = {
      PK04:[['Source','Exact Maker access · OC Owner']],
      PK05:[['Wallet','OC Owner'],['Access','Free claim confirmed']],
      PK06:[['Wallet','OC Owner'],['Original Gear','Phantom Scope B'],['Access','Paid once · 4.00 demo USDC']],
      PK07:[['Selection','Expedition Gear C · Gear']],
      PK11:[['History','Original Pass and selection record'],['Current Complete','Blocked by current access or source proof']],
      EQ03:[['Instance',fixtureItem],['Current lock','This loadout · separate compatible Part in the dual-slot fixture']],
      EQ04:[['Instance',fixtureItem],['Original lock',fixtureSoul + ' · Gear']],
      EQ05:[['Instance',fixtureItem],['Original lock','Another Loadout ID and revision · fixture']],
      EQ06:[['Instance',fixtureItem],['Current custody','Read original listing or custody record']],
      EQ10:[['Instance',fixtureItem],['History','Original slot and Item lock remain visible']],
    }[obj.id]
    return '<section class="panel stack compact">' + badge(obj.id) + '<h3>' + escapeHtml(obj.label) + '</h3>' +
      (obj.id !== 'PK00' && obj.id !== 'EQ00' ? thumb('c') : '') +
      '<p>' + escapeHtml(detail?.[1] || obj.status) + '</p>' +
      (record ? rows(record) : '') +
      link(detail ? '查看该分支旅程' : obj.action, detail?.[2] || obj.story,true) +
      '<div class="row">' + obj.detail.map(([id]) => link(id,cell.id + '/' + id)).join('') + '</div></section>'
  }
  const packSelected = ['PK07','PK08'].includes(pack.id)
  const activeItem = item.id === 'EQ03'
  const charge = packSelected ? (pack.id === 'PK07' ? 'Include the actual Pack line once per release' : 'Blocked until quote or selection is repaired')
    : 'No Pack Complete fee in the current valid selection'
  view.innerHTML = '<div class="stack"><section class="panel row">' +
    select('Pack 状态',packs.map(p => [p.id,p.id + ' · ' + p.label]),pack.id,'pack') +
    select('Item 状态',equipment.map(e => [e.id,e.id + ' · ' + e.label]),item.id,'item') + '</section>' +
    page('TINY man · Player',cell.id + ' · 组合设计稿','<div class="player-grid"><section class="player-canvas stack">' +
      badge('来源素材 · 视觉样例') + art(packSelected || activeItem ? 'c' : 'b',packSelected && activeItem ? 'c' : 'b') +
      rows([['Maker reference',release],['Target fixture',packSelected && activeItem ? 'Dual-slot design · Pack in Gear, independent Item in a separate Part' : 'Illustrative · verify actual compatible Parts'],['H5 entry',player]]) +
      '</section><section class="player-inspector stack"><h2>Expansion Packs &amp; Wallet Items</h2>' +
      '<div class="prose-grid">' + renderPanel(pack) + renderPanel(item) + '</div>' +
      notice(cell.samePart) + rows([['Complete',charge],['Evidence',cell.evidence]]) +
      (packSelected && activeItem ? link('组合报价与锁的旅程','P09.b',true) : '') + '</section></div>') + '</div>'
  const change = () => { location.hash = document.querySelector('#pack').value + '/' + document.querySelector('#item').value }
  document.querySelector('#pack').addEventListener('change',change)
  document.querySelector('#item').addEventListener('change',change)
}
function render() {
  const hash = location.hash.slice(1)
  if (hash.startsWith('PK')) combination(hash)
  else storyboard(hash || 'P02.a')
}
window.addEventListener('hashchange',render)
render()
