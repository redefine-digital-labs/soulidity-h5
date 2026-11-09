import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const base = new URL(process.env.H5_URL ?? 'http://127.0.0.1:8771/')
const freeze = JSON.parse(await readFile(process.env.H5_FREEZE, 'utf8'))
const output = process.argv[2]
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const fingerprints = {
  app: 'app.js', theme: 'theme.css', entry: 'journeys/index.html',
  catalog: 'journeys/catalog.json', manifest: 'journeys/manifest.json',
}
for (const [key, path] of Object.entries(fingerprints)) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200, path)
  assert.equal(sha256(Buffer.from(await response.arrayBuffer())), freeze.fingerprints[key], path)
}
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH
  ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const runs = []
try {
  for (const width of [1440, 390]) {
    const viewport = { width, height: width === 390 ? 844 : 980 }
    const context = await browser.newContext({ viewport })
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const click = name => page.getByRole('button', { name, exact: true }).first().click()
    const visible = name => page.getByText(name, { exact: true }).first().waitFor()
    const choose = async outcome => {
      await page.getByLabel('Simulated wallet response', { exact: true }).selectOption(outcome)
      await click('Approve and continue')
    }
    const read = async () => {
      const state = await page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
      const request = state.requests.find(record => record.id === id)
      const soul = state.souls.find(asset => asset.id === 'SOUL-WAYFINDER')
      return { status: request.status, signed: request.signed ?? null, receipts: request.receipts.length,
        amount: request.receipts[0]?.amount ?? 0, owner: soul.owner, epoch: soul.epoch,
        buyerBalance: state.balances.buyer }
    }
    const screens = []
    const capture = async (step, target = page) => {
      const fits = await target.evaluate(() => {
        document.activeElement.blur()
        window.scrollTo(0, 0)
        return document.documentElement.scrollWidth <= innerWidth + 1
      })
      assert(fits)
      const file = step + '-' + width + '.png'
      const bytes = await target.screenshot({ path: join(output, file), fullPage: true })
      screens.push({ step, file, sha256: sha256(bytes), route: new URL(target.url()).hash })
    }
    await page.goto(new URL('?journey=01-visitor#/so/market', base).href)
    await page.locator('a[href="#/so/soul/SOUL-WAYFINDER"]').first().click()
    await click('Buy Soul')
    await click('Prepare purchase request')
    const requestUrl = page.url()
    const id = new URL(requestUrl).hash.split('/').at(-1)
    assert.match(new URL(requestUrl).hash, /^#\/request\//)
    const initial = await read()
    await click('Cancel review')
    const cancelled = await read()
    assert.deepEqual(cancelled, { ...initial, status: 'cancelled' })
    await click('Resume original request')
    await choose('rejected')
    await visible('Signature declined')
    const rejected = await read()
    assert.deepEqual(rejected, { ...initial, status: 'rejected' })
    await capture('rejected')
    await page.reload()
    await visible('Signature declined')
    await click('Resume original request')
    await choose('unknown')
    await visible('Result unknown')
    const unknown = await read()
    assert(unknown.signed)
    assert.deepEqual(unknown, { ...initial, status: 'unknown', signed: unknown.signed })
    await capture('unknown')
    await click('Retry same request')
    assert.deepEqual(await read(), unknown)
    await page.getByText('The original signature is still pending. Query it to recover the receipt.', { exact: true }).waitFor()

    await page.locator('.wallet-button').click()
    await page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: /Player/ }).first().click()
    await page.goto(requestUrl)
    await page.getByRole('button', { name: 'Switch to the preparing demo wallet' }).waitFor()
    assert.equal(await page.getByRole('button', { name: 'Query original transaction' }).count(), 0)
    assert.deepEqual(await read(), unknown)
    await capture('wrong-wallet')
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: /Market Buyer/ }).click()
    await page.reload()
    await visible('Result unknown')
    assert.deepEqual(await read(), unknown)

    const persisted = await context.storageState()
    const reopened = await browser.newContext({ viewport, storageState: persisted })
    const recovery = await reopened.newPage()
    await recovery.goto(requestUrl)
    await recovery.getByText('Result unknown', { exact: true }).first().waitFor()
    await recovery.getByRole('button', { name: 'Query original transaction', exact: true }).click()
    await recovery.getByRole('heading', { name: 'Buy Soul · Success', exact: true }).waitFor()
    await capture('receipt', recovery)
    await recovery.reload()
    await recovery.getByRole('heading', { name: 'Buy Soul · Success', exact: true }).waitFor()
    const final = await recovery.evaluate(requestId => {
      const state = JSON.parse(localStorage.getItem('ac-so-journey-v1'))
      const request = state.requests.find(record => record.id === requestId)
      const soul = state.souls.find(asset => asset.id === 'SOUL-WAYFINDER')
      return { status: request.status, signed: request.signed, receipts: request.receipts.length,
        ref: request.receipts[0].ref, amount: request.receipts[0].amount, owner: soul.owner,
        epoch: soul.epoch, buyerBalance: state.balances.buyer }
    }, id)
    assert.equal(final.status, 'complete')
    assert.equal(final.ref, unknown.signed)
    assert.equal(final.receipts, 1)
    assert.equal(final.owner, 'buyer')
    assert.equal(final.epoch, initial.epoch + 1)
    assert.equal(final.buyerBalance, initial.buyerBalance - final.amount)
    assert.deepEqual(errors, [])
    runs.push({ viewport, requestId: id, initial, cancelled, rejected, unknown, final, screens,
      notes: ['Retry same request left signed reference, status, fees and ownership unchanged',
        'Wrong wallet could not query', 'New context rehydrated browser-local state and recovered one receipt'] })
    await reopened.close()
    await context.close()
  }
  await writeFile(join(output, 'recovery-readback.json'), JSON.stringify({
    environment: 'historical-frozen-h5-simulated-wallet', chrome: browser.version(),
    productGit: freeze.commit, origin: base.origin, fingerprints: freeze.fingerprints, runs,
  }, null, 2) + '\n')
} finally {
  await browser.close()
}
