import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const base = new URL(process.env.H5_BASE ?? 'http://127.0.0.1:8933/')
const commit = 'fa692e894aa3e8ac562912f68478d678920de0a7'
const archiveSha256 = 'f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c'
const fingerprints = {
  'app.js':'d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0',
  'journeys/index.html':'e21547526e0767270f974cf9eefa207e351cb257aa7f00d2d88ac2b2f3a00a63',
}

async function resource(path) {
  const response = await fetch(new URL(path,base))
  assert.equal(response.status,200)
  return Buffer.from(await response.arrayBuffer())
}
for (const [path, expected] of Object.entries(fingerprints)) {
  assert.equal(createHash('sha256').update(await resource(path)).digest('hex'),expected)
}

const shots = new URL('./screens/',import.meta.url)
await mkdir(shots,{recursive:true})
const baseLayer = await resource('assets/oc/oc-look-a.png')
const slotLayer = await resource('assets/wardrobe-demo/signal-teal.png')
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const button = (page,name) => page.getByRole('button',{name,exact:true}).first()
const click = (page,name) => button(page,name).click()
const show = (page,value) => page.getByText(value,{exact:true}).first().waitFor()
const field = (page,name) => page.getByLabel(name,{exact:true}).first()
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const originalNft = 'NFT-STARFARER-001'
const packId = 'PACK-ARCHIVE'
const entryRoute = 'journeys/index.html#12-nft-join'
const noCompatible = 'Acquire or complete a compatible Soul before purchasing this Pack.'
const wrongSource = 'This Soul does not match this exact release or lacks a compatible wardrobe.'
const wrongWallet = 'The selected Soul is unavailable for this wallet.'

async function screenshot(page,width,name) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  await page.screenshot({path:fileURLToPath(new URL('fa692e8-' + width + '-' + name + '.png',shots)),fullPage:width < 600,animations:'disabled'})
}

async function assertBlocked(page,expected) {
  await show(page,expected)
  await show(page,noCompatible)
  assert.equal(await page.getByRole('button',{name:'Review Paid Pack purchase',exact:true}).count(),0)
  assert.equal(await field(page,'Target Soul').count(),0)
}

