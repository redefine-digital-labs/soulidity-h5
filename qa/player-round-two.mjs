import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:8934/')
const output = process.env.JOURNEY_QA_OUTPUT || 'outputs/player-round-two'
const ledgerKey = 'ac-so-journey-v1'
const player = '/ac/player/MAKER-TINY/v1'
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const app = await fetch(new URL('app.js',origin))
assert(app.ok)
const appSha256 = sha256(Buffer.from(await app.arrayBuffer()))
await mkdir(output,{recursive:true})
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const errors = []

function controls(page, prefix) {
  page.on('pageerror',error => errors.push(error.message))
  const button = name => page.getByRole('button',{name,exact:typeof name === 'string'}).first()
  const click = name => button(name).click()
  const text = name => page.getByText(name,{exact:typeof name === 'string'}).first()
  const wallet = page.getByRole('dialog',{name:'Demo wallet'})
  const shot = name => page.screenshot({path:output + '/' + prefix + name + '.jpg',animations:'disabled',quality:88})
  const go = path => page.goto(new URL(path,origin).href)
  const ledger = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),ledgerKey)
  const requestId = () => new URL(page.url()).hash.split('/').at(-1)
  const request = async () => (await ledger()).requests.find(row => row.id === requestId())
  const approve = () => click('Approve and continue')
  const role = async name => {
    if (!await wallet.isVisible()) await page.locator('.wallet-button').click()
    await wallet.getByRole('button',{name:new RegExp(name)}).click()
    assert.equal(await page.locator('.wallet-button').textContent(),name)
  }
  const snapshots = () => page.evaluate(async key => {
    const state = JSON.parse(localStorage.getItem(key))
    const refs = new Set((JSON.stringify(state).match(/local:[0-9a-f-]{36}/g) || []).map(ref => ref.slice(6)))
    const files = await new Promise((resolve,reject) => {
      const open = indexedDB.open('ac-so-local-files-v1',1)
      open.onupgradeneeded = () => open.result.createObjectStore('files')
      open.onerror = () => reject(open.error)
      open.onsuccess = () => {
        const db = open.result
        const request = db.transaction('files').objectStore('files').getAllKeys()
        request.onerror = () => { db.close(); reject(request.error) }
        request.onsuccess = () => { db.close(); resolve(request.result) }
      }
    })
    return {files:files.length,unreferenced:files.filter(file => !refs.has(file)).length,requests:state.requests.length,souls:state.souls.length}
  },ledgerKey)
  async function download(name) {
    const [file] = await Promise.all([page.waitForEvent('download'),click(name)])
    return readFile(await file.path())
  }
  return {page,button,click,text,shot,go,ledger,requestId,request,approve,role,snapshots,download,wallet}
}

async function reconnect(width) {
  const context = await browser.newContext({viewport:{width,height:width === 390 ? 844 : 1000},acceptDownloads:true})
  try {
    const c = controls(await context.newPage(),width + '-')
    await c.go('/?journey=04-player#' + player)
    await c.click('Start making')
    await c.click('Arctic Vanguard B')
    await c.page.getByLabel('Part',{exact:true}).selectOption('gear')
    await c.click('Phantom Scope B')
    await c.click('Identity')
    await c.page.getByLabel('OC Name',{exact:true}).fill('Polar Courier Round Two')
    const draft = (await c.ledger()).players['player/MAKER-TINY']
    await c.click('Export & Complete')
    const connected = { png:await c.download('Download PNG'),json:await c.download('Recipe JSON') }
    const recipe = JSON.parse(connected.json)
    assert.equal(recipe.makerId,'MAKER-TINY')
    assert.equal(recipe.version,1)
    assert.equal(recipe.selections.body,'b')
    assert.equal(recipe.selections.gear,'b')
    assert.equal(connected.png.readUInt32BE(16),800)
    assert.equal(connected.png.readUInt32BE(20),800)
    await c.shot('01-connected-export')
    const before = await c.snapshots()

    await c.click('Continue editing')
    await c.page.locator('.wallet-button').click()
    await c.click('Disconnect')
    let offlineDownloads = 0
    c.page.on('download',() => offlineDownloads++)
    await c.click('Export & Complete')
    await c.wallet.waitFor()
    for (const name of ['Download PNG','Recipe JSON','Player Complete']) assert.equal(await c.button(name).count(),0)
    assert.equal(offlineDownloads,0)
    const disconnected = await c.snapshots()
    assert.deepEqual(disconnected,before)
    assert.deepEqual((await c.ledger()).players['player/MAKER-TINY'],draft)
    await c.shot('02-disconnected')

    await c.role('OC Owner')
    await c.click('Export & Complete')
    const restored = { png:await c.download('Download PNG'),json:await c.download('Recipe JSON') }
    assert.deepEqual(restored.png,connected.png)
    assert.deepEqual(restored.json,connected.json)
    await c.click('Player Complete')
    await c.page.waitForURL('**/#/request/**')
    const id = c.requestId()
    await c.text('Store the selected OC artwork and content').waitFor()
    const review = await c.snapshots()
    assert.equal(review.files,before.files + 1)
    assert.equal(review.unreferenced,0)
    await c.shot('03-storage-review')
    await c.approve()
    await c.text('Complete OC and create Soul').waitFor()
    const issue = await c.request()
    assert.equal(issue.receipts.length,1)
    assert.equal(issue.results.soulId,undefined)
    await c.shot('04-issuance-review')
    await c.approve()
    await c.page.getByRole('heading',{name:'Player Complete · Success',exact:true}).waitFor()
    await c.shot('05-receipt')
    const receipt = await c.request()
    assert.deepEqual(receipt.receipts.map(row => row.amount),[.04,.06])
    assert.deepEqual(receipt.payload.selections,recipe.selections)
    const finished = await c.snapshots()
    assert.equal(finished.unreferenced,0)
    assert.equal(finished.files,before.files + 1)
    assert.equal(finished.souls,before.souls + 1)
    const cover = await c.page.evaluate(async ref => {
      const file = await new Promise((resolve,reject) => {
        const open = indexedDB.open('ac-so-local-files-v1',1)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          const request = db.transaction('files').objectStore('files').get(ref.slice(6))
          request.onerror = () => { db.close(); reject(request.error) }
          request.onsuccess = () => { db.close(); resolve(request.result) }
        }
      })
      return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())))
    },receipt.payload.cover)
    assert.equal(Buffer.from(cover).toString('hex'),sha256(connected.png))
    await c.click('Open in Soulidity')
    assert.equal(await c.page.getByTestId('detail-soul').textContent(),receipt.results.soulId)
    await c.click('Open Wardrobe')
    assert.equal(new URL(c.page.url()).hash,'#/so/wardrobe/' + receipt.results.soulId)
    const soul = (await c.ledger()).souls.find(row => row.id === receipt.results.soulId)
    assert.equal(soul.cover,receipt.payload.cover)
    assert.equal(soul.equipment.body,'b')
    assert.equal(soul.equipment.gear,'b')
    await c.shot('06-same-soul-wardrobe')
    return {width,before,disconnected,review,finished,png:sha256(connected.png),recipe:sha256(connected.json),selections:recipe.selections,
      request:id,soul:soul.id,oc:soul.ocId,receipts:receipt.receipts.map(row => ({ref:row.ref,amount:row.amount}))}
  } finally { await context.close() }
}

