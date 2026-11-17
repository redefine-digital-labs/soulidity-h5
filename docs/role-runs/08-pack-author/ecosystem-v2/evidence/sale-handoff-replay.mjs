import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(resolve('node_modules/playwright/index.mjs')))
const base = new URL(process.env.PACK_H5_URL || 'http://127.0.0.1:8878/')
const out = resolve(process.env.PACK_SCREEN_OUT || resolve(dirname(fileURLToPath(import.meta.url)), '../screens'))
const sourceCommit = '7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f'
const hashes = {
  'index.html': '10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020',
  'app.js': '3670ab3fd4b2c5100cecf62dc1166dfb6ac9630b1bf8451e8b02e4ec3a2c17f7',
  'theme.css': 'ce8ed98bf032387711eb2cae32766eb33f4821af6ede5f6358364d52b02e73ae',
}
for (const [path, digest] of Object.entries(hashes)) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200, path)
  assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'), digest, path)
}
await mkdir(out, { recursive: true })

const browser = await chromium.launch({
  ...(process.env.PACK_CHROME ? { executablePath: process.env.PACK_CHROME } : {}),
  headless: true,
})
const results = []
const widths = process.argv[2] ? [Number(process.argv[2])] : [1440, 390]
try {
  for (const width of widths) results.push(await replay(width))
} finally {
  await browser.close()
}
console.log(JSON.stringify({ sourceCommit, base: base.href, browser: browser.version(), hashes, results }, null, 2))

