import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const base = new URL(process.env.H5_BASE ?? 'http://127.0.0.1:8931/')
const commit = '7ff640852ada1efd62ec36f37b5b1da9411e75ae'
const fingerprints = {
  'app.js':'1eb47e21e3342fa0444164341d677f826f571d22056e69fb73e7a25ee48fe6b4',
  'journeys/index.html':'e21547526e0767270f974cf9eefa207e351cb257aa7f00d2d88ac2b2f3a00a63',
}
for (const [path, expected] of Object.entries(fingerprints)) {
  const response = await fetch(new URL(path,base))
  assert.equal(response.status,200)
  assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'),expected)
}

const screens = new URL('./screens/',import.meta.url)
await mkdir(screens,{recursive:true})
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const button = (page,name) => page.getByRole('button',{name,exact:true}).first()
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const show = (page,text) => page.getByText(text,{exact:true}).first().waitFor()
const packId = 'PACK-ARCHIVE'
const nftId = 'NFT-STARFARER-001'

try {
  const context = await browser.newContext({viewport:{width:1440,height:1060}})
  context.setDefaultTimeout(10000)
  const errors = []
  context.on('page',page => page.on('pageerror',error => errors.push(error.message)))
  const entry = await context.newPage()
  assert.equal((await entry.goto(new URL('journeys/index.html#12-nft-join',base).href)).status(),200)
  assert.equal(await entry.evaluate(() => localStorage.length),0)
  const entryAction = entry.locator('#role-route')
  await entryAction.waitFor()
  const [page] = await Promise.all([entry.waitForEvent('popup'),entryAction.click()])
  await page.getByRole('heading',{name:'Select your NFT',exact:true}).waitFor()
  assert.equal(await page.locator('.wallet-button').innerText(),'NFT Holder')
  await page.getByRole('button',{name:/TINY Starfarer Original/}).click()
  await button(page,'Continue').click()
  await page.getByLabel('Soul Character',{exact:true}).fill('Role 12 · original NFT and Pack boundary')
  await page.getByLabel('Founding Memory',{exact:true}).fill('This NFT has its own provenance.')
  await button(page,'Continue').click()
  await button(page,'Review fees & continue').click()
  await button(page,'Approve and continue').click()
  await button(page,'Approve and continue').click()
  await page.getByRole('heading',{name:'Personal Join · Success',exact:true}).waitFor()
  const soulId = await page.getByTestId('result-soul').innerText()
  const before = await state(page)
  const soul = before.souls.find(row => row.id === soulId)
  const pack = before.packs.find(row => row.id === packId)
  assert.equal(soul.nftId,nftId)
  assert.equal(soul.owner,'nft')
  assert.equal(soul.original,null)
  const compatible = before.souls.filter(row => row.owner === 'nft' && row.original && row.makerId === pack.makerId && row.makerVersion === pack.makerVersion)
  assert.equal(compatible.length,0)

  await page.getByRole('link',{name:'Market',exact:true}).filter({visible:true}).first().click()
  await button(page,'Expansion Packs').click()
  await page.getByRole('link',{name:/Archive Expedition Pack/}).first().click()
  const offer = new URL(page.url()).hash
  assert.equal(offer,'#/so/pack/' + packId)
  await show(page,'This wallet can use the Pack in Player for the pinned Maker. Equip on a Soul from that same release after acquiring access.')
  await button(page,'Review Pack purchase').click()
  await show(page,'One-time wallet access')
  const review = new URL(page.url()).hash
  const requestId = review.split('/').at(-1)
  await page.screenshot({path:fileURLToPath(new URL('7ff6408-wallet-review.png',screens)),animations:'disabled'})
  await button(page,'Approve and continue').click()
  await button(page,'Open Pack release').waitFor()
  const after = await state(page)
  const request = after.requests.find(row => row.id === requestId)
  const pass = after.entitlements['nft/' + packId]
  assert.equal(request.kind,'packAccess')
  assert.equal(request.payload.packId,packId)
  assert.equal(request.payload.soulId,undefined)
  assert.equal(pass.owner,'nft')
  assert.equal(pass.soulId,undefined)
  assert.deepEqual(after.souls.find(row => row.id === soulId),soul)
  assert.equal(before.balances.nft - after.balances.nft,4)
  await button(page,'Open Pack release').click()
  await page.reload()
  await show(page,pass.id)
  assert.equal(await page.getByRole('button',{name:/Open Wardrobe/}).count(),0)
  await page.screenshot({path:fileURLToPath(new URL('7ff6408-wallet-pass.png',screens)),animations:'disabled'})

  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
  assert.equal(await page.locator('.wallet-button').innerText(),'Market Buyer')
  await button(page,'Review Pack purchase').waitFor()
  assert.equal(await page.getByText(pass.id,{exact:true}).count(),0)
  assert.equal((await state(page)).entitlements['buyer/' + packId],undefined)
  assert.deepEqual(errors,[])
  await writeFile(new URL('7ff6408-result.json',import.meta.url),JSON.stringify({
    commit,fingerprints,origin:base.href,entry:'#12-nft-join',offer,review,nftId,soulId,requestId,
    account:'NFT Holder',pack:{id:pack.id,makerId:pack.makerId,release:pack.makerVersion,slots:pack.slots},
    compatibleSoulCount:compatible.length,paymentDemoUsdc:4,
    pass,otherWallet:'Market Buyer',otherWalletHeldPass:false,joinedSoulUnchanged:true,errors,
  },null,2) + '\n')
  console.log(commit + ' · ' + soulId + ' · ' + requestId + ' · ' + pass.id)
} finally {
  await browser.close()
}
