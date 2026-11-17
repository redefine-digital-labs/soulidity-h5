import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8767/'
const previous = process.env.PREVIOUS_NAV_URL
const output = resolve(process.env.MOBILE_NAV_QA_OUTPUT ?? 'outputs/mobile-header-qa')
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
await mkdir(output, { recursive: true })
const results = []

async function pageAt(origin, width) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true })
  const page = await context.newPage()
  page.setDefaultTimeout(8500)
  await page.goto(new URL('#/so/mine', origin).href)
  await page.getByRole('heading', { name: 'My Souls', exact: true }).waitFor()
  return { page, context }
}
const header = page => page.locator('header').first()
const toggle = (page, name = 'Open menu') => header(page).getByRole('button', { name, exact: true })
const wallet = page => header(page).locator('.wallet-button')
const dialog = page => page.getByRole('dialog', { name: 'Demo wallet' })
const logo = page => header(page).getByRole('link', { name: 'Soulidity', exact: true })
const screenshot = (page, name) => page.screenshot({
  path: resolve(output, name + '.png'), fullPage: true, animations: 'disabled',
})
async function disconnect(page) {
  await wallet(page).click()
  await dialog(page).getByRole('button', { name: 'Disconnect', exact: true }).click()
  await wallet(page).getByText('Connect demo wallet', { exact: true }).waitFor()
}
async function walletAs(page, name) {
  await dialog(page).getByRole('button', { name: new RegExp(name) }).click()
  assert.equal(await wallet(page).textContent(), name)
}
async function checkControls(page, width) {
  const boxes = await Promise.all([logo(page).boundingBox(), wallet(page).boundingBox(), toggle(page).boundingBox()])
  assert.ok(boxes.every(Boolean))
  const viewport = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
  assert.equal(viewport[0], width)
  assert.ok(viewport[1] <= width)
  for (const box of boxes) assert.ok(box.x >= 0 && box.x + box.width <= width, JSON.stringify(boxes))
  for (const [left,right] of [[0,1],[1,2]]) assert.ok(boxes[left].x + boxes[left].width <= boxes[right].x)
  assert.equal(boxes[2].width, 36)
  return boxes.map(box => [Math.round(box.x), Math.round(box.x + box.width)])
}
async function checkMenu(page, connected) {
  await toggle(page).click()
  await toggle(page, 'Close menu').waitFor()
  const labels = (await header(page).locator('a:visible').allTextContents()).map(label => label.trim())
  const expected = ['Soulidity','Market','Community',...(connected ? ['My Souls'] : []),
    'Create Soul','Create Collection','Import Soul','Expand to Soul','Docs']
  assert.deepEqual(labels, expected)
  return labels
}

try {
  if (previous) {
    const { page, context } = await pageAt(previous, 320)
    await disconnect(page)
    const button = await toggle(page).boundingBox()
    assert.ok(button.x + button.width > 320, 'Previous frozen preview should reproduce the clipped menu')
    await screenshot(page, 'before-disconnected-320')
    results.push({ prior: previous, menuRight: button.x + button.width })
    await context.close()
  }

  for (const width of [320,390]) {
    const { page, context } = await pageAt(base, width)
    const connectedBoxes = await checkControls(page, width)
    await screenshot(page, 'after-connected-' + width)
    const connectedMenu = await checkMenu(page, true)
    assert.equal(await header(page).getByRole('button', { name: 'Login', exact: true }).count(), 0)
    await toggle(page, 'Close menu').click()

    await disconnect(page)
    const guestBoxes = await checkControls(page, width)
    await screenshot(page, 'after-disconnected-' + width)
    await wallet(page).click()
    await dialog(page).waitFor()
    await dialog(page).getByRole('button', { name: 'Close', exact: true }).click()
    const guestMenu = await checkMenu(page, false)
    await screenshot(page, 'after-disconnected-menu-' + width)
    await header(page).getByRole('button', { name: 'Login', exact: true }).click()
    await walletAs(page, 'Market Buyer')
    await checkControls(page, width)
    await logo(page).click()
    await page.waitForURL(url => url.hash === '#/so/home')
    await context.close()
    results.push({ width, connectedBoxes, guestBoxes, connectedMenu, guestMenu, walletAndLogo: 'reachable' })
  }
} finally {
  await writeFile(resolve(output, 'mobile-header-result.json'), JSON.stringify({ base, results }, null, 2) + '\n')
  await browser.close()
}
