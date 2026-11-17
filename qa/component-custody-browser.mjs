import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:8757/')
const output = process.env.JOURNEY_QA_OUTPUT || 'qa/screens/component-custody'
const width = Number(process.env.QA_WIDTH || 390)
const fixturePath = new URL('../docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json',import.meta.url)
const { ledger, sourceGit, itemId:revoked, productId, soulId, revoke } = JSON.parse(await readFile(fixturePath,'utf8'))
const ledgerKey = 'ac-so-journey-v1'
const soulPath = '/so/soul/' + soulId
const wardrobe = '/so/wardrobe/' + soulId
const retained = 'ITEM-BODY-B'
const stored = 'ITEM-GEAR-C'
const packId = 'PACK-ARCHIVE'
const receipts = {}
const faults = []
const fingerprint = async path => {
  const response = await fetch(new URL(path,origin))
  assert(response.ok,`Cannot read ${path}: ${response.status}`)
  return createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
}
const appSha256 = await fingerprint('app.js')

await mkdir(output,{recursive:true})
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const page = await browser.newPage({ viewport:{width,height:900} })
page.setDefaultTimeout(10000)
page.on('pageerror',error => faults.push(error.message))
await page.addInitScript(({key,state}) => {
  if (location.protocol === 'http:' && !localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(state))
},{ key:ledgerKey,state:ledger })

const go = path => page.goto(String(origin) + '#' + path)
const button = name => page.getByRole('button',{name,exact:typeof name === 'string'}).first()
const click = name => button(name).click()
const shown = text => page.getByText(text,{exact:typeof text === 'string'}).first().waitFor()
const field = name => page.getByLabel(name,{exact:true})
const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),ledgerKey)
const item = async id => (await db()).items.find(row => row.id === id)
const soul = async (id = soulId) => (await db()).souls.find(row => row.id === id)
async function screenshot(name) {
  await page.screenshot({path:output + '/' + name + '.jpg',animations:'disabled',quality:90})
  if (name !== 'failed') assert(await page.evaluate(() =>
    document.documentElement.scrollWidth <= window.innerWidth + 1), 'Horizontal page overflow at ' + name)
}
const component = id => page.locator('.equipment-wallet-item').filter({hasText:id})
const itemButton = (id,name) => component(id).getByRole('button',{name,exact:typeof name === 'string'})
const ownedSoul = () => page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})})
const inventory = id => page.getByRole('region',{name:'Soul wardrobe inventory'}).locator('.inline-item').filter({hasText:id})
const delivery = () => page.getByRole('dialog').getByRole('region',{name:'Soul delivery',exact:true}).innerText()

async function switchWallet(name) {
  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
  assert.equal(await page.locator('.wallet-button').textContent(),name)
}
async function settle(name,phases = 1) {
  await page.waitForURL('**/#/request/**')
  const id = new URL(page.url()).hash.split('/').at(-1)
  for (let phase = 0; phase < phases; phase++) await click('Approve and continue')
  await page.getByRole('heading',{name:name + ' · Success',exact:true}).waitFor()
  const request = (await db()).requests.find(row => row.id === id)
  assert.equal(request.status,'complete')
  assert.equal(request.receipts.length,phases)
  return request
}
async function buyItem(id) {
  await go('/so/item/' + id)
  await click('Buy Component')
  await click('Prepare purchase request')
  const request = await settle('Buy Component')
  assert.equal(request.results.assetId,id)
  return request.id
}
async function move(id,direction) {
  const depositing = direction === 'deposit'
  if (depositing) await itemButton(id,'Store in wardrobe').click()
  else await inventory(id).getByRole('button',{name:'Return to wallet',exact:true}).click()
  await click('Review inventory move')
  return (await settle(depositing ? 'Store Item in Soul wardrobe' : 'Return Item to wallet')).id
}
async function openGear(id = soulId) {
  await go('/so/wardrobe/' + id)
  await click('Gear slot')
}
async function reviewSoulList() {
  await go('/so/mine/souls')
  await ownedSoul().getByRole('button',{name:'Sell',exact:true}).click()
  await page.getByRole('dialog',{name:'List Soul',exact:true}).waitFor()
  await field('Listing price (demo USDC)').fill('12.50')
  return delivery()
}
async function issueComponent() {
  await go('/ac/items/MAKER-TINY/v1')
  await field('Target wardrobe Part').selectOption('body')
  await field('New Product style label').fill('V1 Transit')
  await field('Upload Component PNG').setInputFiles('dist/assets/layers/body-b.png')
  await shown('V1 Transit')
  await field('Product name').fill('V1 Transit Coat')
  await click('Review Item Product')
  await click('Prepare storage and publication')
  receipts.publish = (await settle('Publish Item Product',2)).id
  await click('Open Item Product')
  await field('Recipient demo wallet').selectOption('player')
  await click('Review issuance')
  await click('Continue to wallet review')
  const issued = await settle('Issue owned Item')
  receipts.issue = issued.id
  return issued.results.assetId
}

