import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const [freezeFile] = process.argv.slice(2)
assert(freezeFile, 'Pass the round-one freeze JSON with commit, origin and fingerprints.')
const freeze = JSON.parse(await readFile(freezeFile, 'utf8'))
assert.match(freeze.commit, /^[0-9a-f]{40}$/)
const origin = new URL(process.env.JOURNEY_URL ?? freeze.origin)
const mount = new URL('journeys/index.html', origin)
const output = resolve(process.env.JOURNEY_QA_OUTPUT ?? 'outputs/entry-round-2')
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const fingerprints = {}
for (const [key, path] of Object.entries({ app: 'app.js', theme: 'theme.css', entry: 'journeys/index.html', catalog: 'journeys/catalog.json', manifest: 'journeys/manifest.json' })) {
  const response = await fetch(new URL(path, origin))
  assert.equal(response.status, 200, path)
  fingerprints[key] = sha256(Buffer.from(await response.arrayBuffer()))
  assert.equal(fingerprints[key], freeze.fingerprints[key], 'Frozen build changed at ' + path)
}
await mkdir(output, { recursive: true })

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
})
const ledgerKey = 'ac-so-journey-v1'
const starfarer = '/so/soul/SOUL-DEMO-TINY'
const wayfinder = '/so/soul/SOUL-WAYFINDER'
const wardrobe = '/so/wardrobe/SOUL-DEMO-TINY'
const player = '/ac/player/MAKER-TINY/v1'
const maker = '/ac/maker/MAKER-TINY'
const itemStudio = '/ac/items/MAKER-TINY/v1'
const owner = 'OC Owner'
const creator = 'Maker Creator'
const buyer = 'Market Buyer'
const nft = 'NFT Holder'
const revisedChecks = process.env.JOURNEY_REVISED_CHECKS === '1'

async function isolated() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true })
  context.setDefaultTimeout(9500)
  const directory = await context.newPage()
  await directory.goto(mount.href)
  const evidence = []
  const transitions = []
  const checks = []
  let page
  const walletLabel = () => page.locator('.wallet-button')
  const button = name => page.getByRole('button', { name, exact: typeof name === 'string' }).first()
  const click = name => button(name).click()
  const see = name => page.getByText(name, { exact: typeof name === 'string' }).first().waitFor()
  const heading = name => page.getByRole('heading', { name, exact: typeof name === 'string' }).first().waitFor()
  const field = name => page.getByLabel(name, { exact: true }).first()
  const go = async route => {
    const url = new URL('#' + route, origin)
    await page.goto(url.href)
    await page.waitForURL(url.href)
  }
  const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), ledgerKey)
  const soul = async id => (await db()).souls.find(soul => soul.id === id)
  const switchWallet = async name => {
    if (await walletLabel().textContent() === name) return
    const licenseWallet = page.getByRole('dialog').getByRole('button', { name: 'Switch demo wallet', exact: true })
    if (await licenseWallet.count()) await licenseWallet.click()
    else await walletLabel().click()
    await page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: new RegExp(name) }).click()
    await page.waitForFunction(expected => document.querySelector('.wallet-button')?.textContent === expected, name)
  }
  const openJourneyLink = async link => {
    const [opened] = await Promise.all([context.waitForEvent('page'), link.click()])
    if (page) await page.close()
    page = opened
    await page.locator('#main-content main').first().waitFor()
    return page
  }
  const openFromDirectory = async id => {
    await directory.locator('#role-select').selectOption(id)
    await directory.waitForFunction(role => new URL(document.getElementById('role-route').href).searchParams.get('journey') === role, id)
    return openJourneyLink(directory.locator('#role-route'))
  }
  const openStep = () => openJourneyLink(directory.locator('#step-route'))
  const follow = async (from, step, target, targetStep) => {
    const source = '#' + from + '/' + step
    await directory.goto(new URL(source, mount).href)
    const destination = '#' + target + '/' + targetStep + '?from=' + from + '/' + step
    await directory.locator('#handoffs a[href="' + destination + '"]').click()
    await directory.waitForURL(url => url.hash === destination)
    await directory.locator('#arrival').waitFor()
    await directory.waitForFunction(() => document.getElementById('step-select').value === location.hash.split('?')[0].split('/').at(-1))
    transitions.push({ from: source, to: destination, wallet: await directory.locator('#wallet').textContent() })
  }
  const confirm = async (title, phases = 1) => {
    await page.waitForURL(url => /^#\/request\//.test(url.hash))
    const id = new URL(page.url()).hash.split('/').at(-1)
    for (let index = 0; index < phases; index++) await click('Approve and continue')
    await heading(title + ' · Success')
    const request = (await db()).requests.find(request => request.id === id)
    assert.equal(request.status, 'complete')
    assert.equal(request.receipts.length, phases)
    return request
  }
  const purchase = async type => {
    await click('Buy ' + type)
    await click('Prepare purchase request')
    return confirm('Buy ' + type)
  }
  const listing = async (label, title, price) => {
    await click(label)
    await field('Listing price (demo USDC)').fill(price)
    await click('Continue to wallet review')
    return confirm(title)
  }
  const save = async (id, name, width = 390) => {
    const stem = id + '-' + name
    const previous = page.viewportSize()
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ path: resolve(output, stem + '-desktop.png'), fullPage: true })
    await page.setViewportSize({ width, height: 844 })
    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      page: document.documentElement.scrollWidth,
      main: Math.round(document.getElementById('main-content').getBoundingClientRect().width),
    }))
    await page.screenshot({ path: resolve(output, stem + '-' + width + '.png'), fullPage: true })
    await page.setViewportSize(previous)
    evidence.push({ id, url: new URL(page.url()).hash, wallet: await walletLabel().textContent(), layout, files: [stem + '-desktop.png', stem + '-' + width + '.png'] })
  }
  return { context, directory, evidence, transitions, checks, openFromDirectory, openStep, follow, switchWallet, button, click, see, heading, field, go, db, soul, confirm, purchase, listing, save, page: () => page }
}

