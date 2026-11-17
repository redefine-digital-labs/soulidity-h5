import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright'

const [origin, manifestPath, out, ...requested] = process.argv.slice(2)
assert(origin && manifestPath && out,
  'Usage: node replay.mjs http://127.0.0.1:PORT/ freeze.json evidence-directory [issuer|worn|stored|returned|wrong-version|loadout|direct]')
const base = new URL(origin)
assert.equal(base.hostname, '127.0.0.1', 'Use an isolated local H5')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
const workingTree = manifest.kind === 'working-tree-snapshot'
assert.match(workingTree ? manifest.sourceBase : manifest.commit, /^[0-9a-f]{40}$/)
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const paths = {
  app: 'app.js', theme: 'theme.css', entry: 'journeys/index.html',
  catalog: 'journeys/catalog.json', manifest: 'journeys/manifest.json',
  ecosystemEntry: 'journeys/ecosystem/index.html', ecosystemCatalog: 'journeys/ecosystem/catalog.json',
}
assert(manifest.fingerprints?.app && manifest.fingerprints?.theme)
const readbackHashes = {}
for (const [key, expected] of Object.entries(manifest.fingerprints)) {
  assert(paths[key], 'Unknown freeze key: ' + key)
  const response = await fetch(new URL(paths[key], base))
  assert.equal(response.status, 200, paths[key])
  const actual = sha256(Buffer.from(await response.arrayBuffer()))
  assert.equal(actual, expected, paths[key])
  readbackHashes[key] = actual
}
const fixtureBytes = await readFile(new URL('legacy-fixture.json', import.meta.url))
const fixtureSha = sha256(fixtureBytes)
assert.equal(fixtureSha, 'cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9')
if (manifest.fixtureSha256) assert.equal(fixtureSha, manifest.fixtureSha256, 'Freeze and reviewer fixture differ')
const { ledger, productId, itemId, soulId, revoke, sourceGit } = JSON.parse(fixtureBytes)
const ledgerKey = 'ac-so-journey-v1'
const owner = 'player', buyer = 'buyer'
const walletName = { player: 'OC Owner', buyer: 'Market Buyer', creator: 'Maker Creator' }
const receiptRoute = '/request/' + revoke
const revocationTitle = ledger.requests.find(row => row.id === revoke).title
const maker = 'MAKER-TINY'
const marketPrice = 14
const revokeMessage = /External Product admission was revoked/i
const original = ledger.souls.find(row => row.id === soulId)
const originalStyle = original.equippedStyles.gear
const wardrobe = '/so/wardrobe/' + soulId
const product = '/ac/product/' + productId
const itemPath = '/so/item/' + itemId

assert.equal(ledger.products.find(row => row.id === productId).admission, 'Revoked')
assert.equal(ledger.requests.find(row => row.id === revoke).status, 'complete')
assert.equal(original.equippedItems.gear, itemId)
assert.equal(original.makerVersion, 1)

