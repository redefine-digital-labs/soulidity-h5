import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from 'playwright'

const base = new URL(process.env.H5_BASE ?? 'http://127.0.0.1:8822/')
const baseline = '05c0cea16454531ff5a633e914e33830e9aaf287'
const fingerprints = {
  'app.js': '7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca',
  'journeys/index.html': '2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb',
}
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
for (const [path, hash] of Object.entries(fingerprints)) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200)
  assert.equal(sha256(Buffer.from(await response.arrayBuffer())), hash)
}
const directory = fileURLToPath(new URL('./', import.meta.url))
const screens = join(directory, 'screens')
await mkdir(screens, { recursive: true })
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const story = 'North Archive keeper · Role 12 · 2026-11-17'
const memory = 'The original NFT and the wardrobe share a logbook.'
const originalNft = 'NFT-STARFARER-001'
const report = { baseline, fingerprints, origin:base.href, date:'2026-11-17', environment:'published H5 replay · simulated wallets', runs:[] }
const exact = (page, text) => page.getByText(text, { exact:true })
const btn = (page, name) => page.getByRole('button', { name, exact:true }).first()
const click = (page, name) => btn(page,name).click()
const link = (page, name) => page.getByRole('link', { name, exact:true }).first()
const title = (page, name) => page.getByRole('heading', { name, exact:true }).first().waitFor()
const field = (page, name) => page.getByLabel(name, { exact:true }).first()
const show = (page, text) => exact(page,text).first().waitFor()
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const soulRow = async (page,id) => (await state(page)).souls.find(soul => soul.id === id)
const currentRequest = page => new URL(page.url()).hash.split('/').at(-1)
const approve = async (page, times=1) => {
  for(let phase=0; phase<times; phase++) await click(page,'Approve and continue')
}
const asset = path => new URL(path,base)
async function upload(page, label, file) {
  const response = await fetch(asset(file))
  assert.equal(response.status,200)
  await field(page,label).setInputFiles({ name:file.split('/').at(-1), mimeType:'image/png', buffer:Buffer.from(await response.arrayBuffer()) })
}
async function wallet(page,name) {
  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
  assert.equal(await page.locator('.wallet-button').innerText(),name)
}
async function screenshot(page, name, focalPoint) {
  if(focalPoint) await focalPoint.scrollIntoViewIfNeeded()
  await page.evaluate(() => document.fonts.ready)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name)
  await page.screenshot({ path:join(screens,name+'.png'), animations:'disabled' })
}
async function openFromOwned(page,id,action='Manage') {
  await title(page,'My Souls')
  const row = page.locator('article').filter({ hasText:id })
  const actions = await row.getByRole('button').allTextContents()
  assert.deepEqual(actions,['Manage',action === 'Manage listing' ? 'Manage listing' : 'Sell'])
  await click(row,action)
}

