const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { mkdir, readFile, writeFile } = require('node:fs/promises')
const { join } = require('node:path')
const { chromium, devices } = require('playwright')

const origin = process.env.ROLE15_H5_ORIGIN || 'http://127.0.0.1:8915/'
const width = Number(process.env.ROLE15_VIEWPORT || 1440)
const height = width === 1440 ? 1000 : width === 390 ? 844 : 700
const output = process.env.ROLE15_EVIDENCE_DIR || join(__dirname, 'evidence/2026-11-17')
const hashes = {
  'app.js': '7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca',
  'theme.css': 'abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3',
  'journeys/index.html': '2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb',
  'journeys/catalog.json': '917c3c878cd898932c4a013f4c25a80a9e3c07d95bb48a3db5796788a427c9b8'
}
const release = '05c0cea16454531ff5a633e914e33830e9aaf287'
const buyer = 'Market Buyer'
const creator = 'Maker Creator'
const newOwner = 'OC Owner'
const wayfinder = 'SOUL-WAYFINDER'
const name = 'Meridian Observatory 15'
const founding = 'Private founding memory for Meridian Observatory.'
const entryText = 'Meridian Observatory log: the northern lamp is ready.'
const report = { release, origin, width, height, timezone: 'Europe/Moscow', hashes, checks: {}, screenshots: [], errors: [] }
const button = (p, name) => p.getByRole('button', { name, exact: true })
const heading = (p, name) => p.getByRole('heading', { name, exact: true })
const visible = locator => locator.waitFor({ state: 'visible' })
const path = p => new URL(p.url()).hash.slice(1)
const soulPath = (id, tab) => '/so/soul/' + id + (tab ? '/' + tab : '')
const idOfRequest = p => path(p).split('/').at(-1)
const ledger = p => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const soul = async (p, id) => (await ledger(p)).souls.find(row => row.id === id)
const confirm = p => button(p, 'Approve and continue').click()
const back = p => button(p, 'Return to original page').click()
const picker = (p, tab) => button(p.locator('.product-tabs'), tab)
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const request = async (p, id) => (await ledger(p)).requests.find(row => row.id === id)

async function role(p, label) {
  await p.locator('.wallet-button').click()
  await p.getByRole('dialog', { name: 'Demo wallet' }).getByRole('button', { name: new RegExp(label) }).click()
  assert.equal(await p.locator('.wallet-button').innerText(), label)
}

async function tab(p, label, id) {
  await picker(p, label).click()
  await visible(heading(p, label === 'Access' ? 'Content access and pricing' : label))
  assert.equal(path(p), soulPath(id, label.toLowerCase()))
  assert.equal(await p.getByTestId('detail-soul').innerText(), id)
}

async function verifyBytes(route, response) {
  assert.equal(response.status, 200, route)
  assert.equal(digest(Buffer.from(await response.arrayBuffer())), hashes[route], route)
}

async function fromViewer(context, id, walletName) {
  const viewer = await context.newPage()
  viewer.setDefaultTimeout(9000)
  const response = await viewer.goto(origin + 'journeys/index.html#' + id)
  assert.equal(response.status(), 200)
  assert.equal(digest(await response.body()), hashes['journeys/index.html'])
  await visible(viewer.locator('#viewer'))
  assert.match(await viewer.locator('#start-wallet').innerText(), new RegExp(walletName))
  const script = context.waitForEvent('response', { predicate: r => r.url() === origin + 'app.js' })
  const popup = viewer.waitForEvent('popup')
  await viewer.locator('#role-route').click()
  const page = await popup
  page.setDefaultTimeout(9000)
  const app = await script
  assert.equal(app.status(), 200)
  assert.equal(digest(await app.body()), hashes['app.js'])
  assert.equal(await page.locator('.wallet-button').innerText(), walletName)
  return { viewer, page }
}

async function shot(p, name, control) {
  if (control) {
    await control.scrollIntoViewIfNeeded()
    await control.evaluate(element => element.scrollIntoView({ block: 'center', inline: 'nearest' }))
  } else {
    await p.evaluate(() => window.scrollTo(0, 0))
  }
  await p.evaluate(() => document.fonts.ready)
  const layout = await p.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }))
  assert.equal(layout.document, layout.viewport)
  const file = width + '-' + name + '.png'
  await p.screenshot({ path: join(output, file), fullPage: !control, animations: 'disabled' })
  report.screenshots.push({ file, route: path(p), ...layout })
}

