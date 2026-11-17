import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { chromium } from 'playwright'

const { values } = parseArgs({
  options: {
    freeze: { type: 'string' },
    origin: { type: 'string' },
    output: { type: 'string' },
    'diagnostic-app-sha': { type: 'string' },
  },
})
assert(values.freeze && values.origin && values.output,
  'Usage: node replay-frozen.mjs --freeze freeze.json --origin http://127.0.0.1:PORT/ --output NEW_DIRECTORY')
const origin = new URL(values.origin)
assert.equal(origin.protocol, 'http:')
assert.equal(origin.hostname, '127.0.0.1', 'Serve the extracted freeze on loopback')
assert.equal(origin.href, origin.origin + '/', 'Pass the root of the served freeze')

const freeze = JSON.parse(await readFile(values.freeze, 'utf8'))
const diagnosticAppSha = values['diagnostic-app-sha']
const files = {
  app: 'app.js',
  theme: 'theme.css',
  entry: 'journeys/index.html',
  catalog: 'journeys/catalog.json',
  manifest: 'journeys/manifest.json',
  ecosystemEntry: 'journeys/ecosystem/index.html',
  ecosystemCatalog: 'journeys/ecosystem/catalog.json',
}
assert(freeze.commit && freeze.ruleCommit && /^[a-f0-9]{64}$/.test(freeze.archiveSha256),
  'Use an integration freeze manifest with commit, ruleCommit and archiveSha256')
if (diagnosticAppSha) {
  assert(/^[a-f0-9]{64}$/.test(diagnosticAppSha) && diagnosticAppSha !== freeze.fingerprints.app,
    'Provide the SHA-256 of the substituted app.js only for an isolated diagnostic')
}
async function servedFile(path) {
  const response = await fetch(new URL(path, origin), {
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  })
  assert.equal(response.status, 200, path)
  return Buffer.from(await response.arrayBuffer())
}
const served = {}
for (const [key, path] of Object.entries(files)) {
  const sha256 = createHash('sha256').update(await servedFile(path)).digest('hex')
  assert.equal(sha256, key === 'app' && diagnosticAppSha ? diagnosticAppSha : freeze.fingerprints[key], path)
  served[key] = sha256
}

const cover = {
  name: 'oc-wayfinder.png',
  mimeType: 'image/png',
  buffer: await servedFile('assets/oc/oc-wayfinder.png'),
}
const layers = await Promise.all([
  ['Teal signal', 'signal-teal.png'],
  ['Amber signal', 'signal-amber.png'],
].map(async ([label, name]) => [label, {
  name, mimeType: 'image/png', buffer: await servedFile('assets/wardrobe-demo/' + name),
}]))
const fixture = name => fileURLToPath(new URL('../fixtures/' + name, import.meta.url))
const csvFixture = name => fileURLToPath(new URL('./fixtures/' + name, import.meta.url))
const persona = (await readFile(fixture('soul.md'), 'utf8')).trim()
const memory = (await readFile(fixture('memory.md'), 'utf8')).trim()
const roleEntry = new URL(files.entry + '#11-oc-import', origin).href
const ledgerKey = 'ac-so-journey-v1'
const out = resolve(values.output)
await mkdir(out)

function controls(page, width, scenario) {
  const button = name => page.getByRole('button', { name, exact: true }).first()
  const click = name => button(name).click()
  const field = name => page.getByLabel(name, { exact: true }).first()
  const see = text => page.getByText(text, { exact: typeof text === 'string' }).first().waitFor()
  const heading = name => page.getByRole('heading', { name, exact: true }).first().waitFor()
  const location = () => new URL(page.url()).hash
  const ledger = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), ledgerKey)
  const row = id => page.locator('.portfolio-row').filter({ has: page.getByText(id, { exact: true }) })
  const link = name => page.locator('main').getByRole('link', { name, exact: true }).first().click()
  async function wallet(name) {
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: new RegExp(name) }).click()
    assert.equal(await page.locator('.wallet-button').textContent(), name)
  }
  const screenshots = []
  async function shot(name, target = page) {
    const file = scenario + '-' + name + '-' + width + '.jpg'
    await target.screenshot({
      path: resolve(out, file), quality: 87, animations: 'disabled',
      style: '.toast { visibility:hidden !important }',
    })
    screenshots.push(file)
  }
  async function within(name) {
    const control = button(name)
    await control.scrollIntoViewIfNeeded()
    const bounds = await control.boundingBox()
    const [viewport, documentWidth] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
    assert.equal(documentWidth, viewport, location())
    assert(bounds && bounds.x >= -1 && bounds.x + bounds.width <= viewport + 1, name)
  }
  async function settle(name, steps = 1) {
    const id = location().split('/').at(-1)
    for (let i = 0; i < steps; i++) await click('Approve and continue')
    await heading(name + ' · Success')
    const request = (await ledger()).requests.find(row => row.id === id)
    assert.equal(request.status, 'complete', id)
    return request
  }
  return { page, button, click, field, see, heading, location, ledger, row, link, wallet, shot, within, settle, screenshots }
}