async function run(width) {
  const mobile = width < 600
  const context = await browser.newContext({ viewport:{width,height:mobile ? 844 : 1060},isMobile:mobile,hasTouch:mobile })
  const errors = []
  context.on('page',page => page.on('pageerror',e => errors.push(e.message)))
  const viewer = await context.newPage()
  viewer.setDefaultTimeout(9000)
  assert.equal((await viewer.goto(new URL('journeys/index.html#12-nft-join',base).href)).status(),200)
  assert.equal(await viewer.evaluate(() => localStorage.length),0)
  await viewer.locator('#role-title').filter({hasText:'将现有 NFT 关联为 Soul 的持有人'}).waitFor()
  const [joinPage] = await Promise.all([viewer.waitForEvent('popup'), viewer.locator('#role-route').click()])
  let page = joinPage
  page.setDefaultTimeout(9500)
  await title(page,'Select your NFT')
  assert.equal(await page.locator('.wallet-button').innerText(),'NFT Holder')
  await page.getByRole('button',{name:/TINY Starfarer Original/}).click()
  await click(page,'Continue')
  await field(page,'Soul Character').fill(story)
  await field(page,'Founding Memory').fill(memory)
  await click(page,'Continue')
  await click(page,'Review fees & continue')
  const joinRequest = currentRequest(page)
  await approve(page,2)
  await title(page,'Personal Join · Success')
  const id = await page.getByTestId('result-soul').innerText()
  await click(page,'My Souls')
  await title(page,'My Souls')
  assert.equal(await page.locator('article').filter({hasText:id}).count(),1)
  await viewer.goto(new URL('journeys/index.html#12-nft-join/linked',base).href)
  await viewer.locator('#handoffs a').filter({hasText:'继续管理关联 Soul'}).click()
  await viewer.locator('#arrival').filter({hasText:'保留 NFT Holder'}).waitFor()
  assert.match(new URL(viewer.url()).hash,/^#10-oc-grow\/wardrobe\?from=12-nft-join\/linked$/)
  const [managePage] = await Promise.all([viewer.waitForEvent('popup'),viewer.locator('#step-route').click()])
  page = managePage
  page.setDefaultTimeout(9500)
  assert.equal(await page.locator('.wallet-button').innerText(),'NFT Holder')
  await openFromOwned(page,id)
  assert.equal(await page.getByTestId('detail-soul').innerText(),id)
  const original = await soulRow(page,id)
  assert.equal(original.nftId,originalNft)
  assert.equal(original.owner,'nft')
  assert.equal(original.original,null)
  await click(page,'Wardrobe')
  await click(page,'Set up wardrobe')
  const setupUrl = page.url()
  await upload(page,'Upload base PNG','assets/oc/oc-look-a.png')
  await click(page,'Add layer Part')
  await field(page,'Layer Part name').fill('Trail signal')
  await field(page,'New layer name').fill('Northern signal')
  await upload(page,'Upload aligned Part PNG','assets/wardrobe-demo/signal-teal.png')
  await show(page,'Northern signal')
  await page.getByRole('switch',{name:'Enable Soul wardrobe'}).click()
  const policy = page.getByRole('group',{name:'Behavior for Trail signal'})
  await click(policy,'Wardrobe Slot')
  const defaultField = field(page,'Trail signal default')
  await defaultField.selectOption({label:'No default'})
  assert.equal(await defaultField.inputValue(),'')
  await screenshot(page,width+'-setup-no-default',policy)
  await click(page,'Review wardrobe setup')
  await title(page,'Review uploaded wardrobe')
  await show(page,'Once confirmed, Wardrobe stays enabled for this Soul. The owner can change or remove equipment at any time while it is unlisted.')
  await screenshot(page,width+'-permanent-review')
  await page.getByRole('dialog').getByRole('button',{name:'Back',exact:true}).click()
  assert.equal((await soulRow(page,id)).original,null)
  await click(page,'Save and exit')
  assert.equal((await soulRow(page,id)).original,null)
  await click(page,'Wardrobe')
  await click(page,'Set up wardrobe')
  await show(page,'Northern signal')
  await click(page,'Review wardrobe setup')
  await click(page,'Create Soul equipment')
  const setupRequest = currentRequest(page)
  await approve(page)
  await click(page,'Cancel review')
  await page.reload()
  await show(page,'Review cancelled')
  assert.equal((await soulRow(page,id)).original,null)
  await click(page,'Resume original request')
  assert.equal(currentRequest(page),setupRequest)
  await approve(page)
  await title(page,'Set up wardrobe · Success')
  assert.equal(await page.getByTestId('result-soul').innerText(),id)
  await click(page,'Open Wardrobe')
  const equipmentRegion = page.getByRole('region',{name:'Equipment slots'})
  await show(page,'Current · Northern signal')
  const activated = await soulRow(page,id)
  assert.equal(activated.equipment.base,'base')
  const slot = activated.tracks.find(row => row.name === 'Trail signal')
  assert.equal(slot.defaultItem,'')
  assert.equal(activated.equipment[slot.key],slot.items[0].id)
  await screenshot(page,width+'-initial-style-without-default',equipmentRegion)
  await click(page,'Unequip Trail signal')
  await show(page,'Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.')
  await click(page,'Northern signal')
  await click(page,'Review & apply look')
  await click(page,'Review equipment request')
  const equipRequest = currentRequest(page)
  await approve(page)
  await title(page,'Apply equipment · Success')
  await link(page,'Return to original page').click()
  await page.reload()
  await show(page,'Northern signal')
  const equipped = await soulRow(page,id)
  assert.equal(equipped.nftId,originalNft)
  assert.equal(equipped.cover,original.cover)
  assert.equal(equipped.persona,story)
  assert.equal(equipped.memories[0].text,memory)
  assert.equal(equipped.wardrobeSource,'Uploaded layers')
  assert.ok(Object.values(equipped.equipment).some(value => value.startsWith('style-')))
  await screenshot(page,width+'-equipped-after-refresh',equipmentRegion)
  await click(page,'Unequip Trail signal')
  await show(page,'Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.')
  await page.reload()
  await show(page,'Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.')
  const empty = await soulRow(page,id)
  assert.equal(empty.equipment.base,'base')
  assert.ok(Object.values(empty.equipment).includes('none'))
  assert.deepEqual(empty.original,equipped.original)
  await screenshot(page,width+'-empty-wardrobe-permanent',equipmentRegion)
  await page.goto(setupUrl)
  await link(page,'Open Wardrobe').waitFor()
  assert.equal(await btn(page,'Create Soul equipment').count(),0)
  await wallet(page,'OC Owner')
  await page.getByText(/Connect the current owner.s wallet to configure the wardrobe/).first().waitFor()
  assert.equal(await btn(page,'Review wardrobe setup').count(),0)
  await wallet(page,'NFT Holder')
  await link(page,'Open Wardrobe').waitFor()
  const final = await state(page)
  const byId = id => final.requests.find(request => request.id === id)
  assert.deepEqual(byId(setupRequest).receipts.map(row => row.amount),[.04,.06])
  assert.equal(final.souls.filter(soul => soul.nftId === originalNft).length,1)
  const slotChanges = final.requests.filter(request => request.kind === 'equip' && request.payload.id === id)
    .flatMap(request => request.receipts).map(receipt => ({ref:receipt.ref,amount:receipt.amount,action:receipt.action}))
  assert.equal(slotChanges.length,3)
  assert.ok(slotChanges.every(receipt => receipt.amount === .02))
  assert.equal(final.balances.nft,99.74)
  const snapshot = row => ({id:row.id,owner:row.owner,nftId:row.nftId,cover:row.cover,origin:row.origin,original:row.original,
    equipment:row.equipment,makerId:row.makerId,makerVersion:row.makerVersion,revision:row.revision,price:row.price})
  assert.deepEqual(errors,[])
  report.runs.push({width, original:snapshot(original), activated:snapshot(activated), equipped:snapshot(equipped), empty:snapshot(empty), joinRequest, setupRequest, equipRequest,
    setupReceipts:byId(setupRequest).receipts, slotChanges, balance:final.balances.nft,
    handoff:{route:new URL(viewer.url()).hash,wallet:'NFT Holder',sameSoul:id},
    initialOptionalSlot:{key:slot.key, configuredDefault:slot.defaultItem, initialItem:activated.equipment[slot.key]}, cancelledAfterStorage:true, wrongWalletGate:true, screenshots:width+'-*'})
  console.log(width+' px · '+id+' / '+originalNft+' · permanent after emptying, same wallet and item context')
  await writeFile(join(directory,'result.json'),JSON.stringify(report,null,2)+'\n')
  await context.close()
}

try {
  for (const width of [1440,390,320]) await run(width)
} finally {
  await browser.close()
}