async function grant(p, id, permission) {
  await button(p, 'Use Market Buyer address').click()
  await p.getByRole('checkbox', { name: permission, exact: true }).check()
  await button(p, 'Authorize').click()
  await visible(heading(p, 'Authorize scoped content access'))
  const idOfGrant = idOfRequest(p)
  await confirm(p)
  await visible(heading(p, 'Authorize scoped content access · Success'))
  assert.equal(await p.getByTestId('result-soul').innerText(), id)
  await back(p)
  await visible(heading(p, 'Current grants'))
  return idOfGrant
}

async function readScope(p, label, state) {
  const row = p.locator('.inline-item').filter({ has: p.getByText(label, { exact: true }) })
  assert.equal(await row.innerText(), label + '\n' + state)
}

async function found(p, text) {
  const item = p.locator('.preview-detail').filter({ has: p.getByText('Founding memory', { exact: true }) })
  await visible(item.getByText(text, { exact: true }))
}

async function locked(p) {
  await visible(p.getByText('This content is available to the owner and wallets with a matching access grant.', { exact: true }))
  assert.equal(await p.getByText('Founding memory', { exact: true }).count(), 0)
  assert.equal(await p.locator('main pre').count(), 0)
}

async function append(p, id, text) {
  await p.getByRole('textbox', { name: 'New memory', exact: true }).fill(text)
  await button(p, 'Append memory').click()
  await visible(heading(p, 'Append memory'))
  await visible(p.getByText(text, { exact: true }))
  const ownRequest = idOfRequest(p)
  await confirm(p)
  await visible(heading(p, 'Append memory · Success'))
  assert.equal(await p.getByTestId('result-soul').innerText(), id)
  await button(p, 'Open Memory').click()
  await visible(heading(p, 'Memory'))
  return ownRequest
}

async function saved(p, id) {
  await p.getByRole('link', { name: 'Saved requests', exact: true }).click()
  await p.getByRole('link', { name: new RegExp(id) }).click()
  assert.equal(idOfRequest(p), id)
}

async function inspectHandoff(viewer, fromRole, step, targetRole) {
  await viewer.locator('#role-select').selectOption(fromRole)
  const stepSelector = 'a[href*="#' + fromRole + '/' + step + '"]'
  const stepLink = viewer.locator('#steps ' + stepSelector)
  if (await stepLink.isVisible()) await stepLink.click()
  else await viewer.locator('#step-select').selectOption(step)
  const link = viewer.locator('#handoffs a[href*="#' + targetRole + '/"]')
  await link.click()
  await viewer.waitForFunction(role => location.hash.startsWith('#' + role + '/') &&
    document.getElementById('role-select').value === role, targetRole)
  const popup = viewer.waitForEvent('popup')
  await viewer.locator('#step-route').click()
  const page = await popup
  try {
    assert.equal(await page.getByTestId('detail-soul').innerText(), wayfinder)
    assert.equal(await page.locator('.wallet-button').innerText(), newOwner)
    return path(page)
  } finally {
    await page.close()
  }
}

