import assert from 'node:assert/strict'
import { readFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

// Render detached copies of browser captures. No application scripts or wallet calls run here.
const dir = dirname(fileURLToPath(import.meta.url))
const output = join(dir,'prototypes')
const tmp = process.env.ROLE12_TMP ?? '/tmp/soulidity-role12'
const base = new URL(process.env.PREVIEW_URL ?? 'http://127.0.0.1:8802/').href
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const run = JSON.parse(await readFile(join(dir,'run-result.json'),'utf8'))
const nft = run.originalNft.id
const wallet = run.originalNft.fixtureHolder
const address = run.originalNft.demoAddress
const holder = wallet + ' · ' + address.slice(0,10) + '…' + address.slice(-6)
const storageRef = run.desktop.storageConfirmed.receipts[0].ref
const receiptRoute = '#/request/' + run.desktop.duplicate.opensSameRequest
await mkdir(output,{recursive:true})
const browser = await chromium.launch({ executablePath:chrome,headless:true })
const page = await browser.newPage({viewport:{width:1240,height:1150}})
const data = { nft, holder, storageRef, receiptRoute }

async function load(file) {
  const raw = await readFile(join(tmp,file+'.html'),'utf8')
  await page.setViewportSize({width:1240,height:1150})
  const html = raw.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,'')
  await page.setContent(html.replace('<head>','<head><base href="' + base + '">'))
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(img => img.decode()))
  })
  assert.equal(await page.locator('script').count(),0)
}

async function frame(name, bottom, extra=20) {
  const box = await page.locator(bottom).first().boundingBox()
  assert.ok(box,name + ' missing screenshot bounds')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  const height = Math.ceil(box.y + box.height + extra)
  if (height > page.viewportSize().height) await page.setViewportSize({width:1240,height})
  await page.screenshot({path:join(output,name+'.png'),clip:{x:0,y:0,width:1240,height}})
}

