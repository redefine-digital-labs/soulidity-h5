import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:18909/')
const out = process.env.JOURNEY_QA_OUTPUT || '/tmp/soul-pack-buyer'
const width = Number(process.env.VIEWPORT_WIDTH || 1440)
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')
const files = ['index.html','app.js','theme.css']
const fingerprint = Object.fromEntries(await Promise.all(files.map(async name => {
  const response = await fetch(new URL(name,origin))
  assert.equal(response.status,200,name)
  return [name,sha256(Buffer.from(await response.arrayBuffer()))]
})))
if (process.env.APP_SHA) assert.equal(fingerprint['app.js'],process.env.APP_SHA)
const fixture = JSON.parse(await readFile(new URL('../docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json',import.meta.url)))
const key = 'ac-so-journey-v1'
const soulId = 'SOUL-DEMO-TINY'
const packId = 'PACK-ARCHIVE'
const bodyId = 'ITEM-BODY-B'
const gearId = 'ITEM-GEAR-C'
const detail = '/so/soul/' + soulId
const wardrobe = '/so/wardrobe/' + soulId
const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
await mkdir(out,{recursive:true})
const runs = []
const actor = { seller:'OC Owner',buyer:'Market Buyer' }

async function replay(legacy) {
  const id = legacy ? 'revoked' : 'paid-pack'
  const context = await browser.newContext({ viewport:{ width,height:width < 600 ? 844 : 1000 } })
  assert.deepEqual(await context.storageState(),{ cookies:[],origins:[] })
  await context.route('**/*',route => {
    const url = route.request().url()
    return url.startsWith(origin.href) || url.startsWith('data:') || url.startsWith('blob:') ? route.continue() : route.abort()
  })
  const page = await context.newPage()
  page.setDefaultTimeout(6500)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const go = (route) => page.goto(new URL('#' + route,origin).href)
  const button = (label, root = page) => root.getByRole('button',{name:label,exact:typeof label === 'string'}).first()
  const click = name => button(name).click()
  const see = (text, root = page) => root.getByText(text,{exact:typeof text === 'string'}).first().waitFor()
  const db = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)),key)
  const soul = async () => (await db()).souls.find(soul => soul.id === soulId)
  const item = async (id) => (await db()).items.find(item => item.id === id)
  const req = () => new URL(page.url()).hash.split('/').at(-1)
  const wallet = page.locator('.wallet-button')
  const currentSlot = (part) => click(part + ' slot')
  const row = id => page.locator('.equipment-wallet-item').filter({ hasText:id })
  const receipt = async (title) => page.getByRole('heading',{name:title + ' · Success',exact:true}).waitFor()
  const approved = async (title) => {
    const id = req()
    await click('Approve and continue')
    await receipt(title)
    const r = (await db()).requests.find(row => row.id === id)
    assert.equal(r.status,'complete')
    return r
  }
  const walletTo = async name => {
    if ((await wallet.textContent())?.trim() === name) return
    await wallet.click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    await page.waitForFunction(name => document.querySelector('.wallet-button')?.textContent.trim() === name,name)
  }
  const take = async name => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),name)
    await page.screenshot({ path:out + '/' + id + '-' + name + '.jpg',fullPage:true,animations:'disabled',quality:87 })
  }
  const objectPurchase = async (id, type) => {
    await go('/so/item/' + id)
    await click('Buy ' + type)
    await click('Prepare purchase request')
    return approved('Buy ' + type)
  }
  const move = async (id, part, store) => {
    await go(wardrobe)
    await currentSlot(part)
    await button(store ? 'Transfer into Wardrobe' : 'Return to wallet',row(id)).click()
    await click('Continue to wallet review')
    return approved(store ? 'Transfer into Wardrobe' : 'Return Item to wallet')
  }
  const equip = async (id, part) => {
    await go(wardrobe)
    await currentSlot(part)
    await button('Select Style',row(id)).click()
    await click(/^(Equip|Replace) component$/)
    await see('Equipment updated.')
  }
  const review = () => page.getByRole('dialog').getByRole('region',{name:'Soul delivery list'})
  const prepareListing = async price => {
    await go('/so/mine')
    await button('Sell',page.locator('.portfolio-row').filter({hasText:soulId})).click()
    await page.getByLabel('Listing price (demo USDC)').fill(price)
  }
  const mark = async (price, name) => {
    await prepareListing(price)
    const text = await review().innerText()
    if (name) await take(name)
    await click('Continue to wallet review')
    return { text, record:await approved('List Soul') }
  }
  try {
    await go('/so/pack/' + packId)
    if (legacy) {
      await page.evaluate(({k,ledger}) => localStorage.setItem(k,JSON.stringify(ledger)),{k:key,ledger:fixture.ledger})
      await page.reload()
    } else {
      await walletTo(actor.buyer)
      await see('Create or acquire a compatible Soul first.')
      assert.equal(await button('Review Pack purchase').count(),0)
    }
    await walletTo(actor.seller)
    await go('/so/pack/' + packId)
    assert.equal(await page.getByLabel('Choose Soul').inputValue(),soulId)
    await click('Review Pack purchase')
    const pack = await approved('Purchase Pack for Soul')
    assert.equal(pack.results.packSoulId,soulId)
    assert.equal(pack.receipts[0].amount,4)
    const pass = pack.results.passId
    assert.equal((await soul()).packPasses[packId].id,pass)
    assert(!(await db()).entitlements['player/' + packId] || legacy)

    for (const item of [bodyId,gearId]) await objectPurchase(item,'Component')
    await move(bodyId,'Body',true)
    await move(gearId,'Gear',true)
    if (legacy) {
      assert.equal((await soul()).equippedItems.gear,fixture.itemId)
      await prepareListing('10')
      await see(/Confirm the wardrobe transfer of worn Item/)
      assert(await button('Continue to wallet review').isDisabled())
      await click('Cancel')
      await move(fixture.itemId,'Gear',true)
      assert.equal((await soul()).equippedItems.gear,fixture.itemId)
    } else {
      await equip(bodyId,'Body')
      await go(wardrobe + '/' + packId)
      await currentSlot('Gear')
      await see('Pack held by this Soul')
      await click('Archive Expedition Pack')
      await click('Replace selected')
      await see('Current · Archive Expedition Pack')
    }
    const first = await mark('10')
    assert(first.record.payload.deliveryManifest.items.some(item => item.id === gearId && item.wornIn === null))
    await go(wardrobe)
    await currentSlot('Gear')
    assert(await button('Return to wallet',row(gearId)).isDisabled())
    await walletTo(actor.buyer)
    await go(detail)
    await click('Buy Soul')
    await click('Prepare purchase request')
    const old = req()
    await walletTo(actor.seller)
    await see('Switch to the preparing demo wallet')
    await go(detail + '/listing')
    await click('Delist')
    await click('Continue to wallet review')
    const delist = await approved('Delist Soul')
    await move(gearId,'Gear',false)
    assert.equal((await item(gearId)).wardrobeSoulId,null)
    const listed = await mark('11.25','seller-delivery')
    const manifest = listed.record.payload.deliveryManifest
    assert(!manifest.items.some(item => item.id === gearId))
    assert(manifest.items.some(item => item.id === bodyId && item.wornIn === (legacy ? null : 'body')))
    assert.equal(manifest.paidPacks[0].passId,pass)
    const before = await soul()
    await walletTo(actor.buyer)
    await go('/request/' + old)
    await see(/Listing changed/)
    assert.equal(await button('Approve and continue').count(),0)
    await click('Review updated quote')
    await click('Buy Soul')
    assert.equal(await review().innerText(),listed.text)
    await take('buyer-delivery')
    await click('Prepare purchase request')
    assert.equal(await page.getByRole('region',{name:'Soul delivery list'}).innerText(),listed.text)
    const saleId = req()
    const beforeSale = await db()
    await page.getByLabel('Simulated wallet response').selectOption('unknown')
    await click('Approve and continue')
    await see('Result unknown')
    await page.reload()
    assert.equal((await soul()).owner,'player')
    assert.equal((await db()).balances.buyer,beforeSale.balances.buyer)
    await click('Query original transaction')
    await receipt('Buy Soul')
    const afterSale = await db()
    const sale = afterSale.requests.find(r => r.id === saleId)
    assert.equal(sale.receipts.length,1)
    assert.equal(sale.receipts[0].amount,11.25)
    assert.deepEqual(sale.results.deliveryManifest,manifest)
    assert.equal(sale.results.assetId,soulId)
    assert.equal(afterSale.balances.buyer,beforeSale.balances.buyer - 11.25)
    const buyerSoul = await soul()
    assert.equal(buyerSoul.owner,'buyer')
    assert.equal(buyerSoul.epoch,before.epoch + 1)
    for (const field of ['id','ocId','stateId','cover','wardrobeDefinition','equipment','equippedItems','packPasses','attachedPacks']) {
      assert.deepEqual(buyerSoul[field],before[field],field)
    }
    assert.equal((await item(bodyId)).owner,'buyer')
    assert.equal((await item(bodyId)).wardrobeSoulId,soulId)
    assert.equal((await item(gearId)).owner,'player')
    assert.equal(afterSale.requests.find(r => r.id === old).receipts.length,0)
    await take('buyer-receipt')
    await click('My Souls')
    const holding = page.locator('.portfolio-row').filter({hasText:soulId})
    await holding.waitFor()
    assert.deepEqual(await holding.getByRole('button').allTextContents(),['Manage','Sell'])
    await button('Manage',holding).click()
    await click('Open Wardrobe')
    await currentSlot('Body')
    await row(bodyId).waitFor()
    await see(legacy ? /Stored in wardrobe/ : /Worn in body/,row(bodyId))
    await take('buyer-wardrobe-body')
    await currentSlot('Gear')
    if (legacy) {
      await see(/Current ·.*Signal/)
      assert.equal((await item(fixture.itemId)).owner,'buyer')
      await take('buyer-revoked-still-worn')
      await click('Unequip Gear')
      await see(/cannot be put back on/)
      await take('buyer-revocation-warning')
      await click('Confirm equipment removal')
      await page.reload()
      await currentSlot('Gear')
      await see(/Stored in wardrobe/,row(fixture.itemId))
      await see(/admission was revoked/,row(fixture.itemId))
      assert(await button('Select Style',row(fixture.itemId)).isDisabled())
      await take('buyer-revoked-reinstall-blocked')
      await go('/ac/product/' + fixture.productId)
      await see(/admission was revoked/)
      assert(await button('Review issuance').isDisabled())
      await take('revoked-issuance-blocked')
    } else {
      await see('Current · Archive Expedition Pack')
      await click('Unequip Gear')
      await see('Current · Empty')
    }
    await go(wardrobe + '/' + packId)
    await currentSlot('Gear')
    await see('Pack held by this Soul')
    await see(pass + ' · ' + soulId)
    await click('Archive Expedition Pack')
    await click(/^(Equip|Replace) selected$/)
    await page.reload()
    await currentSlot('Gear')
    await see('Current · Archive Expedition Pack')
    assert.equal((await soul()).packPasses[packId].id,pass)
    assert.equal((await db()).requests.filter(r => r.kind === 'packAccess' && r.status === 'complete' && r.payload.packId === packId).length,1)
    await take('buyer-pack-in-use')
    await walletTo(actor.seller)
    await go(wardrobe)
    await see('Connect the current owner to view or change equipped appearance.')
    await go('/so/mine/components')
    await page.locator('.portfolio-component').filter({hasText:gearId}).waitFor()
    assert.equal(await page.locator('.portfolio-component').filter({hasText:bodyId}).count(),0)
    await take('seller-wallet')
    await go('/request/' + pack.id)
    await receipt('Purchase Pack for Soul')
    await go('/request/' + sale.id)
    await see('Switch to the preparing demo wallet')
    assert.deepEqual(errors,[])
    runs.push({ id, seller:'player', buyer:'buyer', soul:soulId, pack:packId, pass, packReceipt:pack.id, priorListing:first.record.id, delist:delist.id,
      listing:listed.record.id, staleBuy:old, sale:sale.id, receipt:sale.receipts[0].ref, price:11.25, manifest, historical:legacy ? {product:fixture.productId,item:fixture.itemId,revoke:fixture.revoke} : null,
      buyerPackUsedAfterRemoval:true, buyerPurchasedAgain:false, sellerRetained:gearId, errors })
  } catch (e) {
    console.error(id,page.url(),await page.locator('main').innerText().catch(() => ''))
    await take('failed').catch(()=>{})
    throw e
  } finally {
    await context.close()
  }
}

try {
  for (const flag of (process.env.SCENARIO === 'legacy' ? [true] : process.env.SCENARIO === 'fresh' ? [false] : [false,true])) await replay(flag)
  console.log(runs.map(run => [run.id,run.soul,run.sale,run.historical?.item]))
} finally {
  await writeFile(out + '/result.json',JSON.stringify({ origin:origin.href, browser:browser.version(), width, fingerprint,runs },null,2) + '\n')
  await browser.close()
}