async function replay(width) {
  const mobile = width < 600
  const height = mobile ? 844 : 1000
  const context = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile })
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.origin === base.origin || url.protocol === 'blob:' ? route.continue() : route.abort()
  })
  const p = await context.newPage()
  p.setDefaultTimeout(5000)
  const errors = []
  p.on('pageerror', error => errors.push(error.message))
  const button = (name, within = p) => within.getByRole('button', { name, exact: true }).first()
  const click = (name, within = p) => button(name, within).click()
  const link = name => p.getByRole('link', { name, exact: true }).first()
  const navigate = async name => {
    if (mobile) await click('Open menu')
    await link(name).click()
  }
  const dialog = name => p.getByRole('dialog', { name, exact: true })
  const title = name => p.getByRole('heading', { name, exact: true }).first().waitFor()
  const see = value => p.getByText(value, { exact: typeof value === 'string' }).first().waitFor()
  const go = path => p.goto(new URL('#' + path, base).href)
  const state = () => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const soulId = 'SOUL-DEMO-TINY'
  const packId = 'PACK-ARCHIVE'
  const soul = async () => (await state()).souls.find(s => s.id === soulId)
  const offer = '/so/pack/' + packId
  const wardrobe = '/so/wardrobe/' + soulId + '/' + packId
  const style = 'Archive Expedition Pack'
  const card = p.locator('article.portfolio-row').filter({ hasText: soulId })
  const role = async name => {
    await p.locator('.wallet-button').click()
    await dialog('Demo wallet').getByRole('button', { name: new RegExp(name) }).click()
    assert.equal((await p.locator('.wallet-button').textContent()).trim(), name)
  }
  const request = async (name, steps = 1) => {
    await p.waitForURL('**/#/request/**')
    const id = new URL(p.url()).hash.split('/').at(-1)
    for (let step = 0; step < steps; step++) await click('Approve and continue')
    await title(name + ' · Success')
    return (await state()).requests.find(r => r.id === id)
  }
  const shot = async (name, fullPage = false) => {
    await p.evaluate(() => window.scrollTo(0, 0))
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await p.screenshot({ path: resolve(out, 'x' + width + '-' + name + '.jpg'), type: 'jpeg', quality: 88, fullPage })
  }
  const acquire = async () => {
    await click('Review Pack purchase')
    const receipt = await request('Purchase Pack access')
    assert.equal(receipt.receipts[0].amount, 4)
    return receipt
  }
  const applyPack = async expectedOwner => {
    await click('Attach Pack definition')
    const attached = await request('Attach Pack definition')
    assert.equal(attached.receipts[0].amount, .02)
    await link('Return to original page').click()
    await see('Attached')
    await click('Choose slot for this Style')
    await click(style)
    await click('Review & apply look')
    await click('Review equipment request')
    const equipped = await request('Apply equipment')
    assert.equal(equipped.receipts[0].amount, .02)
    await link('Return to original page').click()
    await p.reload()
    await click('Choose slot for this Style')
    await see('Current · ' + style)
    const current = await soul()
    assert.deepEqual([current.id, current.owner, current.makerVersion, current.equipment.gear], [soulId, expectedOwner, 1, packId])
    return [attached.id, equipped.id]
  }

  try {
    await go('/ac/maker/MAKER-TINY')
    await title('TINY man')
    await click('Publish')
    await click('Continue to publish')
    const v2 = await request('Publish Maker', 2)
    assert.equal(v2.results.version, 2)
    const original = await soul()
    assert.equal(original.makerVersion, 1)
    await role('OC Owner')
    await go(offer)
    const sellerPurchase = await acquire()
    const sellerPass = (await state()).entitlements['player/' + packId]
    assert.equal(sellerPass.id, sellerPurchase.results.passId)
    assert.deepEqual((await soul()).attachedPacks, [])
    assert.deepEqual((await soul()).equipment, original.equipment)
    assert.equal((await state()).packUsage[packId], undefined)
    await click('Open Pack release')
    await shot('pass-only', true)
    await click('Open compatible Player')
    await click('Start making')
    await click('Export & Complete')
    const preview = dialog('Final OC preview')
    await preview.waitFor()
    assert.equal(await preview.getByText('Pack completion fees', { exact: true }).count(), 0)
    await shot('unselected-quote', true)
    await click('Continue editing', preview)
    assert.equal((await state()).packUsage[packId], undefined)
    await go(offer)
    await click('Open Wardrobe · TINY Starfarer')
    const sellerWardrobe = await applyPack('player')
    await shot('seller-v1-equipped')
    await navigate('My Souls')
    assert.deepEqual(await card.getByRole('button').allTextContents(), ['Manage', 'Sell'])
    await click('Sell', card)
    await see(/gear · PACK-ARCHIVE/)
    await shot('list-confirmation')
    await click('Continue to wallet review', dialog('List Soul'))
    await click('Cancel review')
    assert.equal((await soul()).price, null)
    assert.equal((await soul()).equipment.gear, packId)
    await click('Resume original request')
    const listing = await request('List Soul')
    assert.equal(listing.receipts[0].amount, .02)
    assert.deepEqual([(await soul()).price, (await soul()).equipment.gear], [10, 'none'])
    assert.deepEqual((await soul()).attachedPacks, [packId])
    await role('Market Buyer')
    await navigate('Market')
    await p.getByLabel('Search market').fill(soulId)
    await link('View').click()
    await click('Buy Soul')
    const purchaseReview = dialog('Review purchase')
    assert.equal(await purchaseReview.getByText(/PackPass|Pack pass|attached Pack/i).count(), 0)
    await shot('sale-confirmation', true)
    await click('Prepare purchase request', purchaseReview)
    const sale = await request('Buy Soul')
    assert.equal(sale.receipts[0].amount, 10)
    const delivered = await soul()
    assert.equal(sale.results.assetId, soulId)
    assert.deepEqual([delivered.owner, delivered.epoch, delivered.makerVersion], ['buyer', original.epoch + 1, 1])
    assert.deepEqual([delivered.cover, delivered.original], [original.cover, original.original])
    assert.deepEqual(delivered.attachedPacks, [])
    assert.equal((await state()).entitlements['buyer/' + packId], undefined)
    assert.deepEqual((await state()).entitlements['player/' + packId], sellerPass)
    await click('My Souls')
    assert.deepEqual(await card.getByRole('button').allTextContents(), ['Manage', 'Sell'])
    await click('Manage', card)
    await click('Open Wardrobe')
    await click('Browse Pack access')
    await p.getByLabel('Choose Expansion Pack').selectOption(packId)
    await see('Access required')
    await shot('buyer-access-required', true)
    await click('Open Pack offer')
    const buyerPurchase = await acquire()
    const buyerPass = (await state()).entitlements['buyer/' + packId]
    assert.notEqual(buyerPass.id, sellerPass.id)
    await click('Open Pack release')
    await click('Open Wardrobe · TINY Starfarer')
    const buyerWardrobe = await applyPack('buyer')
    await shot('buyer-v1-equipped')
    const equipped = await soul()
    await role('OC Owner')
    await go(wardrobe)
    assert.equal(await button('Attach Pack definition').count(), 0)
    await shot('seller-owner-gate')
    await go('/so/mine/packs')
    await see(sellerPass.id)
    await shot('seller-retains-pass')
    const final = await state()
    assert.deepEqual(final.entitlements['buyer/' + packId], buyerPass)
    assert.deepEqual(final.entitlements['player/' + packId], sellerPass)
    assert.equal(final.packUsage[packId], undefined)
    const earnings = final.earnings.filter(e => e.sale === sale.id)
    assert.deepEqual(earnings.map(e => [e.wallet, e.amount]), [['creator', .2], ['player', .5], ['player', 9.05]])
    assert.deepEqual([final.balances.player, final.balances.buyer], [95.94, 85.96])
    assert.deepEqual(errors, [])
    return {
      viewport: [width, height], soulId, makerId: original.makerId, sourceVersion: equipped.makerVersion,
      latestVersion: v2.results.version, v2: v2.id, packId, sellerPurchase: sellerPurchase.id, sellerPass: sellerPass.id,
      sellerWardrobe, listing: listing.id, sale: sale.id, buyerPurchase: buyerPurchase.id, buyerPass: buyerPass.id,
      buyerWardrobe, ownerEpoch: [original.epoch, equipped.epoch], equippedGear: equipped.equipment.gear,
      revision: equipped.revision, completeUsage: null, balances: final.balances, earnings,
    }
  } catch (error) {
    console.error(width, p.url(), (await p.locator('body').innerText()).slice(0, 4500))
    throw error
  } finally {
    await context.close()
  }
}
