const assert = require('node:assert/strict')
const { mkdir, writeFile } = require('node:fs/promises')
const { join } = require('node:path')
const { chromium, devices } = require('playwright')
const { append, back, button, confirm, creator, buyer, newOwner, digest, grant, heading,
  idOfRequest, ledger, locked, readScope, request, role, saved, soul, soulPath, tab, visible, wayfinder } = require('./audit-handoffs.cjs')
const freeze = require('./evidence/frozen-7ff6408-content/freeze.json')

const origin = process.env.ROLE15_H5_ORIGIN || 'http://127.0.0.1:8925/'
const width = Number(process.env.ROLE15_VIEWPORT || 1440)
const desktop = width >= 720
const output = join(__dirname, 'evidence/frozen-7ff6408-content')
const paths = {
  app: 'app.js', theme: 'theme.css', entry: 'journeys/index.html', catalog: 'journeys/catalog.json',
  manifest: 'journeys/manifest.json', ecosystemEntry: 'journeys/ecosystem/index.html',
  ecosystemCatalog: 'journeys/ecosystem/catalog.json'
}
const entry = paths.entry + '#15-memory-collaborator'
const authored = 'Meridian archive shift: the north passage is clear.'
const pending = 'The pending second log has not been confirmed.'
const invalid = 'The append-memory grant has expired or changed.'
const report = { build: freeze.commit, archiveSha256: freeze.archiveSha256, origin, width,
  timezone: 'Europe/Moscow', checks: {}, screenshots: [], errors: [] }

async function start(context) {
  const viewer = await context.newPage()
  const html = await viewer.goto(origin + entry)
  assert.equal(html.status(), 200)
  assert.equal(digest(await html.body()), freeze.fingerprints.entry)
  await visible(viewer.locator('#viewer'))
  assert.equal(await viewer.locator('#role-select').inputValue(), '15-memory-collaborator')
  const app = context.waitForEvent('response', { predicate: response => response.url() === origin + paths.app })
  const popup = viewer.waitForEvent('popup')
  await viewer.locator('#role-route').click()
  const p = await popup
  p.setDefaultTimeout(9000)
  const js = await app
  assert.equal(js.status(), 200)
  assert.equal(digest(await js.body()), freeze.fingerprints.app)
  await visible(heading(p, 'Current grants'))
  assert.equal(await p.locator('.wallet-button').innerText(), creator)
  assert.equal(await p.getByTestId('detail-soul').innerText(), wayfinder)
  await viewer.close()
  return p
}

async function capture(p, name, focus) {
  await focus.scrollIntoViewIfNeeded()
  await focus.evaluate(element => element.scrollIntoView({ block: 'center', inline: 'nearest' }))
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width)
  const image = width + '-' + name + '.png'
  await p.screenshot({ path: join(output, image), animations: 'disabled' })
  report.screenshots.push(image)
}

async function signUnknown(p) {
  await p.getByRole('textbox', { name: 'New memory', exact: true }).fill(pending)
  await button(p, 'Append memory').click()
  await visible(heading(p, 'Append memory'))
  const id = idOfRequest(p)
  await p.getByLabel('Simulated wallet response').selectOption('unknown')
  await confirm(p)
  await visible(p.getByText('Result unknown', { exact: true }))
  const original = await request(p, id)
  assert.equal(original.status, 'unknown')
  assert.equal(original.receipts.length, 0)
  assert(original.signed)
  return original
}

async function rejectOriginal(p, old, reason) {
  await visible(p.getByText('Result unknown', { exact: true }))
  await visible(p.getByText(old.signed, { exact: true }))
  await button(p, 'Query original transaction').click()
  await visible(p.getByText(reason, { exact: true }))
  const result = await request(p, old.id)
  assert.equal(result.status, 'failed')
  assert.equal(result.signed, old.signed)
  assert.equal(result.queries, 1)
  assert.equal(result.receipts.length, 0)
  await p.reload()
  await visible(p.getByText(reason, { exact: true }))
  return { id: old.id, signed: old.signed, requestEpoch: old.payload.epoch, status: result.status, why: reason }
}