async function addImportContent({ page, click, field }) {
  await page.locator('.cover-picker input[type=file]').setInputFiles(cover)
  await click('Use this crop')
  await page.locator('img[alt="Cover preview"]').waitFor()
  await field('Upload soul.md').setInputFiles(fixture('soul.md'))
  await field('Upload memory.md').setInputFiles(fixture('memory.md'))
  await page.waitForFunction(({ persona, memory }) =>
    document.querySelector('textarea[aria-label="Soul Character"]')?.value.trim() === persona
    && document.querySelector('textarea[aria-label="Founding Memory"]')?.value.trim() === memory,
  { persona, memory })
}

async function jsonHandoff(controls, width) {
  const { page, button, click, field, see, heading, location, ledger, row, link, wallet, shot, within, settle } = controls
  const initialBalances = (await ledger()).balances
  await click('Continue')
  await field('Source file').setInputFiles(fixture('old-candidate.json'))
  await see('Parsed 2 fields from old-candidate.json.')
  await click('Continue')
  await heading('Map fields and add content')
  assert.equal(await field('Soul Name').inputValue(), 'Old Harbour Scout')
  await addImportContent(controls)
  await click('Change source')
  await field('Source file').setInputFiles(fixture('broken-replacement.json'))
  await see(/Could not parse broken-replacement.json/)
  const invalidSourceDisablesContinue = await button('Continue').isDisabled()
  if (width === 390) await shot('bad-replacement')
  if (!invalidSourceDisablesContinue) await click('Continue')
  await heading('Upload source data')
  await page.reload()
  await heading('Upload source data')
  const reloadedInvalidSourceDisablesContinue = await button('Continue').isDisabled()
  const stateAfterInvalid = await ledger()
  assert.equal(stateAfterInvalid.requests.length, 0)
  assert.deepEqual(stateAfterInvalid.balances, initialBalances)
  const cleared = stateAfterInvalid.drafts['player/creation/import']
  for (const key of ['name', 'description', 'sourceName', 'persona', 'memory', 'cover']) {
    assert.equal(cleared[key], '', key)
  }
  if (width === 390) await within('Continue')
  await click('Back')
  await field('Source format').selectOption('CSV row')
  await click('Continue')
  await field('Source file').setInputFiles(csvFixture('two-characters.csv'))
  await see(/Parsed 2 fields from two-characters\.csv|Import one character at a time/)
  const multiRowCsvRejected = await button('Continue').isDisabled()
  if (multiRowCsvRejected) {
    await see(/Import one character at a time/)
  } else {
    await click('Continue')
    await heading('Map fields and add content')
    assert.equal(await field('Soul Name').inputValue(), 'First OC')
    assert.equal(await page.getByText('Second OC', { exact: true }).count(), 0)
  }
  if (width === 390) await shot('multi-row-csv', page.locator('main'))
  if (!multiRowCsvRejected) await click('Back')
  assert.equal((await ledger()).requests.length, 0)
  assert.deepEqual((await ledger()).balances, initialBalances)
  await click('Back')
  await field('Source format').selectOption('JSON file')
  await click('Continue')
  await field('Source file').setInputFiles(fixture('lantern-keeper-oc.json'))
  await see('Parsed 3 fields from lantern-keeper-oc.json.')
  await click('Continue')
  await field('Map short_bio').selectOption('name')
  await field('Map character_title').selectOption('name')
  assert.equal(await field('Map short_bio').inputValue(), '')
  await field('Map short_bio').selectOption('description')
  await field('Description').fill('Edited final description')
  await addImportContent(controls)
  await click('Continue')
  await see('lantern-keeper-oc.json')
  const mapping = page.getByRole('region', { name: 'Import field mapping' })
  const reviewShowsMapping = await mapping.isVisible()
  if (reviewShowsMapping) {
    for (const text of ['character_title → Name', 'Lantern Keeper', 'short_bio → Description', 'world_note → Skip']) {
      await mapping.getByText(text, { exact: true }).waitFor()
    }
    await mapping.getByText(/Edited final description/).waitFor()
    await mapping.getByText(/Edited after mapping/).waitFor()
  }
  if (width === 390) await shot('issue-preview')
  await click('Review fees & continue')
  const importId = location().split('/').at(-1)
  await click('Cancel review')
  await see('Review cancelled')
  assert.deepEqual((await ledger()).balances, initialBalances)
  await click('Resume original request')
  assert.equal(location().split('/').at(-1), importId)
  await click('Approve and continue')
  await see('1 of 2 confirmed')
  await field('Simulated wallet response').selectOption('unknown')
  await click('Approve and continue')
  await see('Result unknown')
  const signed = (await ledger()).requests.find(row => row.id === importId).signed
  await page.reload()
  await see('Result unknown')
  assert.equal((await ledger()).requests.find(row => row.id === importId).signed, signed)
  if (width === 390) await shot('reloaded-unknown')
  await wallet('Market Buyer')
  assert.equal(await button('Query original transaction').count(), 0)
  await wallet('OC Owner')
  await click('Query original transaction')
  await heading('Import Soul · Success')
  const created = (await ledger()).requests.find(row => row.id === importId)
  assert.deepEqual(created.receipts.map(receipt => receipt.amount), [0.04, 0.06])
  assert.equal(created.receipts[1].ref, signed)
  assert.equal((await ledger()).requests.length, 1)
  const id = created.results.soulId
  const soul = async () => (await ledger()).souls.find(row => row.id === id)
  const start = await soul()
  const expectedMapping = { character_title: 'name', short_bio: 'description', world_note: '' }
  assert.deepEqual(start.mapping, expectedMapping)
  assert.equal(start.name, 'Lantern Keeper')
  assert.equal(start.description, 'Edited final description')
  await click('My Souls')
  await row(id).getByRole('button',{name:'Manage',exact:true}).click()
  await click('Set up wardrobe')
  const setupRoute = location()
  await field('Upload base PNG').setInputFiles(cover)
  await click('Add layer Part')
  await field('Layer Part name').fill('Lantern signal')
  for (const [label, image] of layers) {
    await field('New layer name').fill(label)
    await field('Upload aligned Part PNG').setInputFiles(image)
    await see(label)
  }
  await page.getByRole('switch', { name: 'Enable Soul wardrobe' }).click()
  await page.getByRole('group', { name: 'Behavior for Lantern signal' })
    .getByRole('button', { name: 'Wardrobe Slot', exact: true }).click()
  await click('Review wardrobe setup')
  await see(/Once confirmed, Wardrobe stays enabled/)

  await page.getByRole('dialog').getByRole('button', { name: 'Back', exact: true }).click()
  assert.equal((await soul()).original, null)
  assert.equal((await ledger()).requests.length, 1)
  await click('Review wardrobe setup')
  await click('Create Soul equipment')
  await click('Approve and continue')
  assert.equal((await soul()).original, null)
  const enabled = await settle('Set up wardrobe')
  await click('View same Soul')
  await click('Wardrobe')
  await see('Permanently enabled')
  await click('Open Wardrobe')
  await see('Current · Teal signal')
  await click('Amber signal')
  await see(/Unsaved preview/)
  assert.equal((await soul()).revision, 1)
  await click('Replace selected')
  await page.reload()
  await see('Current · Amber signal')
  assert.equal((await soul()).revision, 2)
  const worn = await soul()

  await link('Soul details')
  await link('My Souls')
  assert.deepEqual(await row(id).getByRole('button').allTextContents(), ['Manage', 'Sell'])
  await row(id).getByRole('button', { name: 'Sell', exact: true }).click()
  await field('Listing price (demo USDC)').fill('10')
  const sellerDelivery = page.getByRole('region', { name: 'Soul delivery' })
  await sellerDelivery.waitFor()
  const deliveryCopy = await sellerDelivery.innerText()
  const equippedStyle = Object.values(worn.equipment).find(value => value.startsWith('style-'))
  assert(equippedStyle)
  const deliveryShowsStyleName = deliveryCopy.includes('Amber signal') && !deliveryCopy.includes(equippedStyle)
  assert(deliveryShowsStyleName || deliveryCopy.includes(equippedStyle))
  if (width === 1440) await shot('seller-delivery', page.getByRole('dialog'))
  await click('Continue to wallet review')
  const firstList = await settle('List Soul')
  await click('View asset')
  await click('View Wardrobe')
  await see(/Equipment is read-only while this Soul is listed/)
  assert.equal((await soul()).owner, 'player')
  await see('Current · Amber signal')
  await link('Return to listing controls to delist')
  await click('Delist')
  await click('Continue to wallet review')
  const delist = await settle('Delist Soul')
  await click('View asset')
  await click('Open Wardrobe')
  await see('Current · Amber signal')
  assert.equal(await button('Unequip Lantern signal').isEnabled(), true)
  await link('Soul details')
  await link('My Souls')
  await row(id).getByRole('button', { name: 'Sell', exact: true }).click()
  await field('Listing price (demo USDC)').fill('10')
  await click('Continue to wallet review')
  const secondList = await settle('List Soul')
  await click('View asset')
  const listing = location()
  await wallet('Market Buyer')
  await click('Buy Soul')
  const buyerDelivery = page.getByRole('region', { name: 'Soul delivery' })
  await buyerDelivery.waitFor()
  assert.equal(await buyerDelivery.innerText(), deliveryCopy)
  if (width === 1440) await shot('buyer-delivery', page.getByRole('dialog'))
  await click('Prepare purchase request')
  const purchase = await settle('Buy Soul')
  assert.equal(purchase.results.assetId, id)
  assert.deepEqual(purchase.results.wardrobeDelivery, secondList.payload.wardrobeDelivery)
  assert.deepEqual(purchase.receipts.map(receipt => receipt.amount), [10])
  await click('My Souls')
  await row(id).getByRole('button', { name: 'Manage', exact: true }).click()
  await see('lantern-keeper-oc.json')
  await page.getByText('Imported field mapping', { exact: true }).click()
  await see('Skipped')
  await click('Soul Character')
  await see(persona)
  await click('Memory')
  await see(memory)
  await click('Open Wardrobe')
  await see('Current · Amber signal')
  assert.deepEqual((await soul()).equipment, worn.equipment)
  if (width === 390) await shot('inherited-amber')
  await click('Teal signal')
  await click('Replace selected')
  await page.reload()
  await see('Current · Teal signal')
  const wardrobe = location()
  await page.goto(new URL('#/request/' + purchase.id, origin).href)
  const receipt = page.getByRole('region', { name: 'Soul delivery' })
  await receipt.waitFor()
  assert.equal(await receipt.innerText(), deliveryCopy)
  if (width === 1440) await shot('original-receipt-after-equip')
  await page.goto(new URL(wardrobe, origin).href)
  await see('Current · Teal signal')
  await within('View original export')
  await click('View original export')
  await page.getByRole('img', { name: 'Original exported artwork' }).waitFor()
  await click('View current appearance')
  const after = await soul()
  const stableFields = ['id', 'ocId', 'stateId', 'sourceName', 'mapping', 'name', 'description',
    'cover', 'creator', 'memories', 'persona']
  for (const key of stableFields) assert.deepEqual(after[key], start[key], key)
  assert.equal(after.makerId, worn.makerId)
  assert.equal(after.makerVersion, 1)
  assert.equal(after.owner, 'buyer')
  assert.equal(after.epoch, start.epoch + 1)

  if (width === 390) {
    await page.setViewportSize({ width: 320, height: 760 })
    await within('View original export')
    await within('Unequip Lantern signal')
  }
  await link('Soul details')
  await wallet('OC Owner')
  await click('Overview')
  assert.equal(await page.getByText('lantern-keeper-oc.json', { exact: true }).count(), 0)
  assert.equal(await page.getByText('Imported field mapping', { exact: true }).count(), 0)
  await click('Soul Character')
  assert.equal(await page.getByText(persona, { exact: true }).count(), 0)
  await see(/owner and wallets with a matching access grant/)
  assert.equal(await button('Open Wardrobe').count(), 0)

  await wallet('Market Buyer')
  await page.goto(new URL('#/so/pack/PACK-ARCHIVE', origin).href)
  await see('Acquire or complete a compatible Soul before purchasing this Pack.')
  assert.equal(await button('Review Paid Pack purchase').count(), 0)

  await wallet('OC Owner')
  const final = await ledger()
  const source = final.makers.find(row => row.id === after.makerId)
  assert.equal(source.status, 'Private source')
  assert.equal(source.owner, 'player')
  const pack = final.packs.find(row => row.id === 'PACK-ARCHIVE')
  assert.notEqual(pack.makerId, after.makerId)
  assert.equal(final.souls.length, 3)
  return {
    checks: {
      invalidSourceDisablesContinue: invalidSourceDisablesContinue && reloadedInvalidSourceDisablesContinue,
      multiRowCsvRejected,
      reviewShowsMapping,
      deliveryShowsStyleName,
    },
    importRequest: created.id,
    originalSignedRef: signed,
    issueReceipts: created.receipts.map(({ ref, amount }) => ({ ref, amount })),
    soulId: id,
    stateId: after.stateId,
    wardrobeSetup: setupRoute,
    wardrobeRequest: enabled.id,
    listing,
    listingRequests: [firstList.id, delist.id, secondList.id],
    saleRequest: purchase.id,
    source: after.makerId,
    sourceController: source.owner,
    release: after.makerVersion,
    epoch: after.epoch,
    revision: after.revision,
    deliveryCopy,
    sellerProceeds: final.revenue.player,
    balances: final.balances,
  }
}