await mkdir(out, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const results = []
const errors = []

function controls(page, branch) {
  const button = (name, scope = page) => scope.getByRole('button', {name, exact: true}).first()
  const click = (name, scope) => button(name, scope).click()
  const text = (value, scope = page) => scope.getByText(value, {exact: typeof value === 'string'}).first()
  const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), ledgerKey)
  const soul = async () => (await db()).souls.find(row => row.id === soulId)
  const item = async () => (await db()).items.find(row => row.id === itemId)
  const go = path => page.goto(new URL('#' + path, base).href)
  const screenshot = name => page.screenshot({
    path: join(out, branch + '-' + name + '.jpg'), animations: 'disabled', quality: 88, fullPage: true,
  })
  async function switchWallet(role) {
    await page.locator('button.wallet-button').click()
    await page.getByRole('dialog', {name: 'Demo wallet'}).getByRole('button', {name: new RegExp(walletName[role])}).click()
    await page.reload()
    assert.equal(await page.locator('button.wallet-button').innerText(), walletName[role])
  }
  async function settle(name, phases = 1) {
    await page.waitForURL(url => url.hash.startsWith('#/request/'))
    const id = new URL(page.url()).hash.split('/').at(-1)
    for (let phase = 0; phase < phases; phase++) await click('Approve and continue')
    await page.getByRole('heading', {name: name + ' · Success', exact: true}).waitFor()
    const request = (await db()).requests.find(row => row.id === id)
    assert.equal(request.status, 'complete')
    return request
  }
  async function holding(role, expected = true) {
    await go('/so/mine/souls')
    await page.locator('.portfolio-content, .portfolio-row, main').first().waitFor()
    const row = page.locator('.portfolio-row').filter({has: page.getByText(soulId, {exact: true})})
    assert.equal(await page.locator('button.wallet-button').innerText(), walletName[role])
    if (expected) {
      await row.waitFor()
      assert.deepEqual((await row.getByRole('button').allTextContents()).map(s => s.trim()).sort(), [
        'Manage', (await soul()).price === null ? 'Sell' : 'Manage listing',
      ].sort())
    } else {
      assert.equal(await row.count(), 0)
    }
    return row
  }
  async function manage(role) {
    const row = await holding(role)
    await click('Manage', row)
    assert.equal(await page.getByTestId('detail-soul').textContent(), soulId)
    await click('Open Wardrobe')
    await page.reload()
    await click('Gear slot')
  }
  return { page, button, click, text, db, soul, item, go, screenshot, switchWallet, settle, holding, manage }
}