async function selfCreated(context) {
  const { viewer, page } = await fromViewer(context, '10-oc-grow', newOwner)
  if (path(page) !== '/so/create/create') {
    await page.getByRole('link', { name: 'My Souls', exact: true }).first().click()
    await button(page, 'Create Soul').click()
  }
  await page.getByLabel('Soul Name', { exact: true }).fill(name)
  await page.getByRole('textbox', { name: 'Description', exact: true }).fill('Content delegation fixture uploaded in this browser.')
  const cover = await readFile(join(__dirname, 'prototype/assets/oc-wayfinder.png'))
  await page.locator('.cover-picker input[type=file]').first().setInputFiles({ name: 'meridian-fixture.png', mimeType: 'image/png', buffer: cover })
  await button(page, 'Use this crop').click()
  await visible(button(page.locator('.cover-picker'), 'Replace'))
  await button(page, 'Continue').click()
  await page.getByRole('textbox', { name: 'Soul Character', exact: true }).fill('# Meridian Observatory')
  await page.getByRole('textbox', { name: 'Founding Memory', exact: true }).fill(founding)
  await button(page, 'Continue').click()
  await button(page, 'Review fees & continue').click()
  const createRequest = idOfRequest(page)
  await confirm(page)
  await confirm(page)
  await visible(heading(page, 'Create Soul · Success'))
  const id = await page.getByTestId('result-soul').innerText()
  assert.notEqual(id, wayfinder)
  const created = await soul(page, id)
  assert.equal(created.origin, 'Direct create')
  assert.equal(created.owner, 'player')
  assert(created.cover.startsWith('local:'))
  assert.equal(created.memories[0].text, founding)
  await button(page, 'My Souls').click()
  const card = page.getByRole('article').filter({ hasText: name })
  const cardActions = await card.getByRole('button').allTextContents()
  assert.deepEqual(cardActions, ['Manage', 'Sell'])
  await button(card, 'Manage').click()
  await tab(page, 'Access', id)

  const directoryTo15 = await inspectHandoff(viewer, '10-oc-grow', 'owner-gate', '15-memory-collaborator')
  assert.equal(directoryTo15, soulPath(wayfinder, 'access'))
  await shot(viewer, 'directory-handoff-to-fixture', viewer.locator('#step-route'))
  const appendGrant = await grant(page, id, 'Append Memory')
  await role(page, buyer)
  await readScope(page, 'Memory', 'Restricted')
  await readScope(page, 'Append Memory', 'Granted')
  await tab(page, 'Memory', id)
  await locked(page)
  const appendRequest = await append(page, id, entryText)
  await locked(page)

  await role(page, newOwner)
  await page.getByText('Memory 1', { exact: true }).click()
  await visible(page.getByText(entryText, { exact: true }))
  await shot(page, 'new-soul-holder-readback', page.getByText(entryText, { exact: true }))
  await tab(page, 'Access', id)
  const scopeRow = page.locator('.inline-item').filter({ hasText: 'append-memory · No expiry' })
  await button(scopeRow, 'Revoke all').click()
  const revoked = idOfRequest(page)
  await confirm(page)
  await visible(heading(page, 'Revoke all access · Success'))
  await back(page)

  const directoryTo16 = await inspectHandoff(viewer, '15-memory-collaborator', 'revoked', '16-content-reader')
  assert.equal(directoryTo16, soulPath(wayfinder, 'access'))
  const readGrant = await grant(page, id, 'Memory')
  await role(page, buyer)
  await readScope(page, 'Memory', 'Granted')
  await readScope(page, 'Append Memory', 'Restricted')
  await tab(page, 'Memory', id)
  await found(page, founding)
  await page.getByText('Memory 1', { exact: true }).click()
  await visible(page.getByText(entryText, { exact: true }))
  assert.equal(await button(page, 'Append memory').count(), 0)
  await page.reload()
  await found(page, founding)
  await page.getByText('Memory 1', { exact: true }).click()
  await visible(page.getByText(entryText, { exact: true }))
  await shot(page, 'new-soul-delegated-readback', page.getByText(entryText, { exact: true }))
  const final = await ledger(page)
  assert.equal(final.balances.player, 99.84)
  assert.equal(final.balances.buyer, 99.98)
  assert.deepEqual((await soul(page, wayfinder)).grants, [])
  report.checks.selfCreated = { id, createRequest, appendGrant, appendRequest, revoked, readGrant, cardActions, founding, entryText,
    directoryTo15, directoryTo16, appPath: path(page), balances: { owner: final.balances.player, collaborator: final.balances.buyer } }
}

