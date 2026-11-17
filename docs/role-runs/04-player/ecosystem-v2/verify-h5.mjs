import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const origin = new URL(process.env.H5_URL || 'http://127.0.0.1:8793/')
const builds = {
  '05c0cea16454531ff5a633e914e33830e9aaf287':'7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca',
  'e272e25c77d5982c87e3b03c18e0b6afb172f670':'5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687',
}
const baseline = process.env.H5_COMMIT || Object.keys(builds)[0]
assert(builds[baseline],'Unknown H5 commit')
assert(baseline === Object.keys(builds)[0] || process.env.EVIDENCE_DIR,'Specify a separate evidence directory for another build')
const out = process.env.EVIDENCE_DIR || fileURLToPath(new URL('./screens/h5/',import.meta.url))
const fingerprint = builds[baseline]
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const response = await fetch(new URL('app.js',origin))
assert(response.ok)
assert.equal(sha(Buffer.from(await response.arrayBuffer())),fingerprint)
await mkdir(out,{recursive:true})
const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true })
const observations = []
const route = '/ac/player/MAKER-TINY/v1'
const ledgerKey = 'ac-so-journey-v1'
const canvasLabel = 'canvas[aria-label="Composed preview"]'
const errors = []

function controls(page,width) {
  page.setDefaultTimeout(10000)
  page.on('pageerror',error => errors.push(error.message))
  const button = name => page.getByRole('button',{name,exact:true}).first()
  const click = name => button(name).click()
  const see = name => page.getByText(name,{exact:true}).first().waitFor()
  const title = name => page.getByRole('heading',{name,exact:true}).first().waitFor()
  const go = fragment => page.goto(new URL(fragment,origin).href)
  const ledger = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),ledgerKey)
  const approve = () => click('Approve and continue')
  const role = async name => {
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
  }
  const choose = label => page.getByLabel('Simulated wallet response',{exact:true}).selectOption(label)
  const snap = async (label,target) => {
    if (target) await target.scrollIntoViewIfNeeded()
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.screenshot({path:out + '/' + width + '-' + label + '.jpg',quality:84,animations:'disabled'})
  }
  const download = async name => {
    const [file] = await Promise.all([page.waitForEvent('download'),click(name)])
    return readFile(await file.path())
  }
  const inventory = async () => {
    const ledgerData = await ledger()
    const keys = await page.evaluate(async () => {
      if (!(await indexedDB.databases()).some(db => db.name === 'ac-so-local-files-v1')) return []
      const db = await new Promise((resolve,reject) => {
        const request = indexedDB.open('ac-so-local-files-v1')
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
      try {
        return await new Promise((resolve,reject) => {
          const req = db.transaction('files').objectStore('files').getAllKeys()
          req.onsuccess = () => resolve(req.result)
          req.onerror = () => reject(req.error)
        })
      } finally { db.close() }
    })
    return {files:keys.length,orphan:keys.filter(key => !JSON.stringify(ledgerData).includes('local:' + key)).length,
      requests:ledgerData.requests.length,souls:ledgerData.souls.length}
  }
  return {page,button,click,see,title,go,ledger,approve,role,choose,snap,download,inventory}
}

async function fresh(width) {
  const ctx = await browser.newContext({viewport:{width,height:width === 390 ? 844 : 1000},acceptDownloads:true})
  const c = controls(await ctx.newPage(),width)
  await c.go('/?journey=04-player#' + route)
  await c.click('Start making')
  return {ctx,c}
}

try {
  for (const width of [1440,390]) {
    const {ctx,c} = await fresh(width)
    const {page,button,click,see,title,go,ledger,approve,role,choose,snap,download,inventory} = c
    await page.getByLabel('Part',{exact:true}).selectOption('gear')
    await click('Phantom Scope B')
    const beforePack = (await ledger()).players['player/MAKER-TINY']
    const selected = () => ledger().then(s => s.players['player/MAKER-TINY'].look.gear)
    await click('Expansion Packs')
    await snap('pack-offer',button('Get access · 4.00 demo USDC'))
    await click('Get access · 4.00 demo USDC')
    await title('Purchase Pack access')
    const packRoute = new URL(page.url()).hash.slice(1)
    await click('Cancel review')
    assert.equal((await ledger()).balances.player,100)
    await click('Resume original request')
    await choose('unknown')
    await approve()
    await see('Result unknown')
    await page.reload()
    await see('Result unknown')
    assert.equal((await ledger()).entitlements['player/PACK-ARCHIVE'],undefined)
    await snap('pack-unknown',button('Query original transaction'))
    await click('Query original transaction')
    await title('Purchase Pack access · Success')
    await snap('pack-receipt',button('Return to original page'))
    await click('Return to original page')
    assert.deepEqual((await ledger()).players['player/MAKER-TINY'],beforePack)
    await click('Show Pack Styles')
    assert.equal(await selected(),'b')
    await snap('pack-held-unused',button('Archive Expedition Pack'))
    await click('Archive Expedition Pack')
    assert.equal(await selected(),'PACK-ARCHIVE')
    await click('Export & Complete')
    await page.locator(canvasLabel).waitFor()
    const png = await download('Download PNG')
    const recipe = await download('Recipe JSON')
    assert.equal(JSON.parse(recipe).selections.gear,'PACK-ARCHIVE')
    const beforeDisconnect = await inventory()
    await click('Continue editing')
    await page.locator('.wallet-button').click()
    await click('Disconnect')
    await click('Export & Complete')
    await page.getByRole('dialog',{name:'Demo wallet'}).waitFor()
    assert.equal(await button('Download PNG').count(),0)
    assert.equal(await button('Recipe JSON').count(),0)
    assert.deepEqual(await inventory(),beforeDisconnect)
    await snap('disconnected')
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/OC Owner/}).click()
    await click('Export & Complete')
    assert(png.equals(await download('Download PNG')))
    assert(recipe.equals(await download('Recipe JSON')))
    await click('Player Complete')
    await title('Player Complete')
    const completeRoute = new URL(page.url()).hash.slice(1)
    await click('Cancel review')
    await click('Resume original request')
    await approve()
    await see('1 of 2 confirmed')
    const balance = (await ledger()).balances.player
    const soulCount = (await ledger()).souls.length
    await choose('rejected')
    await approve()
    await see('Signature declined')
    await role('Market Buyer')
    await button('Switch to the preparing demo wallet').waitFor()
    assert.equal(await button('Approve and continue').count(),0)
    await snap('wrong-wallet')
    await role('OC Owner')
    await click('Resume original request')
    await choose('failed')
    await approve()
    await see('Confirmed failure')
    assert.equal((await ledger()).balances.player,balance)
    assert.equal((await ledger()).souls.length,soulCount)
    await snap('complete-failed',button('Resume original request'))
    await click('Resume original request')
    await choose('unknown')
    await approve()
    await see('Result unknown')
    await page.reload()
    await snap('complete-reload-unknown',button('Query original transaction'))
    await click('Query original transaction')
    await title('Player Complete · Success')
    const soul = await page.getByTestId('result-soul').textContent()
    const state = await ledger()
    const completed = state.requests.find(r => completeRoute.endsWith(r.id))
    const packRequest = state.requests.find(r => packRoute.endsWith(r.id))
    assert.deepEqual(completed.receipts.map(row => row.amount),[0.04,0.06])
    assert.equal(state.packUsage['PACK-ARCHIVE'].player,1)
    assert.equal(state.souls.find(row => row.id === soul).original.gear,'PACK-ARCHIVE')
    await snap('complete-receipt',page.getByTestId('result-soul'))
    await click('My Souls')
    const card = page.locator('article').filter({hasText:soul})
    await card.getByRole('button',{name:'Manage',exact:true}).click()
    assert.equal(await page.getByTestId('detail-soul').textContent(),soul)
    await click('Wardrobe')
    await click('Open Wardrobe')
    assert.equal(new URL(page.url()).hash,'#/so/wardrobe/' + soul)
    await snap('same-soul-wardrobe')
    const final = await inventory()
    assert.equal(final.orphan,0)
    observations.push({width,packRequest:packRequest.id,pass:packRequest.results.passId,completeRequest:completed.id,
      soul,fees:completed.receipts.map(row => row.amount),png:sha(png),recipe:sha(recipe),beforeDisconnect,final})
    await ctx.close()
  }
  const {ctx,c} = await fresh(1440)
  const other = controls(await ctx.newPage(),1440)
  await other.go('#' + route)
  await Promise.all([c.click('Export & Complete'),other.click('Export & Complete')])
  const before = await c.inventory()
  const point = async button => {
    await button.scrollIntoViewIfNeeded()
    const box = await button.boundingBox()
    return [box.x + box.width / 2,box.y + box.height / 2]
  }
  const [a,b] = await Promise.all([point(c.button('Player Complete')),point(other.button('Player Complete'))])
  await Promise.all([c.page.mouse.click(...a),other.page.mouse.click(...b)])
  await Promise.all([c.title('Player Complete'),other.title('Player Complete')])
  assert.equal(c.page.url(),other.page.url())
  const after = await c.inventory()
  await c.approve()
  await other.see('1 of 2 confirmed')
  await other.approve()
  await c.title('Player Complete · Success')
  await c.snap('concurrent-receipt')
  const final = await c.inventory()
  assert.equal(after.requests,before.requests + 1)
  assert.equal(final.souls,before.souls + 1)
  const base = (await c.ledger()).requests.find(r => r.kind === 'complete')
  assert.deepEqual(base.payload.attachedPacks,[])
  assert.deepEqual(base.receipts.map(row => row.amount),[0.04,0.06])
  observations.push({scenario:'simultaneous Complete',before,after,final,baseFees:[0.04,0.06],attachedPacks:[]})
  await ctx.close()
  const lifecycle = await fresh(1440)
  const holder = lifecycle.c
  await holder.click('Expansion Packs')
  await holder.click('Get access · 4.00 demo USDC')
  await holder.approve()
  await holder.title('Purchase Pack access · Success')
  const pass = (await holder.ledger()).entitlements['player/PACK-ARCHIVE']
  await holder.role('Maker Creator')
  await holder.go('#/so/pack/PACK-ARCHIVE')
  await holder.click('Pause new purchases')
  await holder.approve()
  await holder.title('Pause Pack offer · Success')
  await holder.role('Market Buyer')
  await holder.go('#/so/pack/PACK-ARCHIVE')
  await holder.see('New claims paused')
  assert.equal(await holder.button('Review Pack purchase').count(),0)
  await holder.role('OC Owner')
  await holder.see('Access held')
  await holder.snap('paused-offer-held-pass')
  assert.deepEqual((await holder.ledger()).entitlements['player/PACK-ARCHIVE'],pass)
  await holder.go('#' + route)
  await holder.click('Export & Complete')
  const exportDialog = holder.page.getByRole('dialog',{name:'Final OC preview'})
  const total = exportDialog.getByText('Pack completion fees',{exact:true}).locator('xpath=following-sibling::dd')
  assert.equal(await total.textContent(),'0.00 demo USDC')
  assert.equal(await exportDialog.getByText('Archive Expedition Pack',{exact:true}).count(),0)
  await holder.snap('held-unused-complete',holder.button('Player Complete'))
  await holder.click('Player Complete')
  await holder.approve()
  await holder.approve()
  await holder.title('Player Complete · Success')
  const unused = (await holder.ledger()).requests.find(r => r.kind === 'complete')
  assert.deepEqual(unused.payload.attachedPacks,[])
  assert.deepEqual(unused.receipts.map(row => row.amount),[0.04,0.06])
  assert.equal((await holder.ledger()).packUsage['PACK-ARCHIVE'],undefined)
  await holder.click('Return to Player')
  await holder.click('Export & Complete')
  await holder.click('Start another OC')
  await holder.click('Expansion Packs')
  await holder.click('Show Pack Styles')
  await holder.click('Archive Expedition Pack')
  await holder.click('Export & Complete')
  await exportDialog.getByText('Archive Expedition Pack',{exact:true}).waitFor()
  assert(await holder.button('Player Complete').isEnabled())
  observations.push({scenario:'H5 pauses new claims',pack:'PACK-ARCHIVE',pass:pass.id,holderCanUse:true,newBuyerCanPurchase:false,
    unused:{request:unused.id,fees:unused.receipts.map(row=>row.amount),attachedPacks:unused.payload.attachedPacks}})
  await lifecycle.ctx.close()
  assert.deepEqual(errors,[])
  await writeFile(out + '/readback.json',JSON.stringify({baseline,fingerprint,browser:browser.version(),observations},null,2) + '\n')
  console.log(JSON.stringify(observations,null,2))
} finally {
  await browser.close()
}