async function prepareContent(c) {
  await c.click('Load sample content')
  await c.page().waitForFunction(() => [...document.querySelectorAll('textarea')].some(el => el.value.includes('Core Truths')))
}
async function issueSoul(c, title) {
  await c.click('Continue')
  await c.click('Review fees & continue')
  const request = await c.confirm(title, 2)
  await c.click(title === 'Add Collection member' ? 'View member Soul' : 'View Soul')
  assert.equal(await c.page().getByTestId('detail-soul').textContent(), request.results.soulId)
  return request.results.soulId
}
async function startPlayer(c, route) {
  if (route) await c.go(route)
  const start = c.button('Start making')
  if (await start.count()) await start.click()
  await c.button('Export & Complete').waitFor()
}
async function completePlayer(c) {
  await c.click('Export & Complete')
  await c.click('Player Complete')
  const record = await c.confirm('Player Complete', 2)
  await c.click('Open in Soulidity')
  return record
}
async function useWardrobe(c, slot, style) {
  await c.click(slot + ' slot')
  await c.click(style)
  await c.click('Review & apply look')
  await c.click('Review equipment request')
  const request = await c.confirm('Apply equipment')
  await c.click('Return to original page')
  await c.page().reload()
  return request
}
async function enableWayfinder(c) {
  await c.click('Set up wardrobe')
  await c.click('Use Wayfinder layer example')
  await c.click('Review wardrobe setup')
  await c.click('Create Soul equipment')
  await c.confirm('Set up wardrobe', 2)
  await c.click('Open Wardrobe')
}
async function grant(c, scope, recipient) {
  await c.go(wayfinder + '/access')
  await c.click('Use ' + recipient + ' address')
  await c.page().getByRole('checkbox', { name: scope, exact: true }).check()
  await c.click('Authorize')
  return c.confirm('Authorize scoped content access')
}