async function readback(p, id, body) {
  await p.getByText(id, { exact: true }).click()
  await visible(p.getByText(body, { exact: true }))
  assert.equal(await p.getByText(pending, { exact: true }).count(), 0)
}

async function disabledBy(context, mode) {
  const p = await start(context)
  if (mode === 'expiry') await p.clock.setFixedTime(new Date('2026-11-17T09:00:00Z'))
  const readingGrant = await grant(p, wayfinder, 'Memory')
  if (mode === 'expiry') await p.getByLabel('Expiry', { exact: true }).fill('2026-11-17T12:15')
  const appendGrant = await grant(p, wayfinder, 'Append Memory')
  await role(p, buyer)
  await readScope(p, 'Memory', 'Granted')
  await readScope(p, 'Append Memory', 'Granted')
  await tab(p, 'Memory', wayfinder)
  const confirmed = await append(p, wayfinder, authored)
  const signed = await signUnknown(p)
  const before = await soul(p, wayfinder)
  assert.equal(before.memories.length, 2)
  let revokeRequest
  if (mode === 'expiry') {
    await p.clock.setFixedTime(new Date('2026-11-17T09:16:00Z'))
  } else {
    await role(p, creator)
    await visible(button(p, 'Switch to the preparing demo wallet'))
    await p.goto(origin + '#' + soulPath(wayfinder, 'access'))
    const row = p.locator('.inline-item').filter({ hasText: 'append-memory · No expiry' })
    await button(row, 'Revoke all').click()
    revokeRequest = idOfRequest(p)
    await confirm(p)
    await visible(heading(p, 'Revoke all access · Success'))
    await role(p, buyer)
    await saved(p, signed.id)
  }
  const rejected = await rejectOriginal(p, signed, invalid)
  await capture(p, mode + '-original-query', p.getByText(invalid, { exact: true }))
  const after = await soul(p, wayfinder)
  assert.deepEqual(after.memories, before.memories)
  assert.equal(after.epoch, before.epoch)
  assert.equal(after.grants.length, mode === 'expiry' ? 2 : 1)
  assert.equal((await ledger(p)).balances.buyer, 99.98)
  await p.getByRole('link', { name: 'Return to original page', exact: true }).click()
  await readback(p, 'Memory 1', authored)
  assert.equal(await button(p, 'Append memory').count(), 0)
  await tab(p, 'Access', wayfinder)
  await readScope(p, 'Memory', 'Granted')
  await readScope(p, 'Append Memory', 'Restricted')
  report.checks[mode] = { readingGrant, appendGrant, confirmed, revokeRequest, rejected, priorHistoryReadable: true,
    appendRestricted: true, remainingGrantRecords: after.grants.length, epoch: after.epoch, collaboratorBalance: 99.98 }
}