try {
  await go(soulPath)
  assert.equal(await page.locator('.wallet-button').textContent(),'OC Owner')
  assert.equal((await soul()).equippedItems.gear,revoked)

  receipts.retainedPurchase = await buyItem(retained)
  receipts.storedPurchase = await buyItem(stored)
  const retrieved = await issueComponent()

  await go(wardrobe + '/' + retained)
  await itemButton(retained,'Select Style').click()
  await click('Try component')
  assert.equal((await item(retained)).wardrobeSoulId || null,null)
  assert.equal((await soul()).equippedItems.body,undefined)
  await screenshot('01-wallet-preview')

  await switchWallet('Market Buyer')
  await go('/so/pack/' + packId + '/' + soulId)
  await shown(/Acquire or complete a compatible Soul/)
  assert.equal(await button('Review Paid Pack purchase').count(),0)
  await switchWallet('OC Owner')
  await go('/so/pack/' + packId + '/' + soulId)
  await click('Review Paid Pack purchase')
  const packPurchase = await settle('Purchase Paid Pack')
  receipts.paidPack = packPurchase.id
  const passId = packPurchase.results.passId
  assert(passId)
  await go(wardrobe + '/' + packId)
  await shown('Pack owned · ' + passId)
  await button('Choose slot for this Style').waitFor()

  await openGear()
  assert.equal((await item(revoked)).wardrobeSoulId,soulId)
  await component(revoked).getByText(/Equipped here|Worn/).waitFor()
  assert.equal((await soul()).equippedItems.gear,revoked)
  receipts.store = await move(stored,'deposit')
  assert.equal((await item(stored)).wardrobeSoulId,soulId)
  assert.equal((await soul()).equippedItems.gear,revoked)

  await go(wardrobe + '/' + retrieved)
  receipts.depositThenRetrieve = await move(retrieved,'deposit')
  await go('/so/item/' + stored)
  await shown(/return (this Component|it) to your wallet/i)
  assert.equal(await button('List Component').count(),0)
  await screenshot('02-bound-item-market-gate')

  const initialDelivery = await reviewSoulList()
  for (const id of [revoked,stored,retrieved]) assert(initialDelivery.includes(id),initialDelivery)
  assert(!initialDelivery.includes(retained),initialDelivery)
  await click('Continue to wallet review')
  receipts.firstListing = (await settle('List Soul')).id
  await openGear()
  assert(await inventory(stored).getByRole('button',{name:'Return to wallet',exact:true}).isDisabled())
  assert.equal((await soul()).equippedItems.gear,revoked)

  await go('/so/mine/souls')
  await ownedSoul().getByRole('button',{name:'Manage listing',exact:true}).click()
  await click('Delist')
  await click('Continue to wallet review')
  receipts.delist = (await settle('Delist Soul')).id
  await go(wardrobe + '/' + retrieved)
  receipts.retrieve = await move(retrieved,'withdraw')
  assert.equal((await item(retrieved)).wardrobeSoulId || null,null)
  assert.equal((await item(retrieved)).owner,'player')

  const sellerDelivery = await reviewSoulList()
  for (const id of [revoked,stored,passId]) assert(sellerDelivery.includes(id),sellerDelivery)
  for (const id of [retained,retrieved]) assert(!sellerDelivery.includes(id),sellerDelivery)
  await screenshot('03-seller-delivery')
  await click('Continue to wallet review')
  const listing = await settle('List Soul')
  receipts.relist = listing.id

  await switchWallet('Market Buyer')
  await go(soulPath)
  await click('Buy Soul')
  assert.equal(await delivery(),sellerDelivery)
  await screenshot('04-buyer-matching-delivery')
  await click('Prepare purchase request')
  const sale = await settle('Buy Soul')
  receipts.soulSale = sale.id
  assert.equal(sale.results.assetId,soulId)
  assert.deepEqual(sale.payload.wardrobeDelivery,listing.payload.wardrobeDelivery)
  assert.deepEqual(sale.results.wardrobeDelivery,listing.payload.wardrobeDelivery)

  await go('/so/mine/souls')
  await ownedSoul().getByRole('button',{name:'Manage',exact:true}).click()
  assert.equal(await page.getByTestId('detail-soul').textContent(),soulId)
  await click('Open Wardrobe')
  await page.reload()
  await click('Gear slot')
  await component(revoked).getByText(/Equipped here|Worn/).waitFor()
  await component(stored).getByText(/Stored/).waitFor()
  assert.equal((await soul()).owner,'buyer')
  assert.equal((await soul()).equippedItems.gear,revoked)
  for (const id of [revoked,stored]) {
    assert.equal((await item(id)).owner,'buyer')
    assert.equal((await item(id)).wardrobeSoulId,soulId)
    assert.equal((await db()).items.filter(row => row.id === id).length,1)
  }
  await screenshot('05-buyer-current-and-stored')

  await go(wardrobe + '/' + packId)
  await shown('Pack owned · ' + passId)
  await button('Choose slot for this Style').waitFor()
  await openGear()

  await click('Unequip Gear')
  await page.getByRole('dialog').getByText(/cannot be equipped again/i).waitFor()
  await screenshot('06-revoked-removal-warning')
  await click('Confirm removal')
  await component(revoked).getByText(/Stored/).waitFor()
  await component(revoked).getByText(/admission was revoked/i).waitFor()
  assert(await itemButton(revoked,'Select Style').isDisabled())
  assert.equal((await soul()).equippedItems.gear,undefined)
  assert.equal((await item(revoked)).wardrobeSoulId,soulId)
  await screenshot('07-revoked-stored-reinstall-blocked')
  await go(wardrobe + '/' + packId)
  await click('Choose slot for this Style')
  await click('Archive Expedition Pack')
  await click('Equip selected')
  assert.equal((await soul()).equipment.gear,packId)
  assert.equal((await soul()).packPasses[packId].id,passId)
  await screenshot('11-buyer-used-transferred-pack')
  receipts.revokedRetrieve = await move(revoked,'withdraw')
  assert.equal((await item(revoked)).wardrobeSoulId || null,null)

  await go('/ac/product/' + productId)
  await shown(/External Product admission was revoked/)
  assert(await button('Review issuance').isDisabled())
  assert.equal((await db()).requests.find(row => row.id === revoke).status,'complete')
  await screenshot('08-revoked-new-issuance-blocked')

  await go('/ac/player/MAKER-TINY/v2')
  await click('Start making')
  await click('Export & Complete')
  await click('Player Complete')
  const complete = await settle('Player Complete',2)
  const wrongReleaseSoul = complete.results.soulId
  receipts.wrongReleaseSoul = complete.id
  await openGear(wrongReleaseSoul)
  assert.equal((await soul(wrongReleaseSoul)).makerVersion,2)
  await component(revoked).getByText('Different Maker or release').waitFor()
  assert(await itemButton(revoked,'Select Style').isDisabled())
  await screenshot('09-wrong-release-blocked')

  await go('/so/item/' + revoked)
  await click('List Component')
  await field('Listing price (demo USDC)').fill('9.50')
  await click('Continue to wallet review')
  receipts.revokedList = (await settle('List Component')).id
  await switchWallet('OC Owner')
  await go(wardrobe)
  await shown(/Connect the current owner/)
  assert.equal(await button('Gear slot').count(),0)
  await go('/so/mine/components')
  for (const id of [retained,retrieved]) await shown(id)
  assert.equal(await page.getByText(stored,{exact:true}).count(),0)
  await screenshot('10-seller-wallet-items')
  receipts.revokedResale = await buyItem(revoked)
  assert.equal((await item(revoked)).owner,'player')
  assert.equal((await item(revoked)).wardrobeSoulId || null,null)
  await go('/request/' + receipts.soulSale)
  await shown(/Switch to the preparing demo wallet/)
  await go('/request/' + receipts.relist)
  await page.getByRole('heading',{name:'List Soul · Success',exact:true}).waitFor()
  assert.deepEqual(faults,[])
  const result = { status:'passed',origin:String(origin),width,appSha256,sourceGit,soulId,wrongReleaseSoul,productId,
    pack:{id:packId,passId},items:{revoked,stored,retained,retrieved},revoke,roles:['OC Owner','Market Buyer'],receipts,sellerDelivery }
  await writeFile(output + '/result.json',JSON.stringify(result,null,2) + '\n')
  console.log(JSON.stringify(result,null,2))
} catch (error) {
  await screenshot('failed')
  await writeFile(output + '/failure.txt',page.url() + '\n' + error.stack + '\n\n' + await page.locator('body').innerText())
  throw error
} finally {
  await browser.close()
}
