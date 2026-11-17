import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const origin = new URL(process.env.PACK_QA_ORIGIN)
assert.equal(origin.protocol, 'http:')
assert(['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname))
const output = process.env.PACK_QA_OUTPUT
const expectedAppSha = process.env.PACK_QA_APP_SHA
const response = await fetch(new URL('app.js', origin))
assert.equal(response.status, 200)
const appSha = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
assert.equal(appSha, expectedAppSha)
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH
  ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
await mkdir(output, { recursive: true })

const checks = {}
const screenshots = []
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const page = await context.newPage()
  page.setDefaultTimeout(9000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const go = route => page.goto(new URL('#' + route, origin).href)
  const button = name => page.getByRole('button', { name, exact: true }).first()
  const click = name => button(name).click()
  const see = text => page.getByText(text, { exact: typeof text === 'string' }).first().waitFor()
  const heading = name => page.getByRole('heading', { name, exact: true }).waitFor()
  const wallet = async name => {
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: new RegExp(name) }).click()
    assert.equal(await page.locator('.wallet-button').innerText(), name)
  }
  const ledger = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const request = state => state.requests.find(row => row.id === new URL(page.url()).hash.split('/').at(-1))
  const shot = async name => {
    const file = name + '.png'
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    const bytes = await page.screenshot({ path: join(output, file), fullPage: true, animations: 'disabled' })
    screenshots.push({ file, sha256: createHash('sha256').update(bytes).digest('hex'), route: new URL(page.url()).hash })
  }
  const player = '/ac/player/MAKER-TINY/v1'
  const offer = '/so/pack/PACK-ARCHIVE'
  const buy = 'Review Paid Pack purchase'
  const unified = process.env.PACK_QA_SCOPE === 'unified-pack-showcase'
  const soulCopy = 'Available for this Soul'
  if (unified) {
    await go('/so/market/packs')
    await see('Buy a paid Pack for a compatible Soul you already own. It follows that Soul when sold. Free and included Packs follow their own access rules.')
    const layouts = []
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 })
      for (const [label, market] of [['Souls','souls'], ['Collections','collections'], ['Components','components'], ['Expansion Packs','packs']]) {
        await click(label)
        await page.waitForURL(url => url.hash === '#/so/market/' + market)
      }
      const labels = await button('Expansion Packs').evaluate(active => {
        const { left, right } = active.parentElement.getBoundingClientRect()
        return [...active.parentElement.querySelectorAll('button')].map(tab => {
          const bounds = tab.getBoundingClientRect()
          const label = document.createRange()
          label.selectNodeContents(tab)
          const textRects = [...label.getClientRects()].map(({ left, right, width }) => ({ left, right, width }))
          return { label: tab.textContent, inside: bounds.left >= left && bounds.right <= right,
            textVisible: textRects.length > 0 && textRects.every(rect => rect.width > 0 && rect.left >= left && rect.right <= right) }
        })
      })
      assert.deepEqual(labels.map(tab => tab.label), ['Souls', 'Collections', 'Components', 'Expansion Packs'])
      assert(labels.every(tab => tab.inside && tab.textVisible), JSON.stringify({ width, labels }))
      layouts.push({ width, labels })
      await shot('00-pack-market-' + width)
    }
    checks.marketLayouts = layouts
  }
  async function completeSoul() {
    await go(player)
    if (await button('Start making').isVisible()) await click('Start making')
    await click('Export & Complete')
    if (await button('Start another OC').isVisible()) {
      await click('Start another OC')
      await click('Export & Complete')
    }
    assert.equal(await button(buy).count(), 0)
    await click('Player Complete')
    await click('Approve and continue')
    await click('Approve and continue')
    await heading('Player Complete · Success')
    const result = request(await ledger())
    assert.equal(result.payload.makerVersion, 1)
    assert.deepEqual(result.payload.attachedPacks, [])
    return result.results.soulId
  }

  await page.goto(new URL('?journey=09-resale#/so/market', origin).href)
  assert.equal(await page.locator('.wallet-button').innerText(), 'Market Buyer')
  const initial = await ledger()
  await go(offer)
  await see('Acquire or complete a compatible Soul before purchasing this Pack.')
  assert.equal(await button(buy).count(), 0)
  await go(offer + '/SOUL-DEMO-TINY')
  await see(/selected Soul is unavailable for this wallet/)
  assert.equal(await button(buy).count(), 0)
  assert.deepEqual((await ledger()).requests, initial.requests)
  assert.deepEqual((await ledger()).balances, initial.balances)
  checks.noSoulAndWrongWallet = 'blocked without request or charge'
  await shot('01-pack-wrong-wallet')

  const target = await completeSoul()
  const other = await completeSoul()
  assert.notEqual(target, other)
  await go(offer + '/' + target)
  assert.equal(await page.getByLabel('Target Soul').inputValue(), target)
  const before = await ledger()
  await click(buy)
  const quote = request(await ledger())
  assert.equal(quote.payload.soulId, target)
  assert.equal(quote.payload.split.price, 4)
  await click('Cancel review')
  assert.deepEqual((await ledger()).balances, before.balances)
  await click('Resume original request')
  await click('Approve and continue')
  await heading('Purchase Paid Pack · Success')
  const purchased = await ledger()
  const receipt = request(purchased)
  assert.equal(receipt.id, quote.id)
  assert.equal(receipt.receipts.length, 1)
  assert.equal(receipt.receipts[0].amount, 4)
  assert.equal(purchased.balances.buyer, before.balances.buyer - 4)
  assert.equal(purchased.souls.find(soul => soul.id === target).packPasses['PACK-ARCHIVE'].id, receipt.results.passId)
  assert.equal(purchased.souls.find(soul => soul.id === other).packPasses['PACK-ARCHIVE'], undefined)
  assert.equal(purchased.entitlements['buyer/PACK-ARCHIVE'], undefined)
  checks.purchase = { target, other, wallet: 'Market Buyer', pack: 'PACK-ARCHIVE', request: receipt.id,
    pass: receipt.results.passId, amount: 4, denomination: 'demo USDC', receipt: receipt.receipts[0],
    balanceBefore: before.balances.buyer, balanceAfter: purchased.balances.buyer }
  await shot('02-pack-purchase-receipt')
  await go(offer + '/' + other)
  await button(buy).waitFor()
  assert.equal(await button('Open Soul wardrobe').count(), 0)
  if (unified) assert.equal(await page.getByText(soulCopy,{ exact:true }).count(), 0)
  await shot('03-pack-other-soul')
  await go(offer + '/' + target)
  await button('Open Soul wardrobe').waitFor()
  assert.equal(await button(buy).count(), 0)
  if (unified) {
    await see(soulCopy)
    assert.equal(await page.getByText('Available for this release',{ exact:true }).count(), 0)
    checks.purchasedStyleLabel = { target, label: soulCopy }
    await shot('04-pack-available-for-this-soul')
  }
  await click('Open Soul wardrobe')
  await page.waitForURL(url => url.hash === '#/so/wardrobe/' + target + '/PACK-ARCHIVE')
  await click('Gear slot')
  await click('Archive Expedition Pack')
  await page.getByRole('button', { name: /^(Equip|Replace) selected$/ }).click()
  await page.reload()
  await click('Gear slot')
  await see('Current · Archive Expedition Pack')
  checks.ownedPackEntry = { target, appliedAfterRefresh: true }
  await shot('04-pack-used-after-refresh')

  await wallet('OC Owner')
  await go(offer + '/' + target)
  await see(/selected Soul is unavailable for this wallet/)
  assert.equal(await button(buy).count(), 0)
  assert.equal(await button('Open Soul wardrobe').count(), 0)
  if (unified) assert.equal(await page.getByText(soulCopy,{ exact:true }).count(), 0)
  const final = await ledger()
  assert.equal(final.requests.filter(row => row.kind === 'packAccess' && row.status === 'complete').length, 1)
  assert.deepEqual(errors, [])
  checks.walletIsolation = { originalPayer: 'Market Buyer', deniedWallet: 'OC Owner' }
  await writeFile(join(output, 'results.json'), JSON.stringify({
    commitOrBase: process.env.PACK_QA_COMMIT, scope: process.env.PACK_QA_SCOPE, appSha, origin: origin.href,
    chrome: browser.version(), utc: new Date().toISOString(), checks, screenshots, errors,
  }, null, 2) + '\n')
} finally {
  await browser.close()
}