function assertWorn(soul, stage) {
  assert.equal(soul.id, soulId, stage)
  assert.equal(soul.makerId, maker, stage)
  assert.equal(soul.makerVersion, 1, stage)
  assert.equal(soul.equippedItems.gear, itemId, stage + ': exact equipped Item')
  assert.equal(soul.equippedStyles.gear, originalStyle, stage + ': exact equipped Style')
  assert.equal(soul.equippedTints.gear, original.equippedTints.gear, stage + ': exact equipped Tint')
}
async function assertBlocked(c) {
  const row = c.page.locator('.equipment-wallet-item').filter({hasText: itemId})
  await c.text(revokeMessage, row).waitFor()
  assert(await c.button('Select Style', row).isDisabled(), 'Revoked Item exposes a selectable Style')
  assert.notEqual((await c.soul()).equippedItems.gear, itemId)
}
function assertDelivery(snapshot, position) {
  assert(Array.isArray(snapshot?.items), 'Missing frozen Wardrobe delivery items')
  const matching = snapshot.items.filter(row => row.id === itemId)
  if (position === 'wallet') {
    assert.equal(matching.length, 0, 'Returned wallet Item is still in the Soul delivery')
  } else {
    assert.equal(matching.length, 1, 'Delivery should contain exactly one copy of the Item')
    assert.equal(matching[0].position ?? matching[0].slot ?? null, position === 'worn' ? 'gear' : null)
  }
}
async function visibleDelivery(c, position) {
  const delivery = c.page.getByRole('region', {name: 'Soul delivery', exact: true})
  await delivery.waitFor()
  const displayed = await delivery.innerText()
  assert.match(displayed, /Permanently enabled/)
  assert.match(displayed, /Paid Packs/)
  assert(!/\bDLC\b/i.test(displayed), 'Delivery uses Pack terminology')
  if (position === 'wallet') assert(!displayed.includes(itemId))
  else assert.match(displayed, new RegExp(itemId + ' · ' + (position === 'worn' ? 'Worn' : 'Stored')))
}
async function listAndBuy(c, position) {
  const holding = await c.holding(owner)
  await c.click('Sell', holding)
  await c.page.getByLabel('Listing price (demo USDC)', {exact: true}).fill(String(marketPrice))
  if (await c.page.getByRole('region', {name:'Soul delivery',exact:true}).count()) await visibleDelivery(c, position)
  await c.screenshot('seller-delivery')
  await c.click('Continue to wallet review')
  const listing = await c.settle('List Soul')
  assert.equal(listing.results.assetId, soulId)
  if (position === 'worn') assertWorn(await c.soul(), 'after listing')
  const sellerDelivery = listing.payload.wardrobeDelivery ?? listing.payload.wardrobe
  assertDelivery(sellerDelivery, position)
  await c.click('View asset')
  await c.switchWallet(buyer)
  const balanceBefore = (await c.db()).balances[buyer]
  await c.click('Buy Soul')
  await visibleDelivery(c, position)
  await c.screenshot('buyer-delivery')
  assert.equal((await c.soul()).price, marketPrice)
  await c.click('Prepare purchase request')
  const purchase = await c.settle('Buy Soul')
  assert.equal(purchase.results.assetId, soulId)
  assert.deepEqual(purchase.payload.wardrobeDelivery ?? purchase.payload.wardrobe, sellerDelivery,
    'Seller listing and buyer purchase must use the same delivery quote')
  await c.page.reload()
  const after = await c.soul()
  assert.equal(after.owner, buyer)
  assert.equal(after.epoch, original.epoch + 1)
  assert.equal(after.price, null)
  assert.equal(Number((balanceBefore - (await c.db()).balances[buyer]).toFixed(2)), marketPrice)
  if (position === 'worn') assertWorn(after, 'after purchase and refresh')
  else assert.notEqual(after.equippedItems.gear, itemId)
  assert.equal((await c.item()).wardrobeSoulId ?? null, position === 'wallet' ? null : soulId)
  assert.equal((await c.item()).owner, position === 'wallet' ? owner : buyer)
  await c.screenshot('purchase-receipt')
  await c.holding(buyer)
  await c.switchWallet(owner)
  await c.holding(owner, false)
  const buyerEquipment = await c.soul()
  const sellerState = await c.db()
  await c.go(wardrobe)
  await c.text(/Connect the current owner/i).waitFor()
  assert.equal(await c.button('Gear slot').count(), 0, 'Former owner can still open the editing controls')
  assert.deepEqual(await c.soul(), buyerEquipment)
  assert.deepEqual((await c.db()).balances, sellerState.balances)
  await c.screenshot('former-owner-cannot-manage')
  await c.go('/so/mine/components')
  const itemLink = c.page.locator('a[href="#' + itemPath + '"]')
  if (position === 'wallet') await itemLink.first().waitFor()
  else assert.equal(await itemLink.count(), 0, 'Seller retained a duplicate of the delivered Item')
  await c.switchWallet(buyer)
  return { listing: listing.id, purchase: purchase.id, price: marketPrice, formerOwnerCannotManage: true }
}
async function removeToWardrobe(c) {
  await c.click('Unequip Gear')
  const dialog = c.page.getByRole('dialog', {name: 'Confirm equipment removal', exact: true})
  await c.text(/cannot be equipped again/i, dialog).waitFor()
  await c.screenshot('unequip-warning')
  const before = await c.db()
  await c.click('Cancel', dialog)
  assertWorn(await c.soul(), 'after cancelling removal')
  assert.equal((await c.db()).requests.length, before.requests.length)
  assert.equal((await c.db()).balances[before.role], before.balances[before.role])
  await c.click('Unequip Gear')
  await c.click('Confirm removal', dialog)
  await c.page.reload()
  await c.click('Gear slot')
  await assertBlocked(c)
  assert.equal((await c.item()).wardrobeSoulId, soulId, 'Unequip must leave the Item in the Wardrobe')
  await c.screenshot('stored-reinstall-blocked')
}
async function returnToWallet(c) {
  const inventory = c.page.getByRole('region',{name:'Soul wardrobe inventory',exact:true})
  const row = inventory.locator('.inline-item').filter({hasText:itemId})
  await c.click('Return to wallet', row)
  const dialog = c.page.getByRole('dialog',{name:'Return Item to wallet',exact:true})
  await c.text(/cannot be equipped again/i, dialog).waitFor()
  await c.click('Review inventory move', dialog)
  const move = await c.settle('Return Item to wallet')
  assert.equal(move.results.movedItemId, itemId)
  await c.go('/so/mine/components')
  await c.page.locator('a[href="#' + itemPath + '"]').first().waitFor()
  assert.equal((await c.item()).owner, (await c.soul()).owner)
  assert.equal((await c.item()).wardrobeSoulId ?? null, null)
  await c.manage(owner)
  await assertBlocked(c)
  await c.screenshot('returned-reinstall-blocked')
  await c.go('/so/mine/components')
  await c.screenshot('returned-in-wallet')
}
const cases = {
  async issuer(c) {
    await c.switchWallet(buyer)
    await c.go(product)
    await c.text(revokeMessage).waitFor()
    assert(await c.button('Review issuance').isDisabled())
    const state = await c.db()
    const target = state.products.find(row => row.id === productId)
    assert.equal(target.admission, 'Revoked')
    assert.equal(target.controller, buyer)
    assert.equal(state.requests.find(row => row.id === revoke).status, 'complete')
    assert.equal(state.items.filter(row => row.productId === productId).length, 1)
    await c.screenshot('revoked-issue-blocked')
    await c.go(receiptRoute)
    await c.text('Switch to the preparing demo wallet').waitFor()
    const receiptHeading = c.page.getByRole('heading', {name: revocationTitle + ' · Success', exact: true})
    assert.equal(await receiptHeading.count(), 0)
    assert.equal(await c.button('Approve and continue').count(), 0)
    await c.screenshot('wrong-wallet-receipt-isolation')
    await c.switchWallet('creator')
    await receiptHeading.waitFor()
    await c.screenshot('original-maker-receipt')
    const after = await c.db()
    assert.deepEqual(after.requests.find(row => row.id === revoke), state.requests.find(row => row.id === revoke))
    assert.deepEqual(after.balances, state.balances)
    return { revokedRequest: revoke, issuedCount: 1, productController: buyer, receiptWallet: 'creator', wrongWalletReadBlocked: true }
  },
  async worn(c) {
    await c.manage(owner)
    assertWorn(await c.soul(), 'before listing')
    await c.screenshot('seller-worn')
    const sale = await listAndBuy(c, 'worn')
    await c.manage(buyer)
    assertWorn(await c.soul(), 'after buyer reopened Wardrobe')
    await c.text(itemId).waitFor()
    await c.screenshot('buyer-same-worn-item')
    await c.click('Body slot')
    await c.click('Arctic Vanguard B')
    const equipBody = c.button(/^(Equip|Replace) selected$/)
    await equipBody.click()
    await c.text('Equipment updated.').waitFor()
    await c.page.reload()
    await c.click('Gear slot')
    const adjusted = await c.soul()
    assert.equal(adjusted.equipment.body, 'b')
    assertWorn(adjusted, 'after editing another slot')
    await c.screenshot('buyer-body-edit-retains-legacy-gear')
    await removeToWardrobe(c)
    return { ...sale, retained: itemId, changedBody: adjusted.equipment.body, newPlacementBlocked: true }
  },
  async stored(c) {
    await c.manage(owner)
    await removeToWardrobe(c)
    const sale = await listAndBuy(c, 'stored')
    await c.manage(buyer)
    await assertBlocked(c)
    await c.screenshot('buyer-stored-item-blocked')
    return { ...sale, stored: itemId, newPlacementBlocked: true }
  },
  async returned(c) {
    await c.manage(owner)
    await removeToWardrobe(c)
    await returnToWallet(c)
    const sale = await listAndBuy(c, 'wallet')
    await c.manage(buyer)
    assert.equal(await c.page.locator('.equipment-wallet-item').filter({hasText:itemId}).count(), 0)
    assert.equal((await c.item()).owner, owner)
    await c.switchWallet(owner)
    await c.go('/so/mine/components')
    await c.page.locator('a[href="#' + itemPath + '"]').first().waitFor()
    await c.screenshot('seller-retains-returned-item')
    return { ...sale, sellerWalletItem: itemId }
  },
  async 'wrong-version'(c) {
    await c.manage(owner)
    await removeToWardrobe(c)
    await returnToWallet(c)
    await c.go('/ac/player/MAKER-TINY/v2')
    await c.click('Start making')
    await c.click('Export & Complete')
    await c.click('Player Complete')
    const created = await c.settle('Player Complete', 2)
    const other = created.results.soulId
    assert.notEqual(other, soulId)
    await c.go('/so/wardrobe/' + other + '/' + itemId)
    await c.click('Gear slot')
    const row = c.page.locator('.equipment-wallet-item').filter({hasText: itemId})
    await c.text(/Different Maker or release/i, row).waitFor()
    assert(await c.button('Select Style', row).isDisabled())
    const state = await c.db()
    assert.equal(state.souls.find(row => row.id === other).makerVersion, 2)
    assert.notEqual(state.souls.find(row => row.id === other).equippedItems.gear, itemId)
    await c.screenshot('v2-gear-blocked')
    return { item: itemId, makerVersion: 1, otherSoul: other, otherMakerVersion: 2, newPlacementBlocked: true }
  },
  async loadout(c) {
    await c.manage(owner)
    assertWorn(await c.soul(), 'before saving the current look')
    await c.click('Unlock private loadouts')
    await c.page.getByLabel('Loadout name', {exact:true}).fill('C03 preserved Gear')
    await c.click('Save current loadout')
    const save = await c.settle('Save current loadout', 2)
    await c.manage(owner)
    const storedLook = (await c.soul()).loadouts.find(row => row.name === 'C03 preserved Gear')
    assert.equal(storedLook.itemRefs.gear, itemId)
    await removeToWardrobe(c)
    await c.click('Unlock private loadouts')
    const savedRow = c.page.getByRole('listitem').filter({hasText: 'C03 preserved Gear'}).filter({
      has: c.page.getByRole('button', {name:'View',exact:true}),
    }).last()
    await c.click('View', savedRow)
    await c.click('Apply to Soul')
    const review = c.page.getByRole('dialog', {name:'Review equipment changes',exact:true})
    await c.text(revokeMessage, review).waitFor()
    assert(await c.button('Review equipment request', review).isDisabled())
    await c.screenshot('loadout-reinstall-blocked')
    const before = await c.db()
    await c.click('Close', review)
    await c.page.reload()
    assert.notEqual((await c.soul()).equippedItems.gear, itemId)
    assert.equal((await c.item()).wardrobeSoulId, soulId)
    assert.equal((await c.db()).requests.length, before.requests.length)
    assert.deepEqual((await c.db()).balances, before.balances)
    return { loadout: storedLook.id, saveRequest: save.id, item: itemId, newPlacementBlocked: true }
  },
  async direct(c) {
    await c.switchWallet(buyer)
    await c.go('/ac/items/MAKER-TINY/v1')
    const label = name => c.page.getByLabel(name,{exact:true})
    await label('Product type').selectOption('External Item')
    const selectableParts = await label('Target wardrobe Part').locator('option').evaluateAll(options =>
      options.filter(option => option.value && !option.disabled).map(option => option.value))
    assert.deepEqual(selectableParts.sort(), ['body','gear'], 'Fixed Parts must stay outside the compatible External publication scope')
    await label('Target wardrobe Part').selectOption('gear')
    await label('Product name').fill('C03 direct Product control')
    await label('New Product style label').fill('Teal positive control')
    const png = await fetch(new URL('assets/wardrobe-demo/signal-teal.png', base))
    assert.equal(png.status, 200)
    await label('Upload Component PNG').setInputFiles({
      name: 'signal-teal.png', mimeType: 'image/png', buffer: Buffer.from(await png.arrayBuffer()),
    })
    await c.text('Teal positive control').waitFor()
    await c.click('Review Item Product')
    await c.click('Prepare storage and publication')
    const published = await c.settle('Publish Item Product', 2)
    await c.click('Open Item Product')
    assert(await c.button('Review issuance').isEnabled(), 'Fresh compatible Product was incorrectly caught by the legacy gate')
    await label('Recipient demo wallet').selectOption({label: walletName[owner]})
    await c.click('Review issuance')
    await c.click('Continue to wallet review')
    const issuance = await c.settle('Issue owned Item')
    assert.equal(issuance.results.productId, published.results.productId)
    const fresh = (await c.db()).items.find(row => row.id === issuance.results.assetId)
    assert.equal(fresh.owner, owner)
    assert.equal(fresh.wardrobeSoulId ?? null, null, 'Fresh issue belongs to recipient wallet until moved')
    await c.screenshot('new-direct-issue-success')
    await c.switchWallet(owner)
    await c.go('/so/mine/components')
    await c.page.locator('a[href="#/so/item/' + fresh.id + '"]').first().click()
    await c.text(maker + ' · V1').waitFor()
    await c.click('TINY Starfarer · Wardrobe')
    await c.click('Gear slot')
    const row = c.page.locator('.equipment-wallet-item').filter({hasText:fresh.id})
    await c.click('Select Style', row)
    await c.click('Transfer & equip')
    const removal = c.page.getByRole('dialog',{name:'Confirm equipment removal',exact:true})
    await c.text(/cannot be equipped again/i, removal).waitFor()
    await c.click('Confirm removal', removal)
    await c.page.reload()
    await c.click('Gear slot')
    await c.text(fresh.id).waitFor()
    const worn = await c.soul()
    const after = await c.db()
    assert.equal(worn.equippedItems.gear, fresh.id)
    assert.equal(worn.makerVersion, 1)
    assert.equal(after.items.find(row => row.id === fresh.id).wardrobeSoulId, soulId)
    assert.equal(after.items.find(row => row.id === itemId).wardrobeSoulId, soulId)
    await assertBlocked(c)
    await c.screenshot('fresh-item-worn-legacy-item-stored')
    return { product: published.results.productId, issue: issuance.id, item: fresh.id, holder: owner,
      soul: soulId, makerVersion: 1, equipped: fresh.id, revokedItemStored: itemId, selectableParts }
  },
}
const selected = requested.length ? requested : Object.keys(cases)
const requestedWidth = process.env.C03_WIDTH && Number(process.env.C03_WIDTH)
assert(!process.env.C03_WIDTH || [320,390,1440].includes(requestedWidth),'C03_WIDTH must be 320, 390 or 1440')
const writeResults = () => writeFile(join(out, 'results.json'), JSON.stringify({
  date: new Date().toISOString(), origin, testedCommit: workingTree ? null : manifest.commit,
  sourceBase: workingTree ? manifest.sourceBase : undefined,
  purpose: workingTree ? 'working-tree diagnostic' : 'frozen browser run',
  fingerprints: readbackHashes, fixture: { sha256: fixtureSha, sourceGit, soulId, productId, itemId, revoke },
  chrome: browser.version(), results, errors,
}, null, 2) + '\n')
try {
  for (const name of selected) {
    assert(cases[name], 'Unknown branch: ' + name)
    const width = requestedWidth || (name === 'issuer' ? 320 : 390)
    const viewport = {width,height:width===1440?980:844}
    const context = await browser.newContext({viewport})
    await context.addInitScript(({ key, fixture }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(fixture))
    }, { key: ledgerKey, fixture: ledger })
    const page = await context.newPage()
    page.setDefaultTimeout(6500)
    page.on('pageerror', error => errors.push({branch: name, error: error.message}))
    const c = controls(page, name)
    try {
      await c.go('/so/mine/souls')
      const readback = await cases[name](c)
      results.push({branch: name, viewport, passed: true, readback})
      console.log('PASS', name, readback)
    } catch (error) {
      results.push({branch: name, viewport, passed: false, error: error.message, url: page.url()})
      console.error('FAIL', name, error.message)
      await c.screenshot('failed').catch(() => {})
    } finally {
      await writeResults()
      await context.close()
    }
  }
} finally {
  await browser.close()
}
if (results.some(row => !row.passed) || errors.length) process.exitCode = 1
