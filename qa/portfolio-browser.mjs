import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { ART, initialState, newSoul, STORAGE_KEY } from '../src/model.js'

const origin = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8764/'
const previous = process.env.PREVIOUS_PREVIEW_URL ?? 'http://127.0.0.1:8759/'
const original = process.env.NATIVE_PREVIEW_URL
const output = resolve(process.env.PORTFOLIO_QA_OUTPUT ?? 'outputs/h5-portfolio-qa')
const executablePath = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser = await chromium.launch({ executablePath })
const results = []
await mkdir(output, { recursive: true })

const owned = '/so/mine/souls'
const tiny = 'SOUL-DEMO-TINY'
const ordinary = 'SOUL-ORDINARY-QA'
const listed = 'SOUL-LISTED-QA'
const wallet = (page, name) => page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name })
const button = (page, name) => page.getByRole('button', { name, exact: true }).first()
const see = (page, name) => page.getByText(name, { exact: typeof name === 'string' }).first().waitFor()
const heading = (page, name) => page.getByRole('heading', { name, exact: true }).first().waitFor()
const click = (page, name) => button(page, name).click()
const db = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), STORAGE_KEY)
const url = (path, base = origin) => new URL('#' + path, base).href
const go = (page, path, base) => page.goto(url(path, base))
const row = (page, id) => page.locator('.portfolio-row').filter({ hasText: id })
const dialog = page => page.getByRole('dialog', { name: 'Demo wallet' })
const take = async (page, name) => {
  await page.locator('.toast').waitFor({ state: 'hidden' })
  await page.evaluate(() => Promise.all([...document.images].map(image => image.decode().catch(() => {}))))
  await page.screenshot({ path: resolve(output, name + '.png'), fullPage: true, animations: 'disabled' })
}
async function connect(page, name) {
  await page.locator('.wallet-button').click()
  await wallet(page, new RegExp(name)).click()
  await dialog(page).waitFor({ state: 'hidden' })
}
async function holdingActions(page, id, trade) {
  const holding = row(page, id)
  await holding.waitFor()
  assert.deepEqual(await holding.locator('button, a').allTextContents(), ['Manage',trade])
  return holding
}
async function manage(page, id, trade = 'Sell') {
  const holding = await holdingActions(page, id, trade)
  await holding.getByRole('button', { name: 'Manage', exact: true }).click()
  assert.equal(new URL(page.url()).hash, '#/so/soul/' + id)
  assert.equal(await page.getByTestId('detail-soul').textContent(), id)
}
async function trading(page, id, trade) {
  const holding = await holdingActions(page, id, trade)
  await holding.getByRole('button', { name: trade, exact: true }).click()
  assert.equal(new URL(page.url()).hash, '#/so/soul/' + id + (trade === 'Sell' ? '/sell' : '/listing'))
  assert.equal(await page.getByTestId('detail-soul').textContent(), id)
  return page.getByRole('region', { name: 'Soul trading' })
}
async function noOverflow(page, width) {
  const layout = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    maxRowRight: Math.max(0, ...[...document.querySelectorAll('.portfolio-row')].map(row => row.getBoundingClientRect().right)),
  }))
  assert.equal(layout.viewport, width)
  assert.ok(layout.document <= width + 1 && layout.maxRowRight <= width + 1, JSON.stringify(layout))
}
async function profile(width, state, base = origin) {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 960 } })
  const page = await context.newPage()
  page.setDefaultTimeout(9000)
  if (state) await page.addInitScript(({ key, data, host }) => {
    if (location.origin === host && !localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(data))
  }, { key: STORAGE_KEY, data: state, host: new URL(base).origin })
  return { context, page }
}
async function approve(page, title, count = 1) {
  await page.waitForURL('**/#/request/**')
  const id = new URL(page.url()).hash.split('/').at(-1)
  for (let i = 0; i < count; i++) await click(page, 'Approve and continue')
  await heading(page, title + ' · Success')
  const record = (await db(page)).requests.find(request => request.id === id)
  assert.equal(record.receipts.length, count)
  return record
}
function single() {
  const state = initialState()
  const soul = state.souls.find(soul => soul.owner === 'creator')
  Object.assign(soul, {
    name: 'Ordinary Soul', origin: 'Direct create', price: 12, cover: ART.way,
    description: 'A route-finding companion in the Neon Archive.',
  })
  return state
}
function mixed() {
  const state = initialState()
  state.role = 'player'
  const base = { cover: ART.way, origin: 'Direct create' }
  state.souls.push(newSoul(ordinary, {
    ...base, name: 'Ordinary Soul ' + 'LongWalletIdentity'.repeat(6),
  }, 'player'))
  state.souls.push({ ...newSoul(listed, { ...base, name: 'Listed ordinary Soul' }, 'player'), price: 11, marketRev: 1 })
  const soul = state.souls.find(soul => soul.id === tiny)
  const item = state.items.find(item => item.id === 'ITEM-BODY-B')
  Object.assign(item, { price: null, owner: 'player' })
  soul.equippedItems.body = item.id
  soul.equipment.body = 'b'
  state.entitlements['player/PACK-ARCHIVE'] = { id: 'PASS-PORTFOLIO-QA', packId: 'PACK-ARCHIVE', owner: 'player' }
  return state
}