async function paidReaderAfterSale(context) {
  const { page } = await fromViewer(context, '15-memory-collaborator', creator)
  await grant(page, wayfinder, 'Append Memory')
  await page.getByLabel('Content kind', { exact: true }).selectOption('memory')
  await page.getByLabel('Price (demo USDC)', { exact: true }).fill('2.50')
  await page.getByLabel('Duration (hours)', { exact: true }).fill('24')
  await button(page, 'Save pricing').click()
  const quote = idOfRequest(page)
  await confirm(page)
  await visible(heading(page, 'Save access pricing · Success'))
  await back(page)
  await role(page, buyer)
  await tab(page, 'Memory', wayfinder)
  await button(page, 'Buy reading access · 2.50 demo USDC').click()
  await button(page, 'Prepare access request').click()
  const paid = idOfRequest(page)
  await confirm(page)
  await visible(heading(page, 'Purchase content access · Success'))
  await button(page, 'Read unlocked content').click()
  const appended = await append(page, wayfinder, entryText)
  await page.getByText('Memory 1', { exact: true }).click()
  await visible(page.getByText(entryText, { exact: true }))
  const before = await soul(page, wayfinder)
  assert.equal(before.grants.length, 2)
  assert.equal((await ledger(page)).balances.buyer, 97.48)
  await role(page, newOwner)
  await button(page, 'Buy Soul').click()
  await button(page, 'Prepare purchase request').click()
  const sale = idOfRequest(page)
  await confirm(page)
  await visible(heading(page, 'Buy Soul · Success'))
  await button(page, 'View asset').click()
  await tab(page, 'Memory', wayfinder)
  await page.getByText('Memory 1', { exact: true }).click()
  await visible(page.getByText(entryText, { exact: true }))
  const after = await soul(page, wayfinder)
  assert.equal(after.epoch, before.epoch + 1)
  assert.equal(after.owner, 'player')
  assert.deepEqual(after.memories, before.memories)
  assert.deepEqual(after.grants, [])
  assert.deepEqual(after.accessPrices, {})
  await role(page, creator)
  await tab(page, 'Access', wayfinder)
  assert.equal(await button(page, 'Authorize').count(), 0)
  await tab(page, 'Memory', wayfinder)
  await locked(page)
  await role(page, buyer)
  await saved(page, paid)
  await visible(heading(page, 'Purchase content access · Success'))
  await shot(page, 'old-paid-receipt', button(page, 'Read unlocked content'))
  await button(page, 'Read unlocked content').click()
  assert.equal(path(page), soulPath(wayfinder, 'memory'))
  await locked(page)
  assert.equal(await button(page, 'Append memory').count(), 0)
  assert.equal(await page.getByRole('button', { name: /Buy reading access/ }).count(), 0)
  await shot(page, 'old-paid-receipt-destination', heading(page, 'Memory'))
  await page.reload()
  await locked(page)
  assert.equal((await ledger(page)).balances.buyer, 97.48)
  assert.equal((await request(page, paid)).receipts.length, 1)
  report.checks.paidReaderAfterSale = { id: wayfinder, quote, paid, appended, sale, priorEpoch: before.epoch, newEpoch: after.epoch,
    roles: { priorOwner: creator, purchaser: newOwner, priorPaidReader: buyer },
    oldReceiptAction: 'Read unlocked content', oldReceiptDestination: path(page),
    currentRead: 'restricted', memoryCount: after.memories.length, buyerBalance: 97.48 }
}

async function run() {
  await mkdir(output, { recursive: true })
  for (const route of Object.keys(hashes)) await verifyBytes(route, await fetch(origin + route))
  const browser = await chromium.launch({ channel: 'chrome', headless: true, timeout: 20000 })
  report.browser = browser.version()
  try {
    for (const action of [selfCreated, paidReaderAfterSale]) {
      const device = width < 700 ? devices['iPhone 13'] : {}
      const context = await browser.newContext({ ...device, viewport: { width, height }, timezoneId: report.timezone })
      context.on('page', page => page.on('pageerror', err => report.errors.push(err.message)))
      try { await action(context) }
      finally { await context.close() }
    }
    assert.deepEqual(report.errors, [])
    await writeFile(join(output, 'readback-' + width + '.json'), JSON.stringify(report, null, 2) + '\n')
    console.log(JSON.stringify(report.checks, null, 2))
  } finally {
    await browser.close()
  }
}

if (require.main === module) {
  run().catch(error => {
    console.error(error)
    process.exitCode = 1
  })
}

module.exports = { append, back, button, confirm, creator, buyer, newOwner, digest, grant, heading,
  idOfRequest, ledger, locked, readScope, request, role, saved, soul, soulPath, tab, visible, wayfinder }