async function csvRecovery(ui, width, issues) {
  const { page, click, field, see, location, ledger, shot } = ui
  await field('Source format').selectOption('CSV row')
  await click('Continue')
  await field('Source file').setInputFiles(csvFixture('lantern-keeper.csv'))
  await see('Parsed 3 fields from lantern-keeper.csv.')
  await click('Continue')
  await field('Map character_title').selectOption('name')
  await field('Map short_bio').selectOption('description')
  assert.equal(await field('Soul Name').inputValue(), 'Lantern Keeper CSV')
  assert.equal(await field('Description').inputValue(), 'A keeper from a CSV')
  await addImportContent(ui)
  await click('Continue')
  await see('lantern-keeper.csv')
  await click('Review fees & continue')
  const requestId = location().split('/').at(-1)
  await click('Approve and continue')
  await see('1 of 2 confirmed')
  await field('Simulated wallet response').selectOption('unknown')
  await click('Approve and continue')
  await see('Result unknown')
  const original = (await ledger()).requests.find(row => row.id === requestId)
  const passphrase = 'local-demo-role11-backup'
  await page.locator('.backup summary').click()
  await field('Backup passphrase').fill(passphrase)
  await field('Include demo ledger for a fresh browser').check()
  const downloading = page.waitForEvent('download')
  await click('Download encrypted recovery')
  const download = await downloading
  assert.equal(download.suggestedFilename(), requestId + '.demo-recovery.json')
  const backup = {
    name: download.suggestedFilename(),
    mimeType: 'application/json',
    buffer: await readFile(await download.path()),
  }

  const context = await freshContext(width, issues)
  try {
    const coldPage = await context.newPage()
    const cold = controls(coldPage, width, 'csv-recovery')
    await coldPage.goto(new URL('#/requests', origin).href)
    await cold.wallet('Market Buyer')
    await coldPage.locator('.backup summary').click()
    await cold.field('Backup passphrase').fill(passphrase)
    await cold.field('Select encrypted recovery').setInputFiles(backup)
    await cold.click('Restore original request')
    await cold.see('Connect the preparing demo wallet.')
    assert.equal((await cold.ledger()).requests.length, 0)

    await cold.wallet('OC Owner')
    const summary = coldPage.locator('.backup summary')
    if (!await cold.field('Backup passphrase').isVisible()) await summary.click()
    await cold.field('Select encrypted recovery').setInputFiles(backup)
    await cold.field('Backup passphrase').fill('incorrect-test-passphrase')
    await cold.click('Restore original request')
    await cold.see('Backup or passphrase is invalid.')
    assert.equal((await cold.ledger()).requests.length, 0)
    await cold.field('Backup passphrase').fill(passphrase)
    await cold.click('Restore original request')
    await cold.click('Restore encrypted session')
    await cold.see('Result unknown')
    assert.equal(cold.location(), '#/request/' + requestId)
    const restored = (await cold.ledger()).requests.find(row => row.id === requestId)
    assert.equal(restored.signed, original.signed)
    assert.deepEqual(restored.receipts, original.receipts)
    await shot('restored-original-request', coldPage)

    await cold.click('Query original transaction')
    await cold.heading('Import Soul · Success')
    const state = await cold.ledger()
    assert.equal(state.requests.length, 1)
    const request = state.requests[0]
    assert.deepEqual(request.receipts.map(row => row.amount), [0.04, 0.06])
    assert.equal(request.receipts[1].ref, original.signed)
    const id = request.results.soulId
    const soul = state.souls.find(row => row.id === id)
    assert.equal(soul.name, 'Lantern Keeper CSV')
    assert.equal(soul.description, 'A keeper from a CSV')
    assert.equal(soul.sourceName, 'lantern-keeper.csv')
    assert.deepEqual(soul.mapping, { character_title: 'name', short_bio: 'description', world_note: '' })

    await cold.click('My Souls')
    await cold.row(id).getByRole('button', { name: 'Manage', exact: true }).click()
    await coldPage.reload()
    await cold.see('lantern-keeper.csv')
    await cold.click('Soul Character')
    await cold.see(persona)
    await cold.click('Memory')
    await cold.see(memory)
    await cold.click('Overview')
    await coldPage.getByText('Imported field mapping', { exact: true }).click()
    await cold.see('Skipped')
    await shot('readback', coldPage)
    return {
      importRequest: request.id,
      originalSignedRef: original.signed,
      receiptRefs: request.receipts.map(row => row.ref),
      soulId: id,
      stateId: soul.stateId,
      source: soul.sourceName,
      mapping: soul.mapping,
    }
  } finally {
    await context.close()
  }
}