async function sold(context) {
  const p = await start(context)
  await grant(p, wayfinder, 'Append Memory')
  await p.getByLabel('Content kind', { exact: true }).selectOption('memory')
  await p.getByLabel('Price (demo USDC)', { exact: true }).fill('2.50')
  await p.getByLabel('Duration (hours)', { exact: true }).fill('24')
  await button(p, 'Save pricing').click()
  await confirm(p)
  await visible(heading(p, 'Save access pricing · Success'))
  await back(p)
  await role(p, buyer)
  await tab(p, 'Memory', wayfinder)
  await button(p, 'Buy reading access · 2.50 demo USDC').click()
  await button(p, 'Prepare access request').click()
  const paid = idOfRequest(p)
  await confirm(p)
  await visible(heading(p, 'Purchase content access · Success'))
  await button(p, 'Read unlocked content').click()
  const confirmed = await append(p, wayfinder, authored)
  const signed = await signUnknown(p)
  const before = await soul(p, wayfinder)
  const beforeSaleBalance = (await ledger(p)).balances.buyer
  await role(p, newOwner)
  await visible(button(p, 'Switch to the preparing demo wallet'))
  await p.goto(origin + '#' + soulPath(wayfinder, 'memory'))
  await button(p, 'Buy Soul').click()
  await button(p, 'Prepare purchase request').click()
  const sale = idOfRequest(p)
  await confirm(p)
  await visible(heading(p, 'Buy Soul · Success'))
  await button(p, 'View asset').click()
  await tab(p, 'Memory', wayfinder)
  await readback(p, 'Memory 1', authored)
  const after = await soul(p, wayfinder)
  assert.equal(after.owner, 'player')
  assert.equal(after.epoch, before.epoch + 1)
  assert.deepEqual(after.memories, before.memories)
  assert.deepEqual(after.grants, [])
  assert.deepEqual(after.accessPrices, {})
  await p.goto(origin + '#/request/' + paid)
  await visible(button(p, 'Switch to the preparing demo wallet'))
  assert.equal(await button(p, 'Read unlocked content').count(), 0)
  await role(p, creator)
  await p.goto(origin + '#' + soulPath(wayfinder, 'memory'))
  await locked(p)
  assert.equal(await button(p, 'Append memory').count(), 0)
  await role(p, buyer)
  await saved(p, paid)
  await visible(heading(p, 'Purchase content access · Success'))
  await capture(p, 'sale-old-paid-receipt', button(p, 'Read unlocked content'))
  await button(p, 'Read unlocked content').click()
  assert.equal(new URL(p.url()).hash, '#' + soulPath(wayfinder, 'memory'))
  await locked(p)
  await capture(p, 'sale-current-read-denied', heading(p, 'Memory'))

  await role(p, newOwner)
  await tab(p, 'Access', wayfinder)
  const newGrant = await grant(p, wayfinder, 'Append Memory')
  await role(p, buyer)
  await readScope(p, 'Append Memory', 'Granted')
  await readScope(p, 'Memory', 'Restricted')
  await saved(p, signed.id)
  const rejected = await rejectOriginal(p, signed, 'Soul ownership changed.')
  await capture(p, 'sale-old-epoch-query', p.getByText('Soul ownership changed.', { exact: true }))
  assert.equal((await request(p, paid)).receipts.length, 1)
  assert.equal((await request(p, confirmed)).receipts.length, 1)
  assert.deepEqual((await soul(p, wayfinder)).memories, before.memories)
  assert.equal((await ledger(p)).balances.buyer, beforeSaleBalance)
  await button(p, 'Stop retrying request').click()
  await button(p, 'Confirm stop retrying').click()
  await p.getByRole('link', { name: 'Return to original page', exact: true }).click()
  const fresh = await append(p, wayfinder, 'The new owner delegated a third log.')
  assert.notEqual(fresh, signed.id)
  await role(p, newOwner)
  await readback(p, 'Memory 2', 'The new owner delegated a third log.')
  assert.equal((await ledger(p)).balances.buyer, 97.46)
  report.checks.sale = { id: wayfinder, paid, confirmed, sale, newGrant, rejected, fresh,
    priorOwner: creator, currentOwner: newOwner, collaborator: buyer, priorEpoch: before.epoch, currentEpoch: after.epoch,
    historyCountAtSale: after.memories.length, historyCountAfterNewWrite: 3, originalPurchaseReceipts: 1,
    balanceAfterOldQuery: beforeSaleBalance, balanceAfterNewWrite: 97.46 }
}

async function run() {
  await mkdir(output, { recursive: true })
  for (const [name, path] of Object.entries(paths)) {
    const r = await fetch(origin + path)
    assert.equal(r.status, 200, path)
    assert.equal(digest(Buffer.from(await r.arrayBuffer())), freeze.fingerprints[name], path)
  }
  const browser = await chromium.launch({ channel: 'chrome', timeout: 20000, headless: true })
  report.browser = browser.version()
  try {
    for (const action of [c => disabledBy(c, 'revoke'), c => disabledBy(c, 'expiry'), sold]) {
      const context = await browser.newContext({ ...(desktop ? {} : devices['iPhone 13']),
        viewport: { width, height: desktop ? 1000 : 844 }, timezoneId: report.timezone })
      context.on('page', p => p.on('pageerror', e => report.errors.push(e.message)))
      try { await action(context) }
      finally { await context.close() }
    }
    assert.deepEqual(report.errors, [])
    await writeFile(join(output, 'readback-' + width + '.json'), JSON.stringify(report, null, 2) + '\n')
    console.log(JSON.stringify(report.checks, null, 2))
  } finally { await browser.close() }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
