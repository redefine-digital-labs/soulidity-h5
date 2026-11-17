import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:8838/'
const evidence = process.env.ROLE_18_QA_OUTPUT || '/tmp/role-18-soul-delivery'
const ledgerKey = 'ac-so-journey-v1'
const soulId = 'SOUL-DEMO-TINY'
const soulPath = '/so/soul/' + soulId
const wardrobe = '/so/wardrobe/' + soulId
const packId = 'PACK-ARCHIVE'
const packPath = '/so/pack/' + packId
const seller = 'OC Owner'
const buyer = 'Market Buyer'
const viewport = {width:Number(process.env.ROLE_18_VIEWPORT || 390),height:844}

await mkdir(evidence,{recursive:true})
const appHash = createHash('sha256').update(Buffer.from(await (await fetch(new URL('app.js',origin))).arrayBuffer())).digest('hex')
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const faults = []
async function open(name,ledger) {
  const context = await browser.newContext({viewport})
  if (ledger) {
    await context.addInitScript(({key,record}) => {
      if (location.protocol === 'http:' && !localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(record))
    },{key:ledgerKey,record:ledger})
  }
  const page = await context.newPage()
  page.setDefaultTimeout(5500)
  page.on('pageerror',error => faults.push(name + ': ' + error.message))
  const go = route => page.goto(origin + '#' + route)
  const button = (name,scope = page) => scope.getByRole('button',{name,exact:true}).first()
  const click = (name,scope) => button(name,scope).click()
  const see = (text,scope = page) => scope.getByText(text,{exact:typeof text === 'string'}).first().waitFor()
  const field = name => page.getByLabel(name,{exact:true}).first()
  const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),ledgerKey)
  const soul = async () => (await db()).souls.find(row => row.id === soulId)
  const component = id => page.locator('.equipment-wallet-item').filter({hasText:id})
  const manifest = () => page.getByRole('region',{name:'Soul delivery'}).innerText()
  const shot = async (label,delivery = false) => {
    if (delivery) await page.getByRole('region',{name:'Soul delivery'}).scrollIntoViewIfNeeded()
    await page.screenshot({path:evidence + '/' + label + '.png',animations:'disabled',fullPage:!delivery})
  }
  const title = name => page.getByRole('heading',{name,exact:true}).first().waitFor()
  async function role(name) {
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    await page.reload()
    assert.equal(await page.locator('.wallet-button').textContent(),name)
  }
  async function settle(name,phases = 1) {
    await page.waitForURL('**/#/request/**')
    const id = new URL(page.url()).hash.split('/').at(-1)
    for (let i = 0; i < phases; i++) await click('Approve and continue')
    await title(name + ' · Success')
    const result = (await db()).requests.find(r => r.id === id)
    assert.equal(result.status,'complete')
    return result
  }
  async function buy(type) {
    await click('Buy ' + type)
    await click('Prepare purchase request')
    return settle('Buy ' + type)
  }
  async function transfer(part,id,action) {
    await go(wardrobe)
    await click(part + ' slot')
    await click(action,component(id))
    await click('Continue to wallet review')
    return settle(action)
  }
  async function startListing(price) {
    await go('/so/mine/souls')
    const row = page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})})
    await click('Sell',row)
    await field('Listing price (demo USDC)').fill(price)
  }
  async function fit() {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    const dialog = page.getByRole('dialog')
    if (await dialog.count()) {
      const rect = await dialog.boundingBox()
      assert(rect && rect.x >= 0 && rect.x + rect.width <= viewport.width + 1)
    }
  }
  return {context,page,go,button,click,see,field,db,soul,component,manifest,shot,title,role,settle,buy,transfer,startListing,fit}
}