try {
  for (const width of [1440,390,320]) {
    const old = await profile(width, single(), previous)
    await go(old.page, owned, previous)
    await heading(old.page, 'My Souls')
    await see(old.page, 'Ordinary Soul')
    await take(old.page, 'previous-owned-' + width)
    await old.context.close()

    const next = await profile(width, single())
    await go(next.page, owned)
    await heading(next.page, 'Ordinary Soul')
    assert.equal(await next.page.getByRole('button', { name: 'Owned (1)' }).count(), 1)
    assert.equal(await next.page.locator('.portfolio-row').count(), 1)
    assert.equal(await next.page.getByRole('heading', { name: 'Ordinary Soul' }).count(), 1)
    assert.equal(await next.page.getByRole('link', { name: 'Ordinary Soul' }).count(), 0)
    const rowWidth = await next.page.locator('.portfolio-row').evaluate(element => element.getBoundingClientRect().width)
    const listWidth = await next.page.locator('.portfolio-list').evaluate(element => element.getBoundingClientRect().width)
    assert.equal(rowWidth, listWidth)
    await noOverflow(next.page, width)
    await take(next.page, 'revised-owned-' + width)
    await next.context.close()

    if (original) {
      const native = await profile(width)
      await native.page.route('**/site-extra/linked.json', async route => {
        const response = await route.fetch()
        const originalRecord = await response.json()
        const soul = single().souls.find(soul => soul.owner === 'creator')
        await route.fulfill({ json: { ...originalRecord, name: soul.name, description: soul.description,
          imageUrl: new URL(soul.cover, previous).href, listedPriceAtomic: String(soul.price * 1_000_000) } })
      })
      await native.page.goto(new URL('site-extra/?mode=my', original).href)
      await see(native.page, 'Ordinary Soul')
      await take(native.page, 'native-owned-' + width)
      await native.context.close()
    }

    const { context, page } = await profile(width, mixed())
    await go(page, owned)
    await heading(page, 'My Souls')
    assert.equal(await page.getByRole('button', { name: 'Owned (3)' }).count(), 1)
    await manage(page, ordinary)
    await click(page, 'Set up wardrobe')
    await heading(page, 'Set up wardrobe')
    await see(page, /This setup creates a private/)
    await go(page, owned)
    await manage(page, tiny)
    await click(page, 'Open Wardrobe')
    await heading(page, 'Current equipped appearance')
    await go(page, owned)
    const listedHolding = await holdingActions(page, listed, 'Manage listing')
    await see(listedHolding, 'Delist in Manage listing to set up Wardrobe.')
    await noOverflow(page, width)
    await take(page, 'revised-states-' + width)
    const listing = await trading(page, listed, 'Manage listing')
    await button(listing, 'Change price').waitFor()
    assert.equal(await listing.evaluate(el => el === document.activeElement), true)
    assert.equal(await button(page, 'Set up wardrobe').count(), 0)
    await go(page, owned)
    const before = await db(page)
    await trading(page, tiny, 'Sell')
    const draft = page.getByRole('dialog', { name: 'List Soul', exact: true })
    await draft.waitFor()
    await see(draft, tiny)
    assert.deepEqual(await db(page), before)
    await click(draft, 'Continue to wallet review')
    await approve(page, 'List Soul')
    await go(page, owned)
    await holdingActions(page, tiny, 'Manage listing')
    await take(page, 'revised-listed-wardrobe-' + width)
    await manage(page, tiny, 'Manage listing')
    await click(page, 'View Wardrobe')
    await see(page, /Equipment is read-only while this Soul is listed/)
    for (const path of ['/so/wardrobe/', '/so/wardrobe-setup/']) {
      await go(page, path + listed)
      await see(page, /Delist this Soul before setting up equipment/)
      assert.equal(await button(page, 'Set up wardrobe').count(), 0)
      assert.equal(await button(page, 'Review wardrobe setup').count(), 0)
    }

    await connect(page, 'Market Buyer')
    await go(page, owned)
    await see(page, 'Your issued and purchased Souls appear here.')
    assert.equal(await page.getByRole('button', { name: 'Owned (0)' }).count(), 1)
    assert.equal(await page.locator('.portfolio-row').count(), 0)
    for (const suffix of ['/sell','/listing']) {
      await go(page, '/so/soul/' + tiny + suffix)
      await see(page, /Connect the current holder/)
      assert.equal(await button(page, 'Resume market request').count(), 0)
      assert.equal(await button(page, 'Change price').count(), 0)
      assert.equal(await page.getByRole('dialog', { name: 'List Soul' }).count(), 0)
    }
    for (const id of [ordinary, tiny]) {
      await go(page, '/so/wardrobe/' + id)
      await see(page, /Connect the current owner/)
      assert.equal(await button(page, 'Set up wardrobe').count(), 0)
      await go(page, '/so/wardrobe-setup/' + id)
      await see(page, /Connect the current owner's wallet/)
      assert.equal(await button(page, 'Review wardrobe setup').count(), 0)
    }
    await page.locator('.wallet-button').click()
    await click(dialog(page), 'Disconnect')
    await go(page, owned)
    await see(page, /to read its asset portfolio/)
    assert.equal(await page.locator('.portfolio-row').count(), 0)
    await go(page, '/so/soul/' + tiny + '/listing')
    await see(page, /Connect the current holder/)
    assert.equal(await button(page, 'Delist').count(), 0)
    await go(page, '/so/wardrobe/' + tiny)
    await see(page, /Connect the current owner/)
    await context.close()
    results.push({ width, single: 'full width and one heading', multiple: 'three held Souls with Manage and the correct trade action for all four states',
      empty: 'wallet isolation and disconnected gates', direct: 'listed and wrong-wallet routes guarded' })
  }

  const { page } = await profile(320, mixed())
  await go(page, '/so/item/ITEM-BODY-B')
  await button(page, 'View equipped Soul’s Wardrobe').waitFor()
  await go(page, '/so/item/ITEM-GEAR-C')
  await see(page, /Connect the wallet holding this Component/)
  assert.equal(await button(page, 'TINY Starfarer · Wardrobe').count(), 0)
  await go(page, owned)
  await manage(page, tiny)
  await click(page, 'List Soul')
  await page.getByLabel('Listing price (demo USDC)').fill('14')
  await click(page, 'Continue to wallet review')
  await page.waitForURL('**/#/request/**')
  const priorListing = new URL(page.url()).hash
  await go(page, owned)
  const recoverListing = await trading(page, tiny, 'Sell')
  assert.equal(await page.getByRole('dialog', { name: 'List Soul' }).count(), 0)
  await click(recoverListing, 'Resume market request')
  assert.equal(new URL(page.url()).hash, priorListing)
  const listing = await approve(page, 'List Soul')
  await go(page, owned)
  await see(row(page, tiny), 'Equipment is read-only while listed. Delist in Manage listing to edit.')
  await take(page, 'listed-enabled-owned-320')
  await manage(page, tiny, 'Manage listing')
  await click(page, 'View Wardrobe')
  await see(page, /Equipment is read-only while this Soul is listed/)
  await click(page, 'Arctic Vanguard B')
  assert.equal(await button(page, 'Equip selected').isDisabled(), true)
  await take(page, 'listed-wardrobe-read-only-320')
  await go(page, '/so/soul/' + tiny + '/sell')
  await see(page, 'This Soul is already listed.')
  assert.equal(await page.getByRole('dialog', { name: 'List Soul' }).count(), 0)
  await go(page, owned)
  const listedControls = await trading(page, tiny, 'Manage listing')
  await click(listedControls, 'Change price')
  await page.getByLabel('Listing price (demo USDC)').fill('15')
  await click(page, 'Continue to wallet review')
  await approve(page, 'Update price Soul')
  await go(page, owned)
  await see(row(page, tiny), '15.00 demo USDC')
  const repriced = await trading(page, tiny, 'Manage listing')
  await click(repriced, 'Delist')
  await page.getByRole('dialog', { name: 'Review delisting' }).getByRole('button', { name: 'Continue to wallet review' }).click()
  await approve(page, 'Delist Soul')
  await go(page, '/so/soul/' + tiny + '/listing')
  await see(page, 'This Soul is currently unlisted.')
  assert.equal(await button(page, 'Change price').count(), 0)
  assert.equal(await button(page, 'Delist').count(), 0)
  await go(page, owned)
  await manage(page, tiny)
  await click(page, 'Open Wardrobe')
  await click(page, 'Arctic Vanguard B')
  assert.equal(await button(page, 'Equip selected').isEnabled(), true)

  await go(page, owned)
  const ordinaryTrade = await trading(page, listed, 'Manage listing')
  await click(ordinaryTrade, 'Delist')
  await click(page, 'Continue to wallet review')
  await approve(page, 'Delist Soul')
  await go(page, owned)
  await manage(page, listed)
  await click(page, 'Set up wardrobe')
  await see(page, /This setup creates a private/)

  await go(page, owned)
  await trading(page, tiny, 'Sell')
  await page.getByLabel('Listing price (demo USDC)').fill('14')
  await click(page, 'Continue to wallet review')
  await approve(page, 'List Soul')
  await connect(page, 'Market Buyer')
  await go(page, '/so/soul/' + tiny)
  await click(page, 'Buy Soul')
  await click(page, 'Prepare purchase request')
  const purchase = await approve(page, 'Buy Soul')
  await go(page, owned)
  assert.equal(await page.getByRole('button', { name: 'Owned (1)' }).count(), 1)
  await manage(page, tiny)
  await click(page, 'Open Wardrobe')
  await heading(page, 'Current equipped appearance')
  await take(page, 'buyer-same-soul-320')
  await go(page, owned)
  await trading(page, tiny, 'Sell')
  const buyerDraft = page.getByRole('dialog', { name: 'List Soul', exact: true })
  await see(buyerDraft, 'Market Buyer')
  await click(buyerDraft, 'Cancel')
  await go(page, '/so/mine/components')
  await see(page, /Standalone Components are delivered here/)
  await go(page, '/so/mine/packs')
  await see(page, /Claim or purchase access/)
  await go(page, '/request/' + listing.id)
  await see(page, /Switch to the preparing demo wallet/)
  await connect(page, 'OC Owner')
  await go(page, owned)
  assert.equal(await page.getByRole('button', { name: 'Owned (2)' }).count(), 1)
  assert.equal(await row(page, tiny).count(), 0)
  await go(page, '/so/wardrobe/' + tiny)
  await see(page, /Connect the current owner/)
  await go(page, '/so/soul/' + tiny + '/sell')
  await see(page, /Connect the current holder/)
  assert.equal(await page.getByRole('dialog', { name: 'List Soul' }).count(), 0)
  await go(page, '/so/mine/components')
  await see(page, 'ITEM-BODY-B')
  await take(page, 'seller-component-320')
  await page.locator('.portfolio-component a').click()
  await heading(page, 'Arctic Vanguard B')
  await go(page, '/so/mine/packs')
  await see(page, 'PASS-PORTFOLIO-QA')
  await go(page, '/request/' + listing.id)
  await heading(page, 'List Soul · Success')
  await go(page, '/request/' + purchase.id)
  await see(page, /Switch to the preparing demo wallet/)
  const final = await db(page)
  const originalSoul = mixed().souls.find(soul => soul.id === tiny)
  const transferred = final.souls.find(soul => soul.id === tiny)
  assert.equal(transferred.owner, 'buyer')
  for (const field of ['cover','ocId','original','makerVersion']) assert.deepEqual(transferred[field], originalSoul[field])
  assert.equal(final.items.find(item => item.id === 'ITEM-BODY-B').owner, 'player')
  assert.equal(final.entitlements['player/PACK-ARCHIVE'].owner, 'player')
  results.push({ delist: 'reopens setup and equipment edits', recoveredListing: listing.id, sale: purchase.id, transferred: tiny,
    retained: ['seller Item', 'seller Pack access', 'wallet-isolated receipts'] })

  await connect(page, 'Maker Creator')
  await go(page, '/so/mine/collections')
  await heading(page, 'Created by me (1)')
  await page.locator('.portfolio-row a').click()
  await heading(page, 'TINY Archive Couriers')
  await connect(page, 'Market Buyer')
  await click(page, 'Buy Collection Right')
  await click(page, 'Prepare purchase request')
  await approve(page, 'Buy Collection Right')
  await go(page, '/so/mine/collections')
  await heading(page, 'Acquired Soul Collection Rights (1)')
  await see(page, 'Right holder')
  await take(page, 'acquired-collection-320')
  await connect(page, 'Maker Creator')
  await go(page, '/so/mine/collections')
  await heading(page, 'Created by me (1)')
  await see(row(page, 'COLL-ARCHIVE'), 'Creator')
  results.push({ collection: 'creator and acquired groups follow confirmed transfer' })
} finally {
  await writeFile(resolve(output, 'portfolio-result.json'), JSON.stringify({ origin, previous, original, results }, null, 2) + '\n')
  await browser.close()
}
