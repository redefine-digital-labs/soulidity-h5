import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const base = new URL(process.env.JOURNEY_URL ?? 'http://127.0.0.1:8877/')
const entry = new URL('journeys/index.html', base)
const output = resolve(process.env.JOURNEY_QA_OUTPUT ?? 'outputs/entry-qa')
const executablePath = process.env.CHROME_PATH ?? (
  process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined
)
const browser = await chromium.launch({ executablePath })
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const pageErrors = []

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 980 } })
  const page = await desktop.newPage()
  page.on('pageerror', error => pageErrors.push(error.message))
  const response = await page.goto(entry.href)
  assert.equal(response.status(), 200)
  await page.locator('#viewer').waitFor()
  await page.getByText('第二轮复验通过',{exact:true}).waitFor()
  const currentAcceptance = page.getByRole('link',{name:'本轮验收记录（22/22）',exact:true})
  const currentAcceptanceHref = await currentAcceptance.getAttribute('href')
  assert.equal(currentAcceptanceHref,'https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1772026117')
  const acceptanceLink = page.getByRole('link',{ name:'橱窗验收记录（9b91ed4）', exact:true })
  const acceptance = await desktop.newPage()
  const acceptanceUrl = new URL(await acceptanceLink.getAttribute('href'),entry)
  assert.equal(acceptanceUrl.origin,entry.origin)
  assert.equal((await acceptance.goto(acceptanceUrl.href)).status(),200)
  await acceptance.getByRole('heading',{ name:'橱窗 9b91ed4 第二轮验收记录' }).waitFor()
  await acceptance.close()
  const loadJSON = async name => {
    const response = await page.request.get(new URL(name, entry).href)
    assert.equal(response.status(), 200)
    return response.json()
  }
  const catalog = await loadJSON('catalog.json')
  const originalCatalog = JSON.parse(await readFile(process.env.ORIGINAL_CATALOG,'utf8'))
  assert.deepEqual(catalog,originalCatalog)
  assert.deepEqual(await page.locator('#role-select option').evaluateAll(nodes=>nodes.map(node=>node.value)),catalog.roles.map(role=>role.id))
  const manifest = await loadJSON('manifest.json')
  const product = await desktop.newPage()
  product.on('pageerror', error => pageErrors.push(error.message))
  const app = await product.request.get(new URL('app.js', base).href)
  assert.equal(app.status(), 200)
  assert.equal(sha256(await app.body()), manifest.appSha256)
  assert.equal(catalog.roles.length, 17)
  assert.ok(!catalog.roles.some(role => role.id === '06-reviewer'))
  assert.equal(catalog.roles.find(role => role.id === '09-resale')?.name, 'Soul 买家')
  const roles = []
  const links = new Map()
  const handoffs = []
  const reportSelector = page.locator('#report')
  const storageKey = 'ac-so-journey-v1'

  function addH5(href) {
    const url = new URL(href, entry)
    assert.equal(url.origin, base.origin)
    assert.equal(url.pathname, base.pathname)
    assert.match(url.hash, /^#\/(?:ac|so|requests)/)
    links.set(url.href, { href: url.pathname + url.search + url.hash })
  }
  for (const role of catalog.roles) {
    await page.locator('#role-select').selectOption(role.id)
    await page.waitForFunction(name => document.getElementById('role-title').textContent === name, role.name)
    addH5(await page.locator('#role-route').getAttribute('href'))
    const reportUrl = new URL(await reportSelector.getAttribute('href'), entry)
    assert.equal(reportUrl.origin, entry.origin)
    const report = await page.request.get(reportUrl.href)
    assert.equal(report.status(), 200)
    assert.match(await report.text(), /^#\s/m)
    const scenes = []
    for (const [index, step] of role.steps.entries()) {
      const hash = '#' + role.id + '/' + step.id
      const stepUrl = new URL(hash, entry)
      await page.goto(stepUrl.href)
      await page.waitForFunction(title => document.getElementById('scene-title').textContent === title, step.title)
      const active = page.locator('#steps a[aria-current="step"]')
      assert.equal(await active.count(), 1)
      assert.equal(await active.getAttribute('href'), hash)
      assert.equal(await page.locator('#step-select').inputValue(), step.id)
      assert.equal(await page.locator('#wallet').textContent(), step.wallet ?? role.wallet)
      assert.equal(await page.locator('#action').textContent(), step.action)
      assert.equal(await page.locator('#result').textContent(), step.result)
      assert.equal(await page.locator('#previous').getAttribute('aria-disabled'), index === 0 ? 'true' : null)
      assert.equal(await page.locator('#next').getAttribute('aria-disabled'), index === role.steps.length - 1 ? 'true' : null)
      const imageUrl = new URL(await page.locator('#image-link').getAttribute('href'), entry)
      assert.equal(imageUrl.origin, entry.origin)
      await page.waitForFunction(src => {
        const image = document.getElementById('image')
        return image.src === src && image.complete && image.naturalWidth > 0
      }, imageUrl.href)
      const stepHref = await page.locator('#step-route').getAttribute('href')
      addH5(stepHref)
      scenes.push({ hash, title: step.title, image: imageUrl.pathname, stepHref })
      for (const [i, handoff] of (step.handoffs ?? []).entries()) {
        const link = page.locator('#handoffs a').nth(i)
        await link.click()
        const target = catalog.roles.find(candidate => candidate.id === handoff.to)
        const targetStep = target.steps.find(candidate => candidate.id === handoff.at)
        await page.waitForFunction(title => document.getElementById('scene-title').textContent === title, targetStep.title)
        const destination = '#' + target.id + '/' + targetStep.id + '?from=' + role.id + '/' + step.id
        assert.equal(new URL(page.url()).hash, destination)
        assert.match(await page.locator('#arrival').textContent(), new RegExp(role.name))
        assert.equal(await page.locator('#wallet').textContent(), handoff.wallet ?? targetStep.wallet ?? target.wallet)
        const href = await page.locator('#step-route').getAttribute('href')
        addH5(href)
        handoffs.push({ from: hash, destination, wallet: await page.locator('#wallet').textContent(), href })
        await page.goBack()
        await page.waitForFunction(title => document.getElementById('scene-title').textContent === title, step.title)
      }
    }
    roles.push({ id: role.id, name: role.name, report: reportUrl.pathname, scenes })
  }

  const failedRoutes = []
  for (const [url, record] of links) {
    await product.goto(url)
    await product.locator('#main-content main').first().waitFor()
    const rendered = await product.locator('#main-content main').first().innerText()
    record.title = await product.locator('#main-content :is(h1,h2)').first().textContent()
    if (/Page unavailable|Component unavailable|Soul unavailable|Collection unavailable|Version unavailable|Not found/.test(rendered)) {
      failedRoutes.push(record)
    }
    if (new URL(url).searchParams.has('journey')) {
      const id = new URL(url).searchParams.get('journey')
      const role = catalog.roles.find(candidate => candidate.id === id)
      const productWallet = await product.locator('header').first().innerText()
      assert.ok(productWallet.includes(role.startWallet), 'Launch wallet for ' + id)
    }
  }
  assert.deepEqual(failedRoutes, [])

  const guideUrl = new URL('#/so/linked/guide', base)
  await product.goto(guideUrl.href)
  const guideLink = product.getByRole('link', { name: 'Role journeys', exact: true }).and(product.locator('a[href="./journeys/index.html"]'))
  assert.equal(new URL(await guideLink.getAttribute('href'), guideUrl).href, entry.href)
  await product.goto(new URL('#/so/market', base).href)
  assert.ok(await product.locator('header').getByRole('link', { name: 'Market', exact: true }).count())
  const originalState = await product.evaluate(key => localStorage.getItem(key), storageKey)
  const [stepPage] = await Promise.all([
    desktop.waitForEvent('page'),
    page.locator('#step-route').click(),
  ])
  await stepPage.locator('#main-content').waitFor()
  assert.equal(await stepPage.evaluate(key => localStorage.getItem(key), storageKey), originalState)
  await stepPage.close()

  await mkdir(output, { recursive: true })
  await page.goto(new URL('#01-visitor/listing', entry).href)
  await page.locator('#image').evaluate(image => image.decode())
  await page.screenshot({ path: resolve(output, 'entry-desktop.png'), fullPage: true })
  await page.goto(new URL('#05-item-author/publish', entry).href)
  await page.waitForFunction(() => document.getElementById('step-select').value === 'publish')
  await page.locator('#image').evaluate(image => image.decode())
  await page.screenshot({ path: resolve(output, 'entry-product-handoff.png'), fullPage: true })
  await page.locator('#next').click()
  await page.waitForURL(url => url.hash === '#05-item-author/issue')
  await page.locator('#previous').click()
  await page.waitForURL(url => url.hash === '#05-item-author/publish')
  await page.goto(new URL('#unknown/missing', entry).href)
  await page.waitForFunction(() => document.getElementById('role-select').selectedIndex === 0)
  assert.equal(await page.locator('#role-select').inputValue(), catalog.roles[0].id)
  assert.equal(await page.locator('#step-select').inputValue(), catalog.roles[0].steps[0].id)

  const mobile = []
  for (const width of [320, 390]) {
    const phone = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true })
    const mobilePage = await phone.newPage()
    mobilePage.on('pageerror', error => pageErrors.push(error.message))
    await mobilePage.goto(acceptanceUrl.href)
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth), width)
    const checked = []
    for (const role of catalog.roles) {
      await mobilePage.goto(new URL('#' + role.id + '/' + role.steps.at(-1).id, entry).href)
      await mobilePage.waitForFunction(title => document.getElementById('role-title').textContent === title, role.name)
      await mobilePage.locator('#image').evaluate(image => image.decode())
      const layout = await mobilePage.evaluate(() => {
        const image = document.getElementById('image')
        const rect = image.getBoundingClientRect()
        return {
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          inside: rect.left >= 0 && rect.right <= window.innerWidth,
        }
      })
      assert.equal(layout.viewport, width)
      assert.equal(layout.document, width)
      assert.ok(layout.inside, role.id + ' image cropped at ' + width)
      checked.push(role.id)
    }
    await mobilePage.locator('#role-select').selectOption('15-memory-collaborator')
    await mobilePage.locator('#step-select').selectOption('handoff')
    await mobilePage.waitForURL(url => url.hash === '#15-memory-collaborator/handoff')
    await mobilePage.waitForFunction(() => document.getElementById('step-select').value === 'handoff')
    await mobilePage.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0) })
    await mobilePage.locator('#image').evaluate(image => image.decode())
    await mobilePage.screenshot({ path: resolve(output, 'entry-mobile-' + width + '.png'), fullPage: true })
    await mobilePage.locator('#handoffs a').click()
    await mobilePage.waitForURL(url => url.hash === '#15-memory-collaborator/compose?from=15-memory-collaborator/handoff')
    await mobilePage.waitForFunction(() => document.getElementById('wallet').textContent === 'Market Buyer')
    await mobilePage.getByText('第二轮复验通过',{exact:true}).waitFor()
    const status = mobilePage.getByRole('link',{name:'本轮验收记录（22/22）',exact:true})
    assert.equal(await status.getAttribute('href'),currentAcceptanceHref)
    const rect = await status.boundingBox()
    assert(rect.x>=0 && rect.x+rect.width<=width+1)
    mobile.push({ width, checked, currentAcceptanceHref, screenshots: ['entry-mobile-' + width + '.png'] })
    await phone.close()
  }
  assert.deepEqual(pageErrors, [])
  const result = {
    mount: entry.pathname, version: manifest.version, appSha256: manifest.appSha256,
    catalogSha256: manifest.catalogSha256, sceneLaunches: manifest.sceneLaunches,
    roleCount: roles.length, stepCount: roles.reduce((sum, role) => sum + role.scenes.length, 0),
    routes: [...links.values()], handoffs, roles, mobile, pageErrors,
    currentAcceptance:{status:'第二轮复验通过',href:currentAcceptanceHref,connectorReadback:'candidate-2/round-2/sheet-readback.json'},
    catalogIdentical:true, roleAndStepOrderIdentical:true,
  }
  await writeFile(resolve(output, 'entry-checks.json'), JSON.stringify(result, null, 2) + '\n')
  console.log(JSON.stringify({ roles: roles.length, steps: result.stepCount, handoffs: handoffs.length, h5Routes: links.size, output }))
} finally {
  await browser.close()
}