async function replay() {
  const c = await open('delivery')
  const {page,go,click,see,field,role,db,soul,component,manifest,shot,settle,buy,transfer,startListing} = c
  await go(packPath)
  await role(buyer)
  await see(/Connect the owner of a compatible Soul/)
  assert.equal(await c.button('Review Pack purchase').count(),0)
  await role(seller)
  assert.equal(await field('Target Soul').inputValue(),soulId)
  await click('Review Pack purchase')
  const pass = await settle('Purchase Pack access')
  await see('Bound Soul')
  await see(soulId)
  await shot('01-paid-pack-receipt')
  await click('Open Wardrobe')
  await click('Gear slot')
  await click('Archive Expedition Pack')
  await click('Replace selected')
  assert.equal((await soul()).equipment.gear,packId)

  for (const id of ['ITEM-BODY-B','ITEM-GEAR-C']) {
    await go('/so/item/' + id)
    await buy('Component')
  }
  await role(buyer)
  await go('/ac/items/MAKER-TINY/v1')
  await field('Target wardrobe Part').selectOption('gear')
  await field('New Product style label').fill('Seller audit gear')
  await field('Upload Component PNG').setInputFiles('dist/assets/layers/gear-c.png')
  await see('Seller audit gear')
  await field('Product name').fill('Seller audit gear')
  await click('Review Item Product')
  await click('Prepare storage and publication')
  await settle('Publish Item Product',2)
  await click('Open Item Product')
  await field('Recipient demo wallet').selectOption('player')
  await click('Review issuance')
  await click('Continue to wallet review')
  const issued = await settle('Issue owned Item')
  const retained = issued.results.assetId
  await role(seller)
  const deposits = []
  for (const [part,id] of [['Body','ITEM-BODY-B'],['Gear','ITEM-GEAR-C'],['Gear',retained]]) {
    deposits.push((await transfer(part,id,'Transfer into Wardrobe')).id)
  }
  await go(wardrobe)
  await click('Body slot')
  await click('Select Style',component('ITEM-BODY-B'))
  await click('Equip component')
  assert.equal((await soul()).equippedItems.body,'ITEM-BODY-B')
  const appearance = (await soul()).equipment

  await startListing('14')
  const initialManifest = await manifest()
  assert.match(initialManifest,/ITEM-BODY-B · Equipped/)
  assert.match(initialManifest,/ITEM-GEAR-C · Stored/)
  assert.match(initialManifest,new RegExp(retained + ' · Stored'))
  await click('Continue to wallet review')
  await click('Cancel review')
  assert.equal((await soul()).price,null)
  assert.deepEqual((await soul()).equipment,appearance)
  await click('Resume original request')
  const initialListing = await settle('List Soul')
  assert.deepEqual((await soul()).equipment,appearance)
  await go(soulPath)
  await click('Delist')
  await click('Continue to wallet review')
  const delisting = await settle('Delist Soul')
  assert.equal((await soul()).price,null)
  assert.deepEqual((await soul()).equipment,appearance)

  const reclaimed = await transfer('Gear',retained,'Take back to wallet')
  await go('/so/mine/components')
  await see(retained)
  await startListing('14')
  const sellerManifest = await manifest()
  assert(!sellerManifest.includes(retained))
  assert(sellerManifest.includes(pass.results.passId))
  await c.fit()
  await shot('02-seller-listing',true)
  await click('Continue to wallet review')
  assert.equal(await manifest(),sellerManifest)
  const listing = await settle('List Soul')
  assert.deepEqual((await soul()).equipment,appearance)

  await role(buyer)
  await go(soulPath)
  await click('Buy Soul')
  const buyerManifest = await manifest()
  assert.equal(buyerManifest,sellerManifest)
  await c.fit()
  await shot('03-buyer-quote',true)
  const buyerBefore = (await db()).balances.buyer
  await click('Prepare purchase request')
  assert.equal(await manifest(),sellerManifest)
  await field('Simulated wallet response').selectOption('unknown')
  await click('Approve and continue')
  const payment = new URL(page.url()).hash.split('/').at(-1)
  await see('Result unknown')
  assert.equal((await db()).balances.buyer,buyerBefore)
  await page.reload()
  await click('Query original transaction')
  await c.title('Buy Soul · Success')
  const sale = (await db()).requests.find(r => r.id === payment)
  assert.equal(sale.receipts.length,1)
  assert.equal(await manifest(),sellerManifest)
  assert.deepEqual(sale.payload.delivery,listing.payload.delivery)
  const buyerAfter = (await db()).balances.buyer
  assert.equal(buyerAfter,buyerBefore - 14)
  await shot('04-buyer-delivery')
  await go('/so/mine/souls')
  await see(soulId)
  await click('Manage',page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})}))
  await click('Open Wardrobe')
  await page.reload()
  await click('Body slot')
  await see(/ITEM-BODY-B · Equipped here/)
  await shot('05-buyer-wearing')
  await click('Gear slot')
  await see(/ITEM-GEAR-C · Stored in this Wardrobe/)
  await go(packPath)
  await see(pass.results.passId)
  assert.equal(await c.button('Review Pack purchase').count(),0)
  assert.deepEqual((await soul()).equipment,appearance)
  assert.equal((await soul()).owner,'buyer')
  assert.equal((await soul()).paidPackPasses[packId].id,pass.results.passId)
  await click('Open Wardrobe · TINY Starfarer')
  await click('Gear slot')
  await click('Unequip Gear')
  await click('Archive Expedition Pack')
  await click('Equip selected')
  assert.equal((await soul()).equipment.gear,packId)


  await role(seller)
  await go('/so/mine/souls')
  assert.equal(await page.getByText(soulId,{exact:true}).count(),0)
  await go(wardrobe)
  assert.equal(await c.button('Body slot').count(),0)
  await go('/so/mine/components')
  await see(retained)
  for (const id of ['ITEM-BODY-B','ITEM-GEAR-C']) assert.equal(await page.getByText(id,{exact:true}).count(),0)
  await shot('06-seller-retained-component')
  await go('/request/' + pass.id)
  await c.title('Purchase Pack access · Success')
  await go('/request/' + listing.id)
  await c.title('List Soul · Success')
  await go('/so/mine/activity')
  const sellerBefore = (await db()).balances.player
  await click('Withdraw earnings')
  const withdrawal = await settle('Withdraw demo earnings')
  const ledger = await db()
  assert.equal(ledger.items.find(item => item.id === retained).owner,'player')
  for (const id of ['ITEM-BODY-B','ITEM-GEAR-C']) assert.equal(ledger.items.find(item => item.id === id).owner,'buyer')
  assert.equal(ledger.withdrawals.player,13.37)
  assert.equal(ledger.balances.player,Math.round((sellerBefore+13.37)*100)/100)
  await shot('07-seller-withdrawal')
  await c.context.close()
  return {soulId,packId,pass:pass.results.passId,passRequest:pass.id,deposits,initialListing:initialListing.id,delisting:delisting.id,
    reclaimed:reclaimed.id,retained,listing:listing.id,buyerRequest:sale.id,buyerPurchaseBalance:[buyerBefore,buyerAfter],buyerFinalBalance:ledger.balances.buyer,
    withdrawal:withdrawal.id,sellerBalance:[sellerBefore,ledger.balances.player],withdrawn:ledger.withdrawals.player, delivery:listing.payload.delivery}
}