try {
  await load('entry-desktop')
  await page.getByRole('link',{name:/Personal Join/}).first().evaluate(item => {
    const menu = item.parentElement
    Object.assign(menu.style,{width:'240px',background:'var(--ui-panel, #19123b)'})
    item.style.backgroundColor = 'var(--ui-soft-action)'
  })
  await frame('01-entry','header nav div.absolute')

  await load('wallet-picker')
  const walletDialog = await page.locator('dialog').evaluate(dialog => dialog.outerHTML)
  await load('03-original-nft')
  const selection = await page.locator('main').evaluate(main => main.outerHTML)
  await page.locator('main').evaluate((main,{selection,walletDialog}) => {
    const shell = document.createElement('div')
    shell.className = 'wrap'
    shell.style.cssText = 'display:grid;grid-template-columns:440px minmax(0,1fr);gap:24px;align-items:start'
    shell.innerHTML = '<section class="stack"><div class="eyebrow">1 · CONNECT DEMO WALLET</div>' + walletDialog + '</section>' +
      '<section class="stack"><div class="eyebrow">2 · VERIFY &amp; SELECT</div>' + selection + '</section>'
    main.replaceWith(shell)
    const dialog = shell.querySelector('dialog')
    dialog.setAttribute('open','')
    dialog.style.cssText = 'position:static;margin:0;width:100%;max-width:100%'
    const second = shell.querySelector('main')
    second.style.cssText = 'padding:0;width:100%;margin:0'
    second.querySelector('.back').remove()
    for (const alert of second.querySelectorAll('.notice')) {
      if (alert.textContent.includes('Select an NFT to continue.')) alert.remove()
    }
    const recovery = [...second.querySelectorAll('button')].find(b => b.textContent.trim() === 'Choose Creation Recovery')
    recovery?.remove()
  },{selection,walletDialog})
  await page.locator('.select-asset').evaluate((card,{holder}) => {
    const wallet = document.createElement('p')
    wallet.className = 'muted'
    wallet.textContent = 'Connected wallet: ' + holder
    const note = document.createElement('small')
    note.textContent = 'Held by this wallet · Original artwork retained'
    card.before(wallet)
    card.querySelector('span').append(note)
    card.setAttribute('aria-pressed','true')
  },data)
  await frame('02-wallet-and-nft','#main-content > .wrap')

  await load('content')
  await page.locator('form > .panel').first().evaluate((panel,{nft,holder}) => {
    const source = document.createElement('p')
    source.className = 'panel compact muted'
    source.textContent = 'Adding Living Content to ' + nft + ' · ' + holder
    panel.insertBefore(source,panel.children[1])
    panel.querySelectorAll('textarea').forEach(area => area.rows = 2)
    const uploaded = panel.querySelector('[aria-label="Upload memory.md"]')
    const hint = document.createElement('small')
    hint.textContent = 'Text loaded from memory.md. Review or edit it above.'
    uploaded.style.color = 'transparent'
    uploaded.after(hint)
  },data)
  await page.getByLabel('Appearance mode',{exact:true}).locator('option').first().evaluate(option => {
    option.textContent = 'Keep the original NFT artwork'
  })
  await frame('03-living-content','.form-actions')

  await load('preview')
  await page.locator('form > .panel').first().evaluate((panel,{holder}) => {
    const row = document.createElement('div')
    row.innerHTML = '<dt>Original NFT holder</dt><dd></dd>'
    row.querySelector('dd').textContent = holder
    panel.querySelector('.meta').append(row)
    panel.querySelectorAll('details').forEach(detail => detail.open = true)
    panel.querySelector('.notice span:last-child').textContent =
      'The original NFT stays in this wallet. Next, review storage and issuance separately before a Soul is linked.'
  },data)
  await frame('04-review-relation','.form-actions')

  await load('storage')
  const storage = await page.locator('main').evaluate(main => main.outerHTML)
  await load('04-issuance-review')
  await page.locator('main').evaluate((main,{storage,nft,holder,storageRef}) => {
    const shell = document.createElement('div')
    shell.className = 'wrap'
    shell.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:start'
    shell.innerHTML = '<section class="stack"><div class="eyebrow">1 · STORAGE REVIEW</div>' + storage + '</section>' +
      '<section class="stack"><div class="eyebrow">2 · SOUL ISSUANCE REVIEW</div>' + main.outerHTML + '</section>'
    main.replaceWith(shell)
    shell.querySelectorAll('main').forEach((view,index) => {
      view.style.cssText = 'padding:0;width:100%;margin:0'
      const meta = view.querySelector('.meta')
      for (const [key,value] of [['Original NFT',nft],['Original NFT holder',holder],
        ...(index ? [['Storage receipt',storageRef]] : [])]) {
        const row = document.createElement('div')
        row.innerHTML = '<dt></dt><dd></dd>'
        row.querySelector('dt').textContent = key
        row.querySelector('dd').textContent = value
        meta.append(row)
      }
      const note = document.createElement('p')
      note.className = 'muted'
      note.textContent = index
        ? 'Confirm to register the Soul layer and open the receipt. The original NFT stays in your wallet.'
        : 'Confirm the content storage fee to open the separate issuance review.'
      view.querySelector('.form-actions').before(note)
      view.querySelector('.form-actions + details')?.remove()
      view.querySelector('.panel > details:last-child')?.remove()
    })
  },{storage,...data})
  await frame('05-two-phase-review','#main-content > .wrap')

  await load('08-unknown')
  await page.locator('.request-page').evaluate((main,{nft,storageRef}) => {
    const warning = main.querySelector('.notice span:last-child')
    warning.textContent = 'Issuance for ' + nft + ' was signed. Query this exact transaction with NFT Holder before taking any further action.'
    const meta = main.querySelector('.meta')
    const row = document.createElement('div')
    row.innerHTML = '<dt>Confirmed storage receipt</dt><dd></dd>'
    row.querySelector('dd').textContent = storageRef
    meta.append(row)
    for (const label of ['Retry same request','Stop retrying request']) {
      const control = [...main.querySelectorAll('button')].find(b => b.textContent.trim() === label)
      if (label === 'Stop retrying request') control.parentElement.remove()
      else control.remove()
    }
    const query = [...main.querySelectorAll('button')].find(b => b.textContent.trim() === 'Query original transaction')
    const note = document.createElement('p')
    note.className = 'muted'
    note.textContent = 'If still pending, come back through Saved requests to query again.'
    query.parentElement.after(note)
    main.querySelector('summary').parentElement.open = true
  },data)
  await frame('06-query-original','.request-page .phases')

  await load('receipt')
  await page.locator('.request-page .meta').evaluate((meta,{nft,holder}) => {
    for (const [key,value] of [['Linked original NFT',nft],['Original NFT holder',holder]]) {
      const row = document.createElement('div')
      row.innerHTML = '<dt></dt><dd></dd>'
      row.querySelector('dt').textContent = key
      row.querySelector('dd').textContent = value
      meta.append(row)
    }
  },data)
  await frame('07-join-receipt','.request-page .phases')

  await load('05-soul-after-refresh')
  await page.locator('.asset-head .meta').evaluate((meta,{nft,holder}) => {
    for (const [key,value] of [['Linked original NFT',nft],['Original NFT holder',holder]]) {
      const row = document.createElement('div')
      row.innerHTML = '<dt></dt><dd></dd>'
      row.querySelector('dt').textContent = key
      row.querySelector('dd').textContent = value
      meta.append(row)
    }
  },data)
  await page.getByRole('button',{name:'Content recovery',exact:true}).evaluate((button,{receiptRoute}) => {
    const link = document.createElement('a')
    link.className = button.className
    link.href = receiptRoute
    link.textContent = 'Open original Join receipt'
    const bookmark = [...document.querySelectorAll('.asset-head button')].find(item => item.textContent.trim() === 'Bookmark')
    bookmark.after(link)
  },data)
  await frame('08-linked-soul','.product-tabs')
} finally {
  await browser.close()
}
