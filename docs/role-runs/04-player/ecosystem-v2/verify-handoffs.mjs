import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const origin = new URL(process.env.H5_URL || 'http://127.0.0.1:8874/')
const output = fileURLToPath(new URL('./screens/2026-11-17/',import.meta.url))
const commit = 'e272e25c77d5982c87e3b03c18e0b6afb172f670'
const fingerprints = {
  'app.js':'5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687',
  'theme.css':'5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3',
  'journeys/index.html':'2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb',
  'journeys/catalog.json':'a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e',
  'journeys/manifest.json':'be435864623d35bb57416e10404a556b59e6b8da4fec249d9d54a1a71b688f70',
}
for (const [file,expected] of Object.entries(fingerprints)) {
  const response = await fetch(new URL(file,origin))
  assert(response.ok,file)
  assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'),expected,file)
}
const launch = { executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true }
const browser = await chromium.launch(launch)
const observations = []
const errors = []
const maker = 'MAKER-TINY'
const pack = 'PACK-ARCHIVE'
const player = '/ac/player/' + maker + '/v1'
const title = 'TINY Pack Transfer'
await mkdir(output,{recursive:true})

async function replay(width) {
  const context = await browser.newContext({viewport:{width,height:width === 1440 ? 1000 : 844}})
  try {
    const directory = await context.newPage()
    const entry = new URL('journeys/index.html#04-player',origin).href
    await directory.goto(entry)
    const [page] = await Promise.all([context.waitForEvent('page'),directory.locator('#role-route').click()])
    page.setDefaultTimeout(12000)
    page.on('pageerror', error => errors.push(error.message))
    const button = name => page.getByRole('button',{name,exact:true}).first()
    const click = name => button(name).click()
    const link = hash => page.locator('a[href="#' + hash + '"]').first().click()
    const see = name => page.getByText(name,{exact:typeof name === 'string'}).first().waitFor()
    const goto = route => page.goto(new URL('#' + route,origin).href)
    const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const role = async name => {
      await page.locator('.wallet-button').click()
      await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
      assert.equal(await page.locator('.wallet-button').textContent(),name)
    }
    const snap = async (name,target) => {
      if (target) await target.scrollIntoViewIfNeeded()
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
      await page.screenshot({path:output + width + '-' + name + '.jpg',quality:84,animations:'disabled'})
    }
    const settle = async (name,steps = 1) => {
      await page.waitForURL('**/#/request/*')
      const id = new URL(page.url()).hash.split('/').at(-1)
      for (let step=0;step<steps;step++) await click('Approve and continue')
      await page.getByRole('heading',{name:name + ' · Success',exact:true}).waitFor()
      return (await db()).requests.find(row => row.id === id)
    }
    await page.waitForURL(url => url.hash === '#' + player)
    await click('Start making')
    await click('Identity')
    await page.getByLabel('OC Name',{exact:true}).fill(title)
    await click('Expansion Packs')
    await click('Get access · 4.00 demo USDC')
    const access = await settle('Purchase Pack access')
    await click('Return to original page')
    await click('Show Pack Styles')
    const before = (await db()).players['player/' + maker]
    assert.equal(Object.values(before.look).includes(pack),false)
    await click('Archive Expedition Pack')
    await click('Export & Complete')
    const completeDialog = page.getByRole('dialog',{name:'Final OC preview'})
    await completeDialog.getByText('Archive Expedition Pack',{exact:true}).waitFor()
    await snap('01-player-used-pack')
    await click('Player Complete')
    const complete = await settle('Player Complete',2)
    const id = complete.results.soulId
    const soul = async () => (await db()).souls.find(row => row.id === id)
    const original = await soul()
    assert.deepEqual(complete.receipts.map(row => row.amount),[.04,.06])
    assert.equal(original.original.gear,pack)
    assert.equal(original.equipment.gear,pack)
    assert.deepEqual(original.attachedPacks,[pack])
    assert.equal((await db()).packUsage[pack].player,1)

    // Publish a new release after this exact Soul already exists.
    await role('Maker Creator')
    await goto('/ac/maker/' + maker)
    await click('Publish')
    await click('Continue to publish')
    const release = await settle('Publish Maker',2)
    assert.equal(release.results.version,2)
    await goto('/ac/packs/' + maker + '/v2')
    await click('Use Expedition Pack sample')
    await click('Review Pack publication')
    await click('Publish Pack')
    const publishedPack = await settle('Publish Expansion Pack',2)
    const v2 = publishedPack.results.packId
    assert.equal((await db()).packs.find(row => row.id === v2).makerVersion,2)
    await role('OC Owner')
    await goto('/so/soul/' + id + '/wardrobe')
    await see(/The Maker has published V2/)
    await see('MAKER-TINY · V1')
    await snap('02-old-soul-after-v2')
    await click('Open Wardrobe')
    await click('Gear slot')
    await see('Current · Archive Expedition Pack')
    await click('Browse Pack access')
    const packOptions = await page.getByLabel('Choose Expansion Pack').locator('option').evaluateAll(nodes => nodes.map(node => node.value))
    assert(packOptions.includes(pack))
    assert(!packOptions.includes(v2))
    await snap('02-bound-pack-options',page.getByLabel('Choose Expansion Pack'))

    // Sell via the normal Owned card, cancel first, then confirm the same deliverable.
    await goto('/so/mine')
    const card = page.locator('article').filter({hasText:id})
    await card.getByRole('button',{name:'Manage',exact:true}).waitFor()
    const cardActions = await card.getByRole('button').allTextContents().then(labels => labels.map(s => s.trim()))
    await snap('03-owned-actions',card.getByRole('button',{name:'Manage',exact:true}))
    await card.getByRole('button',{name:'Manage',exact:true}).click()
    await click('List Soul')
    await see(/Slots to remove:.*PACK-ARCHIVE/)
    await snap('03-sale-scope')
    await click('Cancel')
    assert.deepEqual(await soul(),original)
    await goto('/so/mine')
    await card.getByRole('button',{name:'Manage',exact:true}).click()
    await click('List Soul')
    await page.getByLabel('Listing price (demo USDC)').fill('10')
    await click('Continue to wallet review')
    const listing = await settle('List Soul')
    assert.equal(listing.results.assetId,id)
    const listed = await soul()
    assert.notEqual(listed.equipment.gear,pack)
    assert.deepEqual(listed.attachedPacks,[pack])

    await role('Market Buyer')
    await goto('/so/market')
    await link('/so/soul/' + id)
    await click('Buy Soul')
    await click('Prepare purchase request')
    const bought = await settle('Buy Soul')
    await click('View asset')
    assert.equal(await page.getByTestId('detail-soul').textContent(),id)
    const delivered = await soul()
    assert.equal(delivered.owner,'buyer')
    assert.equal(delivered.epoch,original.epoch+1)
    assert.equal(delivered.cover,original.cover)
    assert.deepEqual(delivered.original,original.original)
    assert.equal(delivered.makerVersion,1)
    assert.deepEqual(delivered.attachedPacks,[])
    assert.equal((await db()).entitlements['buyer/' + pack],undefined)
    await click('Open Wardrobe')
    await click('Browse Pack access')
    await page.getByLabel('Choose Expansion Pack').selectOption(pack)
    await see('Access required')
    await snap('04-buyer-pack-gate',page.getByText('Access required',{exact:true}).first())
    await click('Gear slot')
    await click('Phantom Scope B')
    await click('Equip selected')
    await page.reload()
    await click('Gear slot')
    await see('Current · Phantom Scope B')
    assert.equal((await soul()).equipment.gear,'b')
    await snap('05-buyer-equipped-v1',page.getByText('Current · Phantom Scope B',{exact:true}).first())

    await role('OC Owner')
    await goto('/so/mine/packs')
    await see(access.results.passId)
    await snap('06-original-wallet-pass')
    await goto('/so/soul/' + id + '/wardrobe')
    assert.equal(await button('Open Wardrobe').count(),0)
    const final = await db()
    const issueExternal = async (version,name) => {
      await role('OC Owner')
      await goto('/ac/items/' + maker + '/v' + version)
      await page.getByLabel('Target wardrobe Part',{exact:true}).selectOption('gear')
      await page.getByLabel('New Product style label',{exact:true}).fill(name + ' Style')
      const image = await fetch(new URL('assets/layers/gear-c.png',origin))
      assert(image.ok)
      await page.getByLabel('Upload Component PNG',{exact:true}).setInputFiles({name:'gear-c.png',mimeType:'image/png',buffer:Buffer.from(await image.arrayBuffer())})
      await see(name + ' Style')
      await page.getByLabel('Product name',{exact:true}).fill(name)
      await click('Review Item Product')
      await click('Prepare storage and publication')
      const created = await settle('Publish Item Product',3)
      const product = created.results.productId
      await click('Open Item Product')
      assert(await button('Review issuance').isDisabled())
      await role('Maker Creator')
      await click('Review certified admission')
      await click('Continue to wallet review')
      await settle('Certify External Product')
      await click('Open Item Product')
      await role('OC Owner')
      await page.getByLabel('Recipient demo wallet',{exact:true}).selectOption('buyer')
      await click('Review issuance')
      await click('Continue to wallet review')
      const issued = await settle('Issue owned Item')
      assert.equal(issued.payload.productId,product)
      await role('Market Buyer')
      await goto('/so/item/' + issued.results.assetId)
      return {product,item:issued.results.assetId,issue:issued.id}
    }
    const wrong = await issueExternal(2,'Transfer V2 Signal')
    await see('This wallet needs an unlisted Soul with the matching Maker release and wardrobe Part before it can equip this Component.')
    assert.equal(await button(title + ' · Wardrobe').count(),0)
    await snap('07-v2-item-incompatible')
    const eligible = await issueExternal(1,'Transfer V1 Signal')
    await click(title + ' · Wardrobe')
    await click('Select Style')
    await click('Equip component')
    assert.equal((await soul()).equippedItems.gear,eligible.item)
    await role('Maker Creator')
    await goto('/ac/product/' + eligible.product)
    await click('Review revocation')
    await click('Continue to wallet review')
    const revoked = await settle('Revoke Product admission')
    await role('Market Buyer')
    await goto('/so/wardrobe/' + id)
    await page.reload()
    await click('Gear slot')
    await see(/This equipped style stays until you remove or replace it/)
    assert.equal((await soul()).equippedItems.gear,eligible.item)
    await snap('08-revoked-still-equipped',page.getByText(/This equipped style stays until you remove or replace it/).first())
    await click('Unequip Gear')
    await page.reload()
    await click('Gear slot')
    assert.equal((await soul()).equippedItems.gear,undefined)
    assert(await button('Select Style').isDisabled())
    await goto('/so/item/' + eligible.item)
    await click('List Component')
    await page.getByLabel('Listing price (demo USDC)').fill('5')
    await click('Continue to wallet review')
    await settle('List Component')
    await role('OC Owner')
    await goto('/so/item/' + eligible.item)
    await click('Buy Component')
    await click('Prepare purchase request')
    const itemSale = await settle('Buy Component')
    await click('View asset')
    await see(/Ownership and trading are separate from Wardrobe eligibility/)
    assert.equal((await db()).items.find(item => item.id === eligible.item).owner,'player')
    await goto('/so/wardrobe/SOUL-DEMO-TINY')
    await click('Gear slot')
    const revokedItem = page.locator('.equipment-wallet-item').filter({hasText:eligible.item})
    await revokedItem.getByText(/External Product admission was revoked/).waitFor()
    assert(await revokedItem.getByRole('button',{name:'Select Style',exact:true}).isDisabled())
    await snap('09-revoked-after-resale',revokedItem)
    observations.push({width,entry,packAccess:access.id,pass:access.results.passId,complete:complete.id,soul:id,oc:original.ocId,state:original.stateId,
      maker,version:delivered.makerVersion,releasePublish:release.id,v2Pack:v2,v2PackPublish:publishedPack.id,eligiblePacksBeforeSale:packOptions.filter(Boolean),
      cardActions,listing:listing.id,bought:bought.id,
      fees:{access:access.receipts[0].amount,complete:complete.receipts.map(row=>row.amount),listing:listing.receipts[0].amount,buy:bought.receipts[0].amount},
      ownerBefore:original.owner,ownerAfter:delivered.owner,attachmentAfterListing:listed.attachedPacks,attachmentAfterBuy:delivered.attachedPacks,
      originalGear:delivered.original.gear,currentGear:final.souls.find(row=>row.id === id).equipment.gear,passInSeller:final.entitlements['player/' + pack].id,
      passInBuyer:!!final.entitlements['buyer/' + pack],coverRetained:original.cover === delivered.cover,packUses:final.packUsage[pack],
      wrongVersionItem:wrong,revocation:{...eligible,request:revoked.id,resale:itemSale.id,nextHolder:'player',nextSoul:'SOUL-DEMO-TINY',newPlacementBlocked:true}})
  } finally {
    await context.close()
  }
}
try {
  for (const width of [1440,390]) await replay(width)
  assert.deepEqual(errors,[])
  await writeFile(output + 'handoff-readback.json',JSON.stringify({commit,origin:origin.href,fingerprints,browser:browser.version(),observations},null,2) + '\n')
} finally {
  await browser.close()
}