async function legacy() {
  const record = JSON.parse(await readFile('docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json','utf8'))
  const {productId,itemId,revoke,ledger} = record
  const c = await open('legacy',ledger)
  const {go,click,see,role,soul,component,shot,settle,buy,transfer,startListing} = c
  await go(wardrobe)
  assert.equal((await soul()).equippedItems.gear,itemId)
  await transfer('Gear',itemId,'Transfer into Wardrobe')
  await startListing('16')
  assert.match(await c.manifest(),new RegExp(itemId + ' · Equipped'))
  await click('Continue to wallet review')
  await settle('List Soul')
  await role(buyer)
  await go(soulPath)
  const sale = await buy('Soul')
  await go(wardrobe)
  await c.page.reload()
  await click('Gear slot')
  assert.equal((await soul()).equippedItems.gear,itemId)
  await see(/Equipped here/,component(itemId))
  await shot('08-legacy-mount-after-sale')
  await click('Unequip Gear')
  await see(/You cannot equip it again/)
  await shot('09-legacy-removal-warning')
  await click('Confirm equipment change')
  await c.page.reload()
  await click('Gear slot')
  await see(/Stored in this Wardrobe/,component(itemId))
  assert.equal((await soul()).equippedItems.gear,undefined)
  assert(await c.button('Select Style',component(itemId)).isDisabled())
  await shot('10-legacy-new-placement-blocked')
  await go('/ac/product/' + productId)
  await see(/External Product admission was revoked/)
  assert(await c.button('Review issuance').isDisabled())
  assert.equal((await c.db()).requests.find(request => request.id === revoke).status,'complete')
  await shot('11-legacy-issuance-blocked')
  await c.context.close()
  return {productId,itemId,revoke,sale:sale.id}
}

try {
  const result = { browser:browser.version(),origin,viewport,appHash, delivery:await replay(),legacy:await legacy() }
  assert.deepEqual(faults,[])
  await writeFile(evidence + '/result.json',JSON.stringify(result,null,2) + '\n')
  console.log(JSON.stringify(result,null,2))
} catch (error) {
  for (const context of browser.contexts()) for (const page of context.pages()) {
    console.error(page.url(),(await page.locator('main').first().innerText({timeout:1000}).catch(()=>'' )).slice(-3500))
    await page.screenshot({path:evidence + '/failure.png',fullPage:true}).catch(()=>{})
  }
  console.error(faults)
  throw error
} finally {
  await browser.close()
}