const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
  headless: true,
})
const archiveKind = freeze.diagnostic === true ? 'isolated-full-build' : 'frozen-app'
const report = {
  buildKind: diagnosticAppSha ? 'isolated-app-override' : archiveKind,
  commit: freeze.commit,
  ruleCommit: freeze.ruleCommit,
  baseArchiveSha256: freeze.archiveSha256,
  served,
  browser: browser.version(),
  roleEntry,
  runs: [],
}
async function freshContext(width, issues) {
  const context = await browser.newContext({
    viewport: { width, height: width === 1440 ? 960 : 844 },
    hasTouch: width === 390,
    isMobile: width === 390,
  })
  context.setDefaultTimeout(6500)
  context.on('page', page => page.on('pageerror', error => issues.push(error.message)))
  context.on('response', response => {
    if (response.status() >= 400) issues.push(response.status() + ' ' + response.url())
  })
  return context
}

async function run(scenario, width, flow) {
  const issues = []
  const context = await freshContext(width, issues)
  let ui
  try {
    const catalog = await context.newPage()
    await catalog.goto(roleEntry)
    const opening = catalog.waitForEvent('popup')
    await catalog.locator('#role-route').click()
    const page = await opening
    await catalog.close()
    ui = controls(page, width, scenario)
    assert.equal(await page.locator('.wallet-button').textContent(), 'OC Owner')
    assert.equal((await ui.ledger()).requests.length, 0)
    const readback = await flow(ui, width, issues)
    assert.deepEqual(issues, [])
    const failedChecks = Object.keys(readback.checks ?? {}).filter(name => !readback.checks[name])
    return { scenario, width, passed: failedChecks.length === 0, failedChecks, readback, screenshots: ui.screenshots }
  } catch (error) {
    await ui?.shot('failure').catch(() => {})
    return { scenario, width, passed: false, error: String(error), route: ui?.location(), issues, screenshots: ui?.screenshots ?? [] }
  } finally {
    await context.close()
  }
}

try {
  report.runs.push(await run('json-handoff', 1440, jsonHandoff))
  report.runs.push(await run('json-handoff', 390, jsonHandoff))
  report.runs.push(await run('csv-recovery', 390, csvRecovery))
  report.passed = report.runs.every(run => run.passed)
  await writeFile(resolve(out, 'run.json'), JSON.stringify(report, null, 2) + '\n')
  for (const run of report.runs) {
    console.log(run.passed ? 'PASS' : 'FAIL', run.scenario, run.width, run.error ?? run.failedChecks.join(', '))
  }
  if (!report.passed) process.exitCode = 1
} finally {
  await browser.close()
}