async function run(width) {
  const mobile = width < 600
  const context = await browser.newContext({viewport:{width,height:mobile ? 844 : 1060},isMobile:mobile,hasTouch:mobile})
  context.setDefaultTimeout(10000)
  const errors = []
  context.on('page',page => page.on('pageerror',error => errors.push(error.message)))
  try {
    const entry = await context.newPage()
    assert.equal((await entry.goto(new URL(entryRoute,base).href)).status(),200)
    assert.equal(await entry.evaluate(() => localStorage.length),0)
    const [page] = await Promise.all([entry.waitForEvent('popup'),entry.locator('#role-route').click()])
    await page.getByRole('heading',{name:'Select your NFT',exact:true}).waitFor()
    assert.equal(await page.locator('.wallet-button').innerText(),'NFT Holder')
    await page.getByRole('button',{name:/TINY Starfarer Original/}).click()
    await click(page,'Continue')
    await field(page,'Soul Character').fill('Role 12 · actual owner boundary')
    await field(page,'Founding Memory').fill('Starfarer keeps its original provenance.')
    await click(page,'Continue')
    await click(page,'Review fees & continue')
    const joinRequest = new URL(page.url()).hash.split('/').at(-1)
    await click(page,'Approve and continue')
    await click(page,'Approve and continue')
    await page.getByRole('heading',{name:'Personal Join · Success',exact:true}).waitFor()
    const soulId = await page.getByTestId('result-soul').innerText()
    const joined = await state(page)
    const joinedSoul = joined.souls.find(row => row.id === soulId)
    assert.equal(joinedSoul.nftId,originalNft)
    assert.equal(joinedSoul.owner,'nft')
    assert.equal(joinedSoul.original,null)

    const wardrobe = await context.newPage()
    const marketLink = page.getByRole('link',{name:'Market',exact:true})
    if (mobile) await click(page,'Open menu')
    await marketLink.filter({visible:true}).first().click()
    await click(page,'Expansion Packs')
    await page.getByRole('link',{name:/Archive Expedition Pack/}).first().click()
    const packRoute = new URL(page.url()).hash
    assert.equal(packRoute,'#/so/pack/' + packId)
    await show(page,noCompatible)
    assert.equal(await button(page,'Review Paid Pack purchase').count(),0)
    const targetUrl = new URL(packRoute + '/' + soulId,base)
    await page.goto(targetUrl.href)
    await assertBlocked(page,wrongSource)

    const wardrobeUrl = new URL('#/so/soul/' + soulId,base)
    await wardrobe.goto(wardrobeUrl.href)
    assert.equal(await wardrobe.getByTestId('detail-soul').innerText(),soulId)
    await click(wardrobe,'Wardrobe')
    await click(wardrobe,'Set up wardrobe')
    await field(wardrobe,'Upload base PNG').setInputFiles({name:'base.png',mimeType:'image/png',buffer:baseLayer})
    await click(wardrobe,'Add layer Part')
    await field(wardrobe,'Layer Part name').fill('Trail signal')
    await field(wardrobe,'New layer name').fill('Northern signal')
    await field(wardrobe,'Upload aligned Part PNG').setInputFiles({name:'signal.png',mimeType:'image/png',buffer:slotLayer})
    await show(wardrobe,'Northern signal')
    await wardrobe.getByRole('switch',{name:'Enable Soul wardrobe'}).click()
    await click(wardrobe.getByRole('group',{name:'Behavior for Trail signal'}),'Wardrobe Slot')
    await click(wardrobe,'Review wardrobe setup')
    await click(wardrobe,'Create Soul equipment')
    const wardrobeRequest = new URL(wardrobe.url()).hash.split('/').at(-1)
    await click(wardrobe,'Approve and continue')
    await click(wardrobe,'Approve and continue')
    await button(wardrobe,'Open Wardrobe').waitFor()
    const before = await state(wardrobe)
    const privateSoul = before.souls.find(row => row.id === soulId)
    const pack = before.packs.find(row => row.id === packId)
    assert.equal(privateSoul.nftId,originalNft)
    assert.equal(privateSoul.owner,'nft')
    assert.ok(privateSoul.original)
    assert.ok(privateSoul.equipment)
    assert.notEqual(privateSoul.makerId,pack.makerId)
    assert.equal(privateSoul.makerVersion,1)

    await page.reload()
    await assertBlocked(page,wrongSource)
    if (width !== 320) await screenshot(page,width,'private-wardrobe-blocked')
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
    assert.equal(await page.locator('.wallet-button').innerText(),'Market Buyer')
    await assertBlocked(page,wrongWallet)
    if (width === 320) {
      await page.getByText('Market Buyer connected',{exact:true}).waitFor({state:'hidden'})
      await screenshot(page,width,'wrong-wallet-blocked')
    }
    const after = await state(page)
    assert.deepEqual(after.souls.find(row => row.id === soulId),privateSoul)
    assert.equal(privateSoul.packPasses?.[packId],undefined)
    assert.deepEqual(after.balances,before.balances)
    assert.deepEqual(after.requests,before.requests)
    assert.deepEqual(after.entitlements,before.entitlements)
    assert.deepEqual(errors,[])
    return {
      width,entryRoute,packRoute,targetRoute:targetUrl.hash,originalNft,soulId,joinRequest,wardrobeRequest,
      currentHolder:'NFT Holder',otherWallet:'Market Buyer',
      wardrobe:{makerId:privateSoul.makerId,release:privateSoul.makerVersion},
      pack:{id:pack.id,makerId:pack.makerId,release:pack.makerVersion,slots:pack.slots},
      freshJoin:wrongSource,afterEnablingWardrobe:wrongSource,otherWalletResult:wrongWallet,
      noCompatible,noPackRequests:true,noPackPass:true,noPayment:true,errors,
    }
  } finally {
    await context.close()
  }
}

try {
  const runs = []
  for (const width of [1440,390,320]) {
    const runResult = await run(width)
    runs.push(runResult)
    console.log(width + ' px · ' + runResult.soulId + ' · no Pack request, payment or pass')
  }
  await writeFile(new URL('fa692e8-result.json',import.meta.url),JSON.stringify({
    commit,archiveSha256,fingerprints,origin:base.href,date:'2026-11-17',runs,
  },null,2) + '\n')
} finally {
  await browser.close()
}