async function concurrent(delayEncoding) {
  const context = await browser.newContext({viewport:{width:1440,height:1000}})
  try {
    const label = delayEncoding ? 'race-overlap-' : 'race-'
    const a = controls(await context.newPage(),label)
    const b = controls(await context.newPage(),label + 'secondary-')
    await a.go('/?journey=04-player#' + player)
    await a.click('Start making')
    await b.go('/#' + player)
    await Promise.all([a.click('Export & Complete'),b.click('Export & Complete')])
    const before = await a.snapshots()
    if (delayEncoding) {
      // Wait for both tabs to finish encoding before delivering either canvas callback.
      await Promise.all([a,b].map(c => c.page.evaluate(() => {
        const toBlob = HTMLCanvasElement.prototype.toBlob
        HTMLCanvasElement.prototype.toBlob = function (callback,...args) {
          toBlob.call(this,blob => { window.releasePlayerPng = () => callback(blob) },...args)
        }
      })))
    }
    await Promise.all([a.click('Player Complete'),b.click('Player Complete')])
    if (delayEncoding) {
      await Promise.all([a,b].map(c => c.page.waitForFunction(() => !!window.releasePlayerPng)))
      await Promise.all([a,b].map(c => c.page.evaluate(() => window.releasePlayerPng())))
    }
    await Promise.all([a.page.waitForURL('**/#/request/**'),b.page.waitForURL('**/#/request/**')])
    assert.equal(a.requestId(),b.requestId())
    const review = await a.snapshots()
    assert.equal(review.requests,before.requests + 1)
    await a.shot('01-shared-request')
    await a.approve()
    await a.approve()
    await a.page.getByRole('heading',{name:'Player Complete · Success',exact:true}).waitFor()
    await b.page.getByRole('heading',{name:'Player Complete · Success',exact:true}).waitFor()
    const finished = await a.snapshots()
    assert.equal(finished.souls,before.souls + 1)
    await b.shot('02-same-receipt')
    const receipt = await a.request()
    return {delayEncoding,before,review,finished,request:receipt.id,soul:receipt.results.soulId,receiptCount:receipt.receipts.length}
  } finally { await context.close() }
}

async function join() {
  const context = await browser.newContext({viewport:{width:1440,height:1000}})
  try {
    const c = controls(await context.newPage(),'join-')
    await c.go('/?journey=12-nft-join#/so/create/join')
    await c.role('OC Owner')
    assert.equal(await c.button('Continue').count(),0)
    await c.shot('01-wallet-gate')
    await c.role('NFT Holder')
    await c.click(/TINY Starfarer Original/)
    await c.click('Continue')
    await c.click('Load sample content')
    await c.page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Core Truths'))
    await c.click('Continue')
    await c.shot('02-original-nft')
    await c.click('Review fees & continue')
    await c.approve()
    await c.approve()
    await c.page.getByRole('heading',{name:'Personal Join · Success',exact:true}).waitFor()
    const receipt = await c.request()
    assert.equal(receipt.receipts.length,2)
    await c.click('View Soul')
    await c.text('NFT-STARFARER-001').waitFor()
    assert.equal(await c.page.getByTestId('detail-soul').textContent(),receipt.results.soulId)
    await c.shot('03-soul-and-source-nft')
    await c.go('/#/so/create/join')
    await c.click('Open latest result')
    assert.equal(c.requestId(),receipt.id)
    assert.equal((await c.ledger()).souls.filter(row => row.nftId === 'NFT-STARFARER-001').length,1)
    return {request:receipt.id,soul:receipt.results.soulId,nft:'NFT-STARFARER-001',receipts:receipt.receipts.map(row => row.amount)}
  } finally { await context.close() }
}

try {
  const results = { origin:origin.href,browser:browser.version(),appSha256,
    reconnect:[await reconnect(1440),await reconnect(390)],
    concurrent:[await concurrent(false),await concurrent(true)],join:await join() }
  assert.deepEqual(errors,[])
  await writeFile(output + '/readback.json',JSON.stringify(results,null,2) + '\n')
  console.log(JSON.stringify(results,null,2))
} finally { await browser.close() }