const flows = [
  {
    roles: ['01-visitor'],
    async run(c, pass) {
      await c.openFromDirectory('01-visitor')
      await c.go(wayfinder)
      const before = await c.soul('SOUL-WAYFINDER')
      await c.click('Try Wardrobe')
      await c.click('Amber signal')
      await c.click('Equip')
      await c.click('Teal signal')
      await c.click('Replace')
      await c.click('Unequip')
      assert.deepEqual(await c.soul(before.id), before)
      await c.go(wayfinder)
      await c.purchase('Soul')
      await c.click('View asset')
      await enableWayfinder(c)
      await c.see(/Current · (Amber|Teal) signal/)
      const after = await c.soul(before.id)
      assert.equal(after.owner, 'buyer')
      assert.equal(after.cover, before.cover)
      assert(after.original)
      await c.save('01-visitor', 'same-wayfinder-permanent', 320)
      pass('01-visitor', { soul: after.id, edition: after.makerVersion })
    },
  },
  {
    roles: ['02-uploader', '10-oc-grow'],
    async run(c, pass) {
      await c.openFromDirectory('02-uploader')
      await c.field('Soul Name').fill('R2 Layered Signal')
      await c.page().locator('input[type="file"]').first().setInputFiles('dist/assets/oc/oc-look-b.png')
      await c.click('Use this crop')
      if (!process.env.JOURNEY_FAST_CROP) await c.see(/1024 × 1024.*cropped/)
      await c.click('Continue')
      await prepareContent(c)
      const id = await issueSoul(c, 'Create Soul')
      const before = await c.soul(id)
      await c.click('Set up wardrobe')
      await c.field('Upload base PNG').setInputFiles('dist/assets/oc/oc-wayfinder.png')
      await c.click('Add layer Part')
      await c.field('Layer Part name').fill('Courier signal')
      for (const [name, file] of [['Teal dispatch', 'signal-teal.png'], ['Amber dispatch', 'signal-amber.png']]) {
        await c.field('New layer name').fill(name)
        await c.field('Upload aligned Part PNG').setInputFiles('dist/assets/wardrobe-demo/' + file)
        await c.see(name)
      }
      await c.page().getByRole('switch', { name: 'Enable Soul wardrobe' }).click()
      await c.page().getByRole('group', { name: 'Behavior for Courier signal' }).getByRole('button', { name: 'Wardrobe Slot' }).click()
      await c.click('Review wardrobe setup')
      await c.click('Create Soul equipment')
      await c.confirm('Set up wardrobe', 2)
      await c.click('Open Wardrobe')
      await c.click('Amber dispatch')
      await c.click('Replace selected')
      await c.page().reload()
      await c.see('Current · Amber dispatch')
      const after = await c.soul(id)
      assert.equal(after.cover, before.cover)
      assert.equal(after.ocId, before.ocId)
      await c.save('02-uploader', 'same-soul-replacement')
      pass('02-uploader', { soul: id, revision: after.revision })
      await c.follow('02-uploader', 'equipped', '10-oc-grow', 'wardrobe')
      await c.click('Unlock private loadouts')
      await c.field('Loadout name').fill('R2 Amber in use')
      await c.click('Save current loadout')
      await c.confirm('Save current loadout', 2)
      await c.click('Return to original page')
      await c.click('Teal dispatch')
      await c.click('Replace selected')
      await c.page().reload()
      await c.click('Unlock private loadouts')
      await c.field('Loadout name').fill('R2 Teal patrol')
      await c.click('Save current loadout')
      await c.confirm('Save current loadout', 2)
      await c.click('Return to original page')
      await c.page().reload()
      await c.click('Unlock private loadouts')
      await c.see('R2 Amber in use')
      await c.see('R2 Teal patrol')
      const first = c.page().locator('li').filter({ has: c.page().getByRole('heading', { name: 'R2 Amber in use' }) })
      await first.getByRole('button', { name: 'View', exact: true }).click()
      await c.click('Apply to Soul')
      await c.click('Review equipment request')
      await c.confirm('Apply equipment')
      await c.click('Return to original page')
      await c.see('Current · Amber dispatch')
      await c.switchWallet(buyer)
      await c.see(/Connect the current owner/)
      assert.equal(await c.button('Unlock private loadouts').count(), 0)
      await c.switchWallet(owner)
      await c.click('Unlock private loadouts')
      await c.see('R2 Amber in use')
      await c.save('10-oc-grow', 'private-look-reapplied')
      pass('10-oc-grow', { soul: id, loadouts: (await c.soul(id)).loadouts.map(row => row.name) })
    },
  },
  {
    roles: ['03-maker', '04-player'],
    async run(c, pass) {
      await c.openFromDirectory('03-maker')
      await c.go(maker)
      await c.click('Publish')
      await c.click('Continue to publish')
      const release = await c.confirm('Publish Maker', 2)
      assert.equal(release.results.makerId, 'MAKER-TINY')
      assert.equal(release.results.version, 2)
      await c.save('03-maker', 'v2-publish-receipt')
      await c.follow('03-maker', 'receipt', '04-player', 'license')
      if (revisedChecks) {
        const directoryShot = '03-maker-directory-handoff.png'
        await c.directory.screenshot({ path: resolve(output, directoryShot), fullPage: true })
        await c.switchWallet(owner)
        await c.openStep()
        await c.heading('Saved requests')
        const arrival = new URL(c.page().url()).hash
        assert.equal(arrival, '#/requests')
        assert.equal(await c.page().getByText(release.id, { exact: false }).count(), 0)
        await c.save('03-maker', 'handoff-buyer-saved-requests', 320)
        await c.go('/request/' + release.id)
        await c.see('Switch to the preparing demo wallet')
        assert.equal(await c.button('Open in Player').count(), 0)
        await c.save('03-maker', 'direct-receipt-wallet-gate', 320)
        c.checks.push({
          id: 'IR-M03-02', status: 'blocked', severity: 'P1', receipt: release.id,
          wallet: owner, arrival, receiptIsolation: 'pass', directoryShot,
        })
        await c.switchWallet(creator)
        await c.heading('Publish Maker · Success')
      }
      await c.click('Open in Player')
      const pinned = new URL(c.page().url()).hash.slice(1)
      assert.match(pinned, /\/v2$/)
      const picker = c.page().getByRole('dialog').getByRole('button', { name: 'Switch demo wallet' })
      if (await picker.count()) {
        await c.save('03-maker', 'wallet-switch-in-pinned-license', 320)
        await c.switchWallet(owner)
        assert.equal(new URL(c.page().url()).hash, '#' + pinned)
        await startPlayer(c)
      } else {
        await c.save('03-maker', 'old-pinned-license', 320)
        await c.page().getByRole('dialog').getByRole('button', { name: 'Close' }).click()
        assert.match(c.page().url(), /#\/ac\/templates$/)
        await c.switchWallet(owner)
        await startPlayer(c, pinned)
      }
      const oc = await completePlayer(c)
      assert.equal(oc.payload.makerVersion, 2)
      await c.click('Open Wardrobe')
      await c.heading('Wardrobe')
      const oldSoul = await c.soul('SOUL-DEMO-TINY')
      assert.equal(oldSoul.makerVersion, 1)
      await c.go(wardrobe)
      await c.see('Soul and source details')
      await c.page().getByText('Soul and source details', { exact: true }).click()
      await c.see(/MAKER-TINY · V1/)
      await c.save('03-maker', 'old-v1-after-v2')
      pass('03-maker', { maker: release.results.makerId, release: 2, oldRelease: oldSoul.makerVersion })
      await c.openFromDirectory('04-player')
      await startPlayer(c)
      await c.click('Expansion Packs')
      await c.click('Get access · 4.00 demo USDC')
      const access = await c.confirm('Purchase Pack access')
      await c.click('Return to original page')
      await c.click('Show Pack Styles')
      await c.click('Archive Expedition Pack')
      await c.click('Export & Complete')
      const download = c.page().waitForEvent('download')
      await c.click('Download PNG')
      assert.match((await download).suggestedFilename(), /\.png$/)
      await c.click('Player Complete')
      const result = await c.confirm('Player Complete', 2)
      assert.equal(result.payload.makerVersion, 1)
      assert.equal((await c.soul(result.results.soulId)).original.gear, 'PACK-ARCHIVE')
      await c.click('Open in Soulidity')
      await c.click('Open Wardrobe')
      await c.heading('Wardrobe')
      await c.save('04-player', 'v1-pack-oc-in-wardrobe')
      pass('04-player', { soul: result.results.soulId, pass: access.results.passId, v2Soul: oc.results.soulId })
    },
  },
  {
    roles: ['05-item-author', '06-reviewer', '07-wearer'],
    async run(c, pass) {
      await c.openFromDirectory('05-item-author')
      await c.switchWallet(buyer)
      await c.field('Target wardrobe Part').selectOption('gear')
      await c.field('New Product style label').fill('R2 Amber')
      await c.field('Upload Component PNG').setInputFiles('dist/assets/wardrobe-demo/signal-amber.png')
      await c.see('R2 Amber')
      await c.field('Product name').fill('R2 Certified Signal')
      await c.click('Review Item Product')
      await c.click('Prepare storage and publication')
      const created = await c.confirm('Publish Item Product', 3)
      const productId = created.results.productId
      await c.click('Open Item Product')
      assert(await c.button('Review issuance').isDisabled())
      await c.follow('05-item-author', 'pending', '06-reviewer', 'product')
      await c.switchWallet(creator)
      await c.click('Review certified admission')
      await c.click('Continue to wallet review')
      await c.see(productId)
      await c.see('MAKER-TINY · V1')
      const approved = await c.confirm('Certify External Product')
      assert.equal(approved.results.productId, productId)
      await c.click('Open Item Product')
      assert.equal((await c.db()).products.find(item => item.id === productId).issued, 0)
      await c.save('06-reviewer', 'certified-product')
      await c.follow('06-reviewer', 'return-product', '05-item-author', 'issue')
      await c.switchWallet(buyer)
      await c.field('Recipient demo wallet').selectOption('player')
      await c.click('Review issuance')
      await c.click('Continue to wallet review')
      const issued = await c.confirm('Issue owned Item')
      const id = issued.results.assetId
      assert.equal((await c.db()).items.find(item => item.id === id).owner, 'player')
      if (revisedChecks) {
        const receipt = c.page().locator('#main-content')
        await c.see(/Connect OC Owner in My Souls → Components/)
        assert.match(await receipt.innerText(), /Issued to\s+OC Owner/)
        await c.see(id)
      }
      await c.save('05-item-author', 'receipt-to-recipient')
      pass('05-item-author', { product: productId, item: id, issuer: 'buyer', recipient: 'player' })
      await c.follow('05-item-author', 'receipt', '07-wearer', 'receipt-wallet')
      await c.switchWallet(owner)
      if (revisedChecks) {
        await c.openStep()
        assert.equal(new URL(c.page().url()).hash, '#/so/mine/components')
      } else await c.go('/so/mine/components')
      const tile = c.page().locator('.tile').filter({ hasText: 'R2 Certified Signal' })
      await tile.waitFor()
      if (revisedChecks) await tile.getByRole('link', { name: 'View', exact: true }).click()
      else await c.go('/so/item/' + id)
      assert.equal(new URL(c.page().url()).hash, '#/so/item/' + id)
      await c.click('TINY Starfarer · Wardrobe')
      await c.click('Select Style')
      await c.click('Try component')
      await c.click('Cancel try-on')
      assert.equal((await c.soul('SOUL-DEMO-TINY')).equippedItems.gear, undefined)
      await c.click('Select Style')
      await c.click('Equip component')
      await c.page().reload()
      await c.click('Gear slot')
      await c.see('Current · R2 Certified Signal')
      assert.equal((await c.soul('SOUL-DEMO-TINY')).equippedItems.gear, id)
      await c.save('07-wearer', 'issued-item-equipped', 320)
      pass('07-wearer', { item: id, soul: 'SOUL-DEMO-TINY', slot: 'gear' })
      await c.switchWallet(creator)
      await c.go('/ac/product/' + productId)
      await c.click('Review revocation')
      await c.click('Continue to wallet review')
      await c.confirm('Revoke Product admission')
      await c.follow('06-reviewer', 'revoke', '07-wearer', 'revoked')
      await c.switchWallet(owner)
      if (revisedChecks) {
        await c.openStep()
        assert.equal(new URL(c.page().url()).hash, '#/so/mine/components')
        await c.page().locator('.tile').filter({ hasText: 'R2 Certified Signal' })
          .getByRole('link', { name: 'View', exact: true }).click()
        assert.equal(new URL(c.page().url()).hash, '#/so/item/' + id)
        await c.see(/Currently equipped on TINY Starfarer/)
        await c.see(/External Product admission was revoked/)
        await c.save('06-reviewer', 'revoked-item-shows-equipped-soul', 320)
        await c.page().locator('header').getByRole('link', { name: 'My Souls', exact: true }).click()
        await c.page().locator('.tile').filter({ hasText: 'TINY Starfarer' })
          .getByRole('button', { name: 'Wardrobe', exact: true }).click()
        assert.equal(new URL(c.page().url()).hash, '#' + wardrobe)
      } else await c.go(wardrobe)
      await c.click('Gear slot')
      assert.equal((await c.soul('SOUL-DEMO-TINY')).equippedItems.gear, id)
      await c.click('Unequip Gear')
      await c.page().reload()
      await c.click('Gear slot')
      assert(await c.button('Select Style').isDisabled())
      assert.equal((await c.soul('SOUL-DEMO-TINY')).equippedItems.gear, undefined)
      assert.equal((await c.db()).items.find(item => item.id === id).owner, 'player')
      await c.save('06-reviewer', 'revoked-item-retained-in-wallet', 320)
      pass('06-reviewer', { product: productId, item: id, result: 'certified, issued, revoked, removed and retained' })
    },
  },
  {
    roles: ['08-pack-author'],
    async run(c, pass) {
      await c.openFromDirectory('08-pack-author')
      if (revisedChecks) {
        const draft = 'Unpublished Ember Map 081a373'
        await c.switchWallet(creator)
        await c.go(maker)
        await c.page().getByRole('tab', { name: 'Maker Info' }).click()
        await c.field('Maker name').fill(draft)
        assert.equal((await c.db()).makers.find(row => row.id === 'MAKER-TINY').draft.name, draft)
        await c.switchWallet(owner)
        await c.go('/ac/packs/MAKER-TINY/v999')
        await c.heading('Maker release unavailable')
        assert.doesNotMatch(await c.page().locator('#main-content').innerText(), /Unpublished Ember Map/)
        await c.save('08-pack-author', 'v999-public-fallback', 320)
        await c.click('Open V1 Pack Studio')
        assert.equal(new URL(c.page().url()).hash, '#/ac/packs/MAKER-TINY/v1')
      }
      await c.click('Use Expedition Pack sample')
      await c.field('Pack name').fill('R2 Courier Expansion')
      await c.page().getByText('Access & completion', { exact: true }).click()
      await c.field('Access fee (demo USDC)').fill('5.25')
      await c.field('Pack completion policy').selectOption('FREE_QUOTA_THEN_PAID')
      await c.field('Per-Complete fee (demo USDC)').fill('1.75')
      await c.field('Free completions per wallet').fill('1')
      await c.field('Total completion cap (0 = unlimited)').fill('2')
      await c.click('Review Pack publication')
      await c.click('Publish Pack')
      const released = await c.confirm('Publish Expansion Pack', 2)
      await c.click('Open Pack release')
      await c.follow('08-pack-author', 'pending', '06-reviewer', 'pack')
      await c.switchWallet(creator)
      await c.click('Review Pack admission')
      await c.confirm('Admit Pack to Maker')
      await c.click('Open Pack release')
      await c.follow('06-reviewer', 'pack', '08-pack-author', 'offer')
      await c.switchWallet(buyer)
      await c.click('Review Pack purchase')
      const passRecord = await c.confirm('Purchase Pack access')
      await c.follow('08-pack-author', 'offer', '04-player', 'pack-style')
      await c.click('Open Pack release')
      await c.click('Open compatible Player')
      await startPlayer(c)
      await c.click('Expansion Packs')
      await c.page().locator('.player-inspector .panel').filter({ hasText: 'R2 Courier Expansion' }).getByRole('button', { name: 'Show Pack Styles' }).click()
      await c.click('Expedition Gear C · R2 Courier Expansion')
      const result = await completePlayer(c)
      assert.equal(result.payload.makerVersion, 1)
      assert(result.payload.look.gear.startsWith(released.results.packId + '/'))
      const state = await c.db()
      const pack = state.packs.find(pack => pack.id === released.results.packId)
      assert.equal(pack.price, 5.25)
      assert.equal(pack.completion.price, 1.75)
      assert.equal(pack.completion.freeQuota, 1)
      assert.equal(pack.completion.totalCap, 2)
      assert.equal(result.payload.packQuote[0].amount, 0)
      await c.click('Open Wardrobe')
      await c.heading('Wardrobe')
      await c.save('08-pack-author', 'authored-style-on-new-soul')
      pass('08-pack-author', { pack: released.results.packId, pass: passRecord.results.passId, soul: result.results.soulId })
    },
  },
  {
    roles: ['18-soul-seller', '09-resale'],
    async run(c, pass) {
      await c.openFromDirectory('18-soul-seller')
      const id = 'SOUL-DEMO-TINY'
      const initial = await c.soul(id)
      await c.go('/so/pack/PACK-ARCHIVE')
      await c.click('Review Pack purchase')
      const pack = await c.confirm('Purchase Pack access')
      await c.click('Open Pack release')
      await c.click('Open Wardrobe · TINY Starfarer')
      await c.click('Attach Pack definition')
      await c.confirm('Attach Pack definition')
      await c.click('Return to original page')
      await c.click('Choose slot for this Style')
      await c.click('Archive Expedition Pack')
      await c.click('Replace selected')
      await c.go('/so/item/ITEM-BODY-B')
      const body = await c.purchase('Component')
      await c.click('View asset')
      await c.click('TINY Starfarer · Wardrobe')
      await c.click('Select Style')
      await c.click('Equip component')
      await c.click('Unlock private loadouts')
      await c.field('Loadout name').fill('R2 seller look')
      await c.click('Save current loadout')
      const oldLook = await c.confirm('Save current loadout', 2)
      await c.go(starfarer)
      await c.click('List Soul')
      await c.see(/Slots to remove:.*ITEM-BODY-B/)
      await c.click('Cancel')
      assert.equal((await c.soul(id)).equippedItems.body, body.results.assetId)
      await c.listing('List Soul', 'List Soul', '11')
      await c.click('View asset')
      await c.click('Delist')
      await c.click('Continue to wallet review')
      await c.confirm('Delist Soul')
      await c.click('View asset')
      assert.equal((await c.soul(id)).price, null)
      assert.equal((await c.soul(id)).owner, 'player')
      await c.listing('List Soul', 'List Soul', '11')
      await c.openFromDirectory('09-resale')
      await c.go(starfarer)
      await c.click('Buy Soul')
      await c.click('Prepare purchase request')
      const old = new URL(c.page().url()).hash.slice(1)
      await c.switchWallet(owner)
      await c.go(starfarer)
      await c.listing('Change price', 'Update price Soul', '12.25')
      await c.follow('18-soul-seller', 'reprice', '09-resale', 'fresh-quote')
      await c.switchWallet(buyer)
      await c.go(old)
      if (revisedChecks) {
        await c.see(/Current price: 12.25/)
        assert.equal(await c.button('Approve and continue').count(), 0)
        await c.save('09-resale', 'stale-quote-before-any-approval', 320)
      } else await c.click('Approve and continue')
      const viewport = c.page().viewportSize()
      if (revisedChecks) {
        await c.page().setViewportSize({ width: 320, height: 844 })
        await c.button('Review updated quote').scrollIntoViewIfNeeded()
        await c.page().screenshot({ path: resolve(output, '09-resale-direct-requote-button-320.png') })
      }
      await c.click('Review updated quote')
      assert.equal(new URL(c.page().url()).hash, '#' + starfarer)
      if (revisedChecks) await c.page().setViewportSize(viewport)
      const order = await c.purchase('Soul')
      assert.equal(order.results.assetId, id)
      assert.equal(order.payload.price, 12.25)
      assert.equal((await c.db()).requests.find(request => request.id === old.split('/').at(-1)).receipts.length, 0)
      await c.follow('09-resale', 'delivery', '07-wearer', 'inventory')
      await c.click('View asset')
      await c.click('Open Wardrobe')
      await c.see(/Equipment slots are empty/)
      const acquired = await c.soul(id)
      assert.equal(acquired.cover, initial.cover)
      assert.equal(acquired.makerVersion, 1)
      assert.equal(acquired.owner, 'buyer')
      assert.equal(acquired.loadouts.length, 0)
      await useWardrobe(c, 'Gear', 'Phantom Scope B')
      await c.click('Gear slot')
      await c.see('Current · Phantom Scope B')
      await c.click('Unlock private loadouts')
      await c.field('Loadout name').fill('R2 new buyer look')
      await c.click('Save current loadout')
      await c.confirm('Save current loadout', 2)
      await c.click('Return to original page')
      await c.page().reload()
      await c.click('Unlock private loadouts')
      await c.see('R2 new buyer look')
      assert(!(await c.soul(id)).loadouts.some(look => look.name === 'R2 seller look'))
      await c.save('09-resale', 'same-soul-new-buyer-look', 320)
      pass('09-resale', { soul: id, paid: order.payload.price, revision: (await c.soul(id)).revision })
      await c.switchWallet(owner)
      await c.go('/so/mine/packs')
      await c.see(pack.results.passId)
      await c.go('/so/mine/components')
      await c.see(body.results.assetId)
      await c.go('/request/' + oldLook.id)
      await c.heading('Save current loadout · Success')
      await c.go('/so/mine/activity')
      const revenue = (await c.db()).revenue.player
      assert(revenue > 0)
      await c.click('Withdraw earnings')
      await c.confirm('Withdraw demo earnings')
      await c.click('Return to original page')
      assert.equal((await c.db()).withdrawals.player, revenue)
      await c.save('18-soul-seller', 'seller-withdrawal-after-handoff')
      pass('18-soul-seller', { soul: id, item: body.results.assetId, pass: pack.results.passId, sellerLookReceipt: oldLook.id, withdrawal: revenue })
    },
  },
  {
    roles: ['11-oc-import'],
    async run(c, pass) {
      await c.openFromDirectory('11-oc-import')
      await c.click('Continue')
      await c.field('Source file').setInputFiles('docs/role-runs/11-oc-import/fixtures/old-candidate.json')
      await c.see(/Parsed .*old-candidate\.json/)
      if (revisedChecks) {
        await c.click('Continue')
        await c.field('Soul Name').fill('Obsolete OC 081a373')
        await c.field('Description').fill('Old description 081a373')
        await prepareContent(c)
        const draft = (await c.db()).drafts['player/creation/import']
        assert(draft.name && draft.description && draft.cover && draft.persona && draft.memory && draft.skills)
        await c.click('Change source')
      }
      await c.field('Source file').setInputFiles('docs/role-runs/11-oc-import/fixtures/broken-replacement.json')
      await c.see(/Could not parse broken-replacement\.json/)
      await c.click('Continue')
      await c.see('Select and parse a valid source file.')
      if (revisedChecks) {
        const draft = (await c.db()).drafts['player/creation/import']
        for (const key of ['source', 'sourceName', 'name', 'description', 'cover', 'persona', 'memory', 'skills']) assert(!draft[key], key)
        assert.deepEqual(draft.mapping, {})
        await c.save('11-oc-import', 'old-source-cleared', 320)
      }
      await c.field('Source file').setInputFiles('docs/role-runs/11-oc-import/fixtures/lantern-keeper-oc.json')
      await c.see(/Parsed .*lantern-keeper-oc\.json/)
      await c.click('Continue')
      const fixture = JSON.parse(await readFile('docs/role-runs/11-oc-import/fixtures/lantern-keeper-oc.json', 'utf8'))
      const [nameField, descriptionField] = Object.keys(fixture)
      if (revisedChecks) {
        assert.equal(await c.field('Soul Name').inputValue(), '')
        assert.equal(await c.field('Description').inputValue(), '')
      }
      await c.field('Map ' + nameField).selectOption('name')
      await c.field('Map ' + descriptionField).selectOption('description')
      await c.page().locator('input[type="file"]').first().setInputFiles('dist/assets/oc/oc-wayfinder.png')
      await c.click('Use this crop')
      if (!process.env.JOURNEY_FAST_CROP) await c.see(/1024 × 1024.*cropped/)
      await prepareContent(c)
      const id = await issueSoul(c, 'Import Soul')
      await c.page().getByText('Imported field mapping', { exact: true }).click()
      await c.see('lantern-keeper-oc.json')
      await c.see('Skipped')
      assert.equal((await c.soul(id)).name, fixture[nameField])
      assert((await c.soul(id)).cover.startsWith('local:'))
      await c.save('11-oc-import', 'mapped-fields-from-correct-source', 320)
      if (revisedChecks) {
        await c.switchWallet(buyer)
        assert.equal(await c.page().getByText('Imported field mapping', { exact: true }).count(), 0)
        assert.equal(await c.page().getByText('lantern-keeper-oc.json', { exact: true }).count(), 0)
      }
      pass('11-oc-import', { soul: id, source: 'lantern-keeper-oc.json' })
    },
  },
  {
    roles: ['12-nft-join'],
    async run(c, pass) {
      await c.openFromDirectory('12-nft-join')
      await c.switchWallet(owner)
      await c.see(/Personal Join uses the demo NFT Holder wallet/)
      assert.equal(await c.button(/TINY Starfarer Original/).count(), 0)
      await c.switchWallet(nft)
      await c.click(/TINY Starfarer Original/)
      await c.click('Continue')
      await prepareContent(c)
      let id
      if (revisedChecks) {
        await c.click('Continue')
        await c.click('Review fees & continue')
        await c.see('NFT-STARFARER-001')
        const receipt = await c.confirm('Personal Join', 2)
        await c.see('NFT-STARFARER-001')
        assert.equal(receipt.payload.nftId, 'NFT-STARFARER-001')
        await c.save('12-nft-join', 'original-nft-on-issuance-receipt', 320)
        await c.click('View Soul')
        id = receipt.results.soulId
        assert.equal(await c.page().getByTestId('detail-soul').textContent(), id)
      } else id = await issueSoul(c, 'Personal Join')
      const linked = await c.soul(id)
      assert.equal(linked.nftId, 'NFT-STARFARER-001')
      assert.equal(linked.owner, 'nft')
      await c.click('Memory')
      await c.page().getByText('Founding memory', { exact: true }).click()
      await c.see(/Neon Archive/)
      await c.switchWallet(buyer)
      await c.see(/matching access grant/)
      await c.switchWallet(nft)
      await c.go('/so/create/join')
      await c.click('Open latest result')
      await c.click('View Soul')
      await c.see('NFT-STARFARER-001')
      assert.equal((await c.db()).souls.filter(soul => soul.nftId === linked.nftId).length, 1)
      await c.save('12-nft-join', 'original-nft-retained', 320)
      pass('12-nft-join', { soul: id, nft: linked.nftId, owner: linked.owner })
    },
  },
  {
    roles: ['13-collection-author', '14-collection-right'],
    async run(c, pass) {
      await c.openFromDirectory('13-collection-author')
      await c.click('Use Collection sample')
      await c.field('Collection name').fill('R2 Courier Register')
      await c.field('Collection royalty (%)').fill('6')
      await c.click('Continue')
      await c.field('Add members').selectOption('bulk')
      const membersInput = c.field('Choose member folder')
      await membersInput.setInputFiles('dist/assets/members')
      await c.see('2. TINY Wayfinder')
      if (revisedChecks) {
        const invalid = resolve(output, 'invalid-member-batch')
        await mkdir(invalid, { recursive: true })
        await writeFile(resolve(invalid, 'template.csv'), 'Soul Name,Description,Tags,Royalty\nMissing assets,,,5\n')
        await membersInput.setInputFiles(invalid)
        await c.see(/Row 1 requires a name and a numbered folder/)
        assert.deepEqual((await c.db()).drafts['player/creation/collection'].members, [])
        assert.equal(await c.page().getByText('2. TINY Wayfinder', { exact: true }).count(), 0)
        await c.click('Continue')
        await c.see('Load members that fit the Collection capacity.')
        await c.save('13-collection-author', 'invalid-batch-clears-members', 320)
        await membersInput.setInputFiles('dist/assets/members')
        await c.see('2. TINY Wayfinder')
      }
      await c.click('Continue')
      await c.page().getByRole('checkbox', { name: 'List Collection Right at launch' }).check()
      await c.field('Listing price (demo USDC)').fill('15')
      await c.click('Review fees & continue')
      const issued = await c.confirm('Create Collection', 4)
      const { collectionId, members } = issued.results
      assert.equal(members.length, 2)
      assert.equal(new Set(members).size, 2)
      await c.click('View Collection')
      await c.see('2 issued members')
      await c.save('13-collection-author', 'batch-and-member-ids')
      await c.follow('13-collection-author', 'right', '14-collection-right', 'quote')
      await c.switchWallet(buyer)
      const purchase = await c.purchase('Collection Right')
      assert.equal(purchase.results.assetId, collectionId)
      await c.click('View Collection Right')
      assert.equal(await c.button('Add member').count(), 0)
      await c.switchWallet(owner)
      await c.click('Add member')
      await c.heading('Step 1 · Basic Info')
      await c.click('Use Wayfinder sample')
      await c.page().waitForFunction(() => document.querySelector('input[maxlength="80"]')?.value.includes('Wayfinder'))
      await c.field('Soul Name').fill('R2 Third Courier')
      await c.click('Continue')
      const third = await issueSoul(c, 'Add Collection member')
      await c.go('/so/collection/' + collectionId)
      await c.see('3 issued members')
      await c.save('13-collection-author', 'third-member-after-right-transfer')
      assert.equal((await c.soul(third)).collectionId, collectionId)
      await c.go('/so/soul/' + members[0])
      await c.listing('List Soul', 'List Soul', '10')
      await c.click('View asset')
      await c.switchWallet(nft)
      await c.purchase('Soul')
      await c.click('View asset')
      assert.equal((await c.soul(members[0])).owner, 'nft')
      const right = (await c.db()).collections.find(row => row.id === collectionId)
      assert.equal(right.owner, 'buyer')
      assert.equal(right.creator, 'player')
      pass('13-collection-author', { collection: collectionId, members: [...members, third], creator: right.creator })
      await c.switchWallet(buyer)
      await c.go('/so/mine/activity')
      await c.see('Collection royalty · 0.60 demo USDC')
      assert.equal((await c.db()).revenue.buyer, 0.6)
      await c.click('Withdraw earnings')
      await c.confirm('Withdraw demo earnings')
      await c.click('Return to original page')
      assert.equal((await c.db()).withdrawals.buyer, 0.6)
      await c.save('14-collection-right', 'independent-member-royalty')
      pass('14-collection-right', { right: collectionId, member: members[0], withdrawn: 0.6, memberOwner: 'nft' })
    },
  },
  {
    roles: ['15-memory-collaborator', '16-content-reader'],
    async run(c, pass) {
      await c.openFromDirectory('15-memory-collaborator')
      const authorization = await grant(c, 'Append Memory', buyer)
      await c.follow('15-memory-collaborator', 'handoff', '15-memory-collaborator', 'compose')
      await c.click('Open Memory')
      await c.switchWallet(buyer)
      const text = 'R2 relay log · permissions on Wayfinder.'
      await c.field('New memory').fill(text)
      await c.click('Append memory')
      await c.see(text)
      const append = await c.confirm('Append memory')
      await c.click('Open Memory')
      assert.equal(await c.page().getByText('Memory 1', { exact: true }).count(), 0)
      await c.save('15-memory-collaborator', 'append-without-read', 320)
      await c.switchWallet(creator)
      await c.page().getByText('Memory 1', { exact: true }).click()
      await c.see(text)
      await c.go(wayfinder + '/access')
      await c.click('Revoke all')
      await c.confirm('Revoke all access')
      await c.switchWallet(buyer)
      await c.go(wayfinder + '/memory')
      await c.see(/matching access grant/)
      assert.equal(await c.button('Append memory').count(), 0)
      assert((await c.soul('SOUL-WAYFINDER')).memories.some(memory => memory.text === text))
      pass('15-memory-collaborator', { grant: authorization.id, append: append.id, soul: 'SOUL-WAYFINDER' })
      await c.follow('15-memory-collaborator', 'revoked', '16-content-reader', 'owner-grant')
      await c.switchWallet(creator)
      await grant(c, 'Memory', buyer)
      await c.follow('16-content-reader', 'owner-grant', '16-content-reader', 'read-grant')
      await c.switchWallet(buyer)
      await c.go(wayfinder + '/memory')
      await c.page().getByText('Memory 1', { exact: true }).click()
      await c.see(text)
      assert.equal(await c.button('Append memory').count(), 0)
      await c.switchWallet(creator)
      await c.go(wayfinder + '/access')
      await c.field('Content kind').selectOption('character')
      await c.field('Price (demo USDC)').fill('3.25')
      await c.field('Duration (hours)').fill('3')
      await c.click('Save pricing')
      await c.confirm('Save access pricing')
      await c.openFromDirectory('16-content-reader')
      await c.click('Buy reading access · 3.25 demo USDC')
      await c.see('3 hours')
      await c.click('Prepare access request')
      const paid = await c.confirm('Purchase content access')
      await c.click('Read unlocked content')
      const downloaded = c.page().waitForEvent('download')
      await c.click('Download soul.md')
      assert.equal((await downloaded).suggestedFilename(), 'soul.md')
      await c.switchWallet(nft)
      await c.see(/matching access grant/)
      assert.equal(await c.button('Download soul.md').count(), 0)
      await c.switchWallet(buyer)
      await c.save('16-content-reader', 'paid-character-and-scoped-memory', 320)
      pass('16-content-reader', { request: paid.id, scope: paid.payload.scope, hours: paid.payload.hours })
    },
  },
  {
    roles: ['17-component-trader'],
    async run(c, pass) {
      await c.openFromDirectory('17-component-trader')
      await c.field('Search market').fill('ITEM-BODY-B')
      await c.page().locator('a[href="#/so/item/ITEM-BODY-B"]').first().click()
      await c.see('MAKER-TINY · V1')
      const bought = await c.purchase('Component')
      await c.click('View asset')
      await c.click('TINY Starfarer · Wardrobe')
      await c.click('Select Style')
      await c.click('Equip component')
      const equipped = await c.soul('SOUL-DEMO-TINY')
      assert.equal(equipped.equippedItems.body, bought.results.assetId)
      await c.click('Item details')
      await c.click('Review unequip and list')
      await c.field('Listing price (demo USDC)').fill('8.75')
      await c.click('Continue to wallet review')
      assert.equal((await c.soul(equipped.id)).equippedItems.body, bought.results.assetId)
      await c.confirm('List Component')
      await c.click('View asset')
      await c.switchWallet(nft)
      const resold = await c.purchase('Component')
      assert.equal(resold.results.assetId, bought.results.assetId)
      await c.click('View asset')
      await c.see(/This wallet needs an unlisted Soul/)
      const after = await c.soul(equipped.id)
      assert.equal(after.owner, 'player')
      assert.equal(after.equippedItems.body, undefined)
      assert.equal(after.equipment.gear, equipped.equipment.gear)
      await c.save('17-component-trader', 'new-holder-incompatible', 320)
      pass('17-component-trader', { item: resold.results.assetId, newOwner: 'nft', originalSoul: after.id })
    },
  },
]

async function checkMakerFee() {
  const c = await isolated()
  try {
    await c.openFromDirectory('03-maker')
    await c.go(maker)
    await c.page().getByRole('tab', { name: 'Commerce' }).click()
    await c.field('Access fee').fill('-1')
    await c.save('03-maker', 'negative-access-fee')
    await c.click('Publish')
    const review = c.button('Continue to publish')
    await c.save('03-maker', 'negative-access-preflight')
    if (await review.isDisabled()) return { id: 'IR-M03-01', status: 'pass', stoppedAt: 'preflight' }
    await review.click()
    const published = await c.confirm('Publish Maker', 2)
    const { makerId, version } = published.results
    const release = (await c.db()).makers.find(row => row.id === makerId).versions.find(row => row.number === version)
    assert.equal(release.data.accessFee, -1)
    await c.save('03-maker', 'negative-access-published')
    await c.switchWallet(buyer)
    const balance = (await c.db()).balances.buyer
    await c.go('/ac/player/' + makerId + '/v' + version)
    await c.click('Get Maker access')
    await c.page().waitForURL(url => /^#\/request\//.test(url.hash))
    const requestId = new URL(c.page().url()).hash.split('/').at(-1)
    await c.click('Approve and continue')
    await c.see('Confirmed failure')
    const state = await c.db()
    const request = state.requests.find(row => row.id === requestId)
    assert.equal(request.phases[0].amount, -1)
    assert.equal(request.status, 'failed')
    assert.equal(request.receipts.length, 0)
    assert.equal(state.balances.buyer, balance)
    await c.save('03-maker', 'negative-access-buyer-failure', 320)
    return { id: 'IR-M03-01', status: 'blocked', severity: 'P1', makerId, version,
      publishReceipt: published.id, request: request.id, price: -1, error: request.error,
      receipts: request.receipts.length, balanceBefore: balance, balanceAfter: state.balances.buyer }
  } catch (error) {
    return { id: 'IR-M03-01', status: 'needs-review', issue: error.message, url: c.page()?.url() }
  } finally {
    results.push({ roles: [], screenshots: c.evidence, handoffs: [], checks: [], errors: [] })
    await c.context.close()
  }
}

const results = []
const selected = new Set((process.env.JOURNEY_FILTER ?? '').split(',').filter(Boolean))
const pending = flows.filter(flow => !selected.size || flow.roles.some(id => selected.has(id)))
try {
  async function run(flow) {
    const c = await isolated()
    const entries = new Map()
    const pass = (id, readback) => entries.set(id, { id, status: 'pass', readback })
    const errors = []
    c.context.on('page', page => page.on('pageerror', error => errors.push(error.message)))
    try {
      await flow.run(c, pass)
    } catch (error) {
      const page = c.page()
      const artifact = flow.roles[0] + '-failure.png'
      if (page) await page.screenshot({ path: resolve(output, artifact), fullPage: true }).catch(() => {})
      for (const id of flow.roles) {
        if (entries.has(id)) continue
        entries.set(id, { id, status: 'needs-review', issue: error.message, stack: error.stack, url: page?.url(), screenshot: artifact })
      }
    } finally {
      const report = { roles: [...entries.values()], screenshots: c.evidence, handoffs: c.transitions, checks: c.checks, errors }
      results.push(report)
      console.log(JSON.stringify(report.roles.map(({ id, status, issue }) => ({ id, status, issue: issue?.split('\n')[0] }))))
      await c.context.close()
    }
  }
  for (let offset = 0; offset < pending.length; offset += 3) {
    await Promise.all(pending.slice(offset, offset + 3).map(run))
  }
  if (revisedChecks && (!selected.size || selected.has('03-maker') || selected.has('maker-fee'))) {
    const fee = await checkMakerFee()
    results.at(-1).checks.push(fee)
    console.log(JSON.stringify(fee))
  }
} finally {
  const report = { origin: origin.href, commit: freeze.commit, fingerprints, browser: browser.version(), results }
  const suffix = selected.size ? '-' + [...selected].join('-') : ''
  await writeFile(resolve(output, 'product-round-2' + suffix + '.json'), JSON.stringify(report, null, 2) + '\n')
  const failed = results.some(group => group.errors.length || group.roles.some(role => role.status !== 'pass')
    || group.checks.some(check => check.status !== 'pass')
    || group.screenshots.some(shot => shot.layout.page > shot.layout.viewport))
  if (failed) process.exitCode = 1
  await browser.close()
}
