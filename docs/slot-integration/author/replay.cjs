;(async function () {
  const assert = require('node:assert/strict')
  const fs = require('node:fs/promises')
  const path = require('node:path')
  const { createHash } = require('node:crypto')
  const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
  const [origin, output, roundArg] = process.argv.slice(2)
  if (!origin || !output) throw Error('Usage: node replay.cjs ORIGIN EVIDENCE_DIRECTORY [ROUND]')
  const appRoot = origin.endsWith('/') ? origin : origin + '/'
  await fs.mkdir(output, { recursive: true })
  const appFingerprint = await fetch(new URL('app.js', appRoot))
  assert.equal(appFingerprint.status, 200)
  const bundleSha = createHash('sha256')
    .update(Buffer.from(await appFingerprint.arrayBuffer()))
    .digest('hex')
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  })
  try {
    for (const r of [
      {
        round: 1,
        width: 1440,
        height: 960,
        entry: '/ac/maker/MAKER-TINY/composable',
        color: 'teal',
        partKey: 'gear',
        partName: 'Gear',
      },
      {
        round: 2,
        width: 390,
        height: 844,
        entry: '/ac/packs/MAKER-TINY/v1',
        color: 'amber',
        partKey: 'back-signal',
        partName: 'Back signal',
      },
    ]) {
      if (roundArg && Number(roundArg) !== r.round) continue
      const out = path.join(output, 'author-round-' + r.round)
      await fs.mkdir(out, { recursive: true })
      const ctx = await browser.newContext({ viewport: { width: r.width, height: r.height } })
      const p = await ctx.newPage()
      p.setDefaultTimeout(8500)
      const errors = [],
        links = []
      p.on('pageerror', (e) => errors.push(e.message))
      const result = { ...r, appRoot, bundleSha, chrome: browser.version(), steps: links, errors }
      const ledger = () => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
      const hash = () => new URL(p.url()).hash
      const btn = (name, scope = p) => scope.getByRole('button', { name, exact: true }).first()
      const field = (name) => p.getByLabel(name, { exact: true }).first()
      const meta = async (name, scope = p) =>
        (
          await scope
            .locator('dl.meta > div')
            .filter({ has: p.getByText(name, { exact: true }) })
            .locator('dd')
            .first()
            .textContent()
        ).trim()
      const settle = async (name, count) => {
        const id = hash().split('/').at(-1)
        assert.match(id, /^REQ-/)
        for (let n = 0; n < count; n++) {
          await p.waitForFunction(
            ({ id, n }) => {
              const record = JSON.parse(localStorage.getItem('ac-so-journey-v1')).requests.find((x) => x.id === id)
              return record.status === 'review' && record.cursor === n
            },
            { id, n },
          )
          await btn('Approve and continue').click()
        }
        await p
          .getByRole('heading', { name: name + ' · Success', exact: true })
          .first()
          .waitFor()
        const record = (await ledger()).requests.find((x) => x.id === id)
        assert.equal(record.status, 'complete')
        return record
      }
      const capture = async (name, focus) => {
        await p.locator('.toast').waitFor({ state: 'hidden' })
        if (focus) await focus.scrollIntoViewIfNeeded()
        else await p.evaluate(() => scrollTo(0, 0))
        await p.evaluate(async () => {
          await document.fonts.ready
          await Promise.all([...document.images].map((i) => i.decode().catch(() => {})))
        })
        assert.ok(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          'Horizontal overflow at ' + hash(),
        )
        await p.screenshot({ path: path.join(out, name + '.png'), animations: 'disabled' })
        links.push({ screen: name, route: hash() })
      }
      const wallet = async (name) => {
        await p.locator('.wallet-button').first().click()
        await p
          .getByRole('dialog', { name: 'Demo wallet' })
          .getByRole('button', { name: new RegExp(name) })
          .click()
        assert.equal(await p.locator('.wallet-button').first().innerText(), name)
      }
      try {
        // Follow the control exposed by the original Maker or Pack surface.
        await p.goto(new URL('#' + r.entry, appRoot).href)
        await wallet('Market Buyer')
        const entryControl = p
          .getByRole('button', { name: /equipment slots|slot spec|workshop/i })
          .or(p.getByRole('link', { name: /equipment slots|slot spec|workshop/i }))
          .first()
        await entryControl.waitFor()
        await capture('01-existing-entry', entryControl)
        if (r.round === 2) {
          const publishedPack = p.getByRole('link', { name: /Signal Back Pack/ })
          await publishedPack.click()
          await p.waitForURL('**/#/ac/pack/PACK-SIGNAL')
          await capture('01b-published-pack', entryControl)
        }
        await entryControl.click()
        await p.waitForFunction(() => location.hash.includes('slot'))
        const targetPart = p.getByLabel(/equipment slot|wardrobe part|slot part|choose slot|select slot/i).first()
        if (
          r.round === 1 &&
          (await targetPart.count()) &&
          (await targetPart.evaluate((el) => el.tagName)) === 'SELECT'
        ) {
          const gear = await targetPart
            .locator('option')
            .evaluateAll((els) => els.find((el) => /Gear/i.test(el.textContent))?.value)
          if (gear) await targetPart.selectOption(gear)
        }
        const make = p
          .getByRole('button', { name: /make.*item|create.*item|design.*item|item studio/i })
          .or(p.getByRole('link', { name: /make.*item|create.*item|design.*item|item studio/i }))
          .first()
        await p.waitForURL('**/#/ac/slots/MAKER-TINY/v1/' + r.partKey)
        await p.getByRole('heading', { name: r.partName, exact: true }).first().waitFor()
        await capture('02-slot-reference')
        if (r.round === 2) await capture('02b-slot-controls', make)
        await make.click()
        await p.waitForURL('**/#/ac/items/MAKER-TINY/v1/' + r.partKey)
        await p.getByRole('heading', { name: 'Item Studio', exact: true }).waitFor()
        let source = await meta('Source')
        assert.equal(source, 'MAKER-TINY · V1')
        assert.equal(await field('Product type').inputValue(), 'External Item')
        assert.equal(await field('Target wardrobe Part').inputValue(), r.partKey)
        const style = 'Studio ' + r.color + ' signal'
        const name = 'TINY ' + r.color + ' relay'
        await field('New Product style label').fill(style)
        const imageName = 'signal-' + r.color + '.png'
        const res = await fetch(new URL('assets/wardrobe-demo/' + imageName, appRoot))
        assert.equal(res.status, 200)
        const png = Buffer.from(await res.arrayBuffer())
        if (r.round === 2) {
          await field('Upload Component PNG').setInputFiles({
            name: 'broken.png',
            mimeType: 'image/png',
            buffer: Buffer.from('invalid'),
          })
          assert.equal(await btn('Review Item Product').isDisabled(), true)
        }
        await field('Upload Component PNG').setInputFiles({ name: imageName, mimeType: 'image/png', buffer: png })
        await p.getByText(style, { exact: true }).first().waitFor()
        await field('Product name').fill(name)
        const composite = p.getByRole('img', { name: 'Equipment artwork preview' })
        await composite.waitFor()
        await p.waitForFunction(() => {
          const canvas = document.querySelector('canvas[aria-label="Equipment artwork preview"]')
          const pixels = canvas?.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data
          return pixels?.some((value, index) => index % 4 === 3 && value > 0)
        })
        await capture('03-author-artwork', composite)
        await btn('Review Item Product').click()
        const review = p.getByRole('dialog', { name: 'Review Item Product' })
        assert.equal(await meta('Part', review), r.partName)
        assert.equal(await meta('Maker release', review), source)
        await btn('Prepare storage and publication', review).click()
        const publication = await settle('Publish Item Product', 2)
        const product = publication.results.productId
        await btn('Open Item Product').click()
        assert.equal(await meta('Product controller'), 'Market Buyer')
        assert.equal(await meta('Issued wallet Items'), '0')
        assert.equal((await ledger()).items.filter((i) => i.productId === product).length, 0)
        await field('Recipient demo wallet').selectOption('player')
        await btn('Review issuance').click()
        const issue = p.getByRole('dialog', { name: 'Issue owned Item' })
        assert.equal(await meta('Product', issue), product)
        assert.equal(await meta('Recipient', issue), 'OC Owner')
        await capture('04-issue-to-recipient', issue)
        await btn('Continue to wallet review', issue).click()
        const issuance = await settle('Issue owned Item', 1)
        const item = issuance.results.assetId
        assert.equal(issuance.results.productId, product)
        await capture('05-issued-receipt')
        await btn('Wallet Components').click()
        const iidLink = p.locator('a[href="#/so/item/' + item + '"]').first()
        assert.equal(await iidLink.count(), 0)
        await wallet('OC Owner')
        await p.reload()
        await iidLink.click()
        assert.equal(await meta('Holder'), 'OC Owner')
        assert.equal(await meta('Item ID'), item)
        assert.equal(await meta('Product'), product)
        assert.equal(await meta('Slot'), r.partKey)
        const state = await ledger()
        const row = state.items.find((i) => i.id === item),
          definition = state.products.find((i) => i.id === product)
        assert.equal(row.owner, 'player')
        assert.equal(row.productId, product)
        assert.equal(row.makerVersion, 1)
        assert.equal(definition.controller, 'buyer')
        assert.equal(definition.issued, 1)
        await capture('06-recipient-inventory', p.getByRole('heading', { name: name, exact: true }))
        assert.deepEqual(errors, [])
        const after = await fetch(new URL('app.js', appRoot), {cache:'no-store'})
        assert.equal(after.status, 200)
        result.endBundleSha = createHash('sha256').update(Buffer.from(await after.arrayBuffer())).digest('hex')
        assert.equal(result.endBundleSha, bundleSha, 'The served build changed during this round')
        Object.assign(result, {
          passed: true,
          source,
          product,
          item,
          publicationRequest: publication.id,
          issueRequest: issuance.id,
          controller: 'buyer',
          recipient: 'player',
        })
        console.log(JSON.stringify(result))
      } catch (error) {
        Object.assign(result, {
          passed: false,
          error: error.message,
          route: hash(),
          controls: (await p.locator('button:visible, a:visible, select:visible').allTextContents()).slice(0, 80),
        })
        await p.screenshot({ path: path.join(out, 'failure.png') })
        throw error
      } finally {
        await fs.writeFile(path.join(out, 'result.json'), JSON.stringify(result, null, 2) + '\n')
        await ctx.close()
      }
    }
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
