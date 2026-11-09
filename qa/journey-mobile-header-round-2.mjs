import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const [priorPath, candidatePath] = process.argv.slice(2)
assert(priorPath && candidatePath, 'Pass the prior and candidate freeze JSON files.')
const output = resolve(process.env.JOURNEY_QA_OUTPUT ?? 'outputs/mobile-header-round-2')
const roles = ['Market', 'Community', 'My Souls']
const common = ['Create Soul', 'Create Collection', 'Import Soul', 'Expand to Soul', 'Docs']
const hashedPaths = {
  app: 'app.js', theme: 'theme.css', entry: 'journeys/index.html',
  catalog: 'journeys/catalog.json', manifest: 'journeys/manifest.json',
}
const versions = await Promise.all([['before', priorPath], ['after', candidatePath]].map(async ([label, file]) => {
  const freeze = JSON.parse(await readFile(file, 'utf8'))
  for (const [key, path] of Object.entries(hashedPaths)) {
    const response = await fetch(new URL(path, freeze.origin))
    assert.equal(response.status, 200, path)
    const fingerprint = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
    assert.equal(fingerprint, freeze.fingerprints[key], path)
  }
  return { label, ...freeze }
}))
await mkdir(output, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
})

async function testHeader(version, width) {
  const context = await browser.newContext({
    viewport: { width, height: 844 }, isMobile: true, hasTouch: true,
  })
  context.setDefaultTimeout(9000)
  try {
    const directory = await context.newPage()
    await directory.goto(new URL('journeys/index.html', version.origin).href)
    await directory.locator('#role-select').selectOption('02-uploader')
    await directory.waitForFunction(() => new URL(document.querySelector('#role-route').href).searchParams.get('journey') === '02-uploader')
    const [page] = await Promise.all([context.waitForEvent('page'), directory.locator('#role-route').tap()])
    await page.locator('header .wallet-button').getByText('OC Owner', { exact: true }).waitFor()
    const mySouls = new URL('#/so/mine', version.origin).href
    await page.goto(mySouls)
    const header = page.locator('header').first()
    const logo = header.getByRole('link', { name: 'Soulidity', exact: true })
    const wallet = header.locator('.wallet-button')
    const menu = header.getByRole('button', { name: 'Open menu', exact: true })
    const closeMenu = header.getByRole('button', { name: 'Close menu', exact: true })
    const login = header.getByRole('button', { name: 'Login', exact: true })
    const dialog = page.getByRole('dialog', { name: 'Demo wallet' })
    const closeWallet = dialog.getByRole('button', { name: 'Close', exact: true })
    const openHome = async () => {
      await logo.tap()
      await page.waitForURL(url => url.hash === '#/so/home')
      await page.getByRole('heading', { name: /Redefine the Soul/ }).waitFor()
    }
    const screenshot = async name => {
      const file = version.label + '-' + name + '-' + width + '.png'
      await page.locator('.toast').waitFor({ state: 'hidden' })
      await page.screenshot({ path: resolve(output, file), animations: 'disabled' })
      return file
    }
    const measure = async () => {
      const buttons = { logo: await logo.boundingBox(), wallet: await wallet.boundingBox(), menu: await menu.boundingBox() }
      const layout = await page.evaluate(() => ({
        viewport: { width: innerWidth, height: innerHeight },
        documentWidth: document.documentElement.scrollWidth,
      }))
      assert.equal(layout.viewport.width, width)
      assert.equal(layout.documentWidth, width)
      for (const [name, box] of Object.entries(buttons)) {
        assert(box && box.width > 0 && box.height > 0, name)
        box.right = box.x + box.width
        box.bottom = box.y + box.height
        box.inViewport = box.x >= 0 && box.y >= 0 && box.right <= width && box.bottom <= layout.viewport.height
      }
      assert(buttons.logo.right <= buttons.wallet.x && buttons.wallet.right <= buttons.menu.x)
      const walletText = await wallet.evaluate(button => {
        const range = document.createRange()
        const label = [...button.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
        range.selectNode(label)
        return [...range.getClientRects()].map(rect => ({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom }))
      })
      assert(walletText.length && walletText.every(rect => rect.left >= buttons.wallet.x && rect.right <= buttons.wallet.right &&
        rect.top >= buttons.wallet.y && rect.bottom <= buttons.wallet.bottom))
      return { ...layout, buttons, walletText }
    }
    const openMenu = async (connected, geometry) => {
      if (geometry.buttons.menu.inViewport) await menu.tap()
      else {
        const { x, y, height } = geometry.buttons.menu
        await page.touchscreen.tap((x + width) / 2, y + height / 2)
      }
      await closeMenu.waitFor()
      const list = header.getByRole('link', { name: 'Market', exact: true }).locator('..')
      const entries = await list.getByRole('link').evaluateAll(links => links.map(link => ({
        label: link.textContent.trim(), href: new URL(link.href).hash,
      })))
      assert.deepEqual(entries.map(item => item.label), [...(connected ? roles : roles.slice(0, 2)), ...common])
      assert.equal(await header.getByRole('link', { name: 'My Souls', exact: true }).count(), Number(connected))
      assert.equal(await login.count(), connected ? 0 : 1)
      return entries
    }

    await wallet.getByText('OC Owner', { exact: true }).waitFor()
    await page.getByRole('heading', { name: 'My Souls', exact: true }).waitFor()
    const connected = await measure()
    assert(Object.values(connected.buttons).every(box => box.inViewport))
    connected.screenshot = await screenshot('connected')
    connected.menu = await openMenu(true, connected)
    await header.getByRole('link', { name: 'My Souls', exact: true }).tap()
    await menu.waitFor()

    await wallet.tap()
    await dialog.getByRole('button', { name: 'Disconnect', exact: true }).tap()
    await wallet.getByText('Connect demo wallet', { exact: true }).waitFor()
    await page.getByText(/to read its asset portfolio/).waitFor()
    assert.equal(await page.locator('.portfolio-row').count(), 0)
    const guest = await measure()
    const clipped = Object.keys(guest.buttons).filter(name => !guest.buttons[name].inViewport)
    assert.deepEqual(clipped, version.label === 'before' && width === 320 ? ['menu'] : [])
    guest.screenshot = await screenshot('disconnected')
    await wallet.tap()
    await dialog.waitFor()
    await closeWallet.tap()
    await dialog.waitFor({ state: 'hidden' })
    guest.menu = await openMenu(false, guest)
    guest.menuScreenshot = await screenshot('disconnected-menu')
    await closeMenu.tap()
    await openHome()

    await page.goto(mySouls)
    await wallet.getByText('Connect demo wallet', { exact: true }).waitFor()
    await openMenu(false, guest)
    await login.tap()
    await dialog.getByRole('button', { name: /Market Buyer/ }).tap()
    await wallet.getByText('Market Buyer', { exact: true }).waitFor()
    const reconnected = await measure()
    assert(Object.values(reconnected.buttons).every(box => box.inViewport))
    assert.deepEqual(await openMenu(true, reconnected), connected.menu)
    await closeMenu.tap()
    await openHome()
    return {
      version: version.label, commit: version.commit, width, connected, guest, reconnected,
      clipped, taps: ['My Souls', 'Wallet', 'Disconnect', 'Open menu', 'Close menu', 'Login', 'Market Buyer', 'Soulidity (guest and connected)'],
    }
  } finally {
    await context.close()
  }
}

try {
  const results = []
  for (const version of versions) {
    for (const width of [320, 390]) results.push(await testHeader(version, width))
  }
  for (const width of [320, 390]) {
    const [before, after] = results.filter(record => record.width === width)
    assert.deepEqual(after.connected.menu, before.connected.menu)
    assert.deepEqual(after.guest.menu, before.guest.menu)
  }
  await writeFile(resolve(output, 'mobile-header.json'), JSON.stringify({ browser: browser.version(), versions, results }, null, 2) + '\n')
  console.log(JSON.stringify(results.map(({ version, width, guest, clipped }) => ({ version, width, guestMenuRight: guest.buttons.menu.right, clipped }))))
} finally {
  await browser.close()
}
