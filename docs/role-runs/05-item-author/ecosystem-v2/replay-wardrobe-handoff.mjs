import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const [origin, manifestPath, output] = process.argv.slice(2)
assert(origin && manifestPath && output, 'Usage: node replay-wardrobe-handoff.mjs ORIGIN MANIFEST OUTPUT')
assert.equal(new URL(origin).hostname, '127.0.0.1', 'Use the local candidate build')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
const files = ['index.html', 'app.js', 'theme.css', 'journeys/index.html', 'journeys/catalog.json', 'journeys/manifest.json']
const fingerprints = {}
for (const file of files) {
  const response = await fetch(new URL(file, origin))
  assert.equal(response.status, 200, file)
  const sha = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
  assert.equal(sha, manifest.fingerprints[file], file)
  fingerprints[file] = sha
}
const pngPath = 'assets/wardrobe-demo/signal-amber.png'
const pngResponse = await fetch(new URL(pngPath, origin))
assert.equal(pngResponse.status, 200)
const png = Buffer.from(await pngResponse.arrayBuffer())
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [800, 800])

await mkdir(output, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
assert.deepEqual(await context.storageState({ indexedDB: true }), { cookies: [], origins: [] })
const errors = []
context.on('page', page => {
  page.setDefaultTimeout(8500)
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', line => { if (line.type() === 'error') errors.push(line.text()) })
  page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()) })
})

const source = 'MAKER-TINY · V1'
const soulId = 'SOUL-DEMO-TINY'
const part = 'gear'
const issuer = 'Market Buyer'
const recipient = 'OC Owner'
const productTitle = 'November Amber Relay'
const styleTitle = 'Amber Relay'
const entry = 'journeys/index.html#05-item-author'
const itemRoute = id => '/so/item/' + id
const wardrobeRoute = id => '/so/wardrobe/' + soulId + '/' + id
const evidence = {}
let p = await context.newPage()
const url = () => new URL(p.url()).hash
const id = () => url().split('/').at(-1)
const button = (name, scope = p) => scope.getByRole('button', {name, exact:true}).first()
const click = (name, scope) => button(name, scope).click()
const dialog = name => p.getByRole('dialog', {name, exact:true})
const field = name => p.getByLabel(name, {exact:true}).first()
const text = (name, scope = p) => scope.getByText(name, {exact: typeof name === 'string'}).first()
const see = (name, scope) => text(name, scope).waitFor()
const heading = name => p.getByRole('heading', {name, exact:true}).first().waitFor()
const nav = path => p.goto(new URL('#' + path, origin).href)
const ledger = () => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const wallet = () => p.locator('.wallet-button').textContent()
const itemLink = iid => p.locator('a[href="#' + itemRoute(iid) + '"]').first()
async function role(name) {
  await p.locator('.wallet-button').click()
  const picker = dialog('Demo wallet')
  await picker.getByRole('button', {name: new RegExp(name)}).click()
  await picker.waitFor({state:'hidden'})
  assert.equal(await wallet(), name)
}
async function value(label, scope = p) {
  const field = scope.locator('dl.meta > div').filter({has: p.getByText(label, {exact:true})}).locator('dd').first()
  await field.waitFor()
  return (await field.textContent()).trim()
}
const eq = async (label, expected, scope) => assert.equal(await value(label, scope), expected, label)
const approve = () => click('Approve and continue')
async function capture(name, focus) {
  if (focus) await focus.scrollIntoViewIfNeeded()
  else await p.evaluate(() => window.scrollTo(0, 0))
  await p.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
  })
  await p.screenshot({path: output + '/' + name + '.jpg', type:'jpeg', quality:88, animations:'disabled'})
}
const result = {
  testedAt: new Date().toISOString(), chrome: browser.version(), origin, entry, fingerprints,
  build: manifest.build, wallets: {issuer, recipient}, source, part, soulId, evidence, errors,
}
try {
  await p.goto(new URL(entry, origin).href)
  await capture('01-role-entry')
  const start = p.locator('#role-route')
  const [tab] = await Promise.all([context.waitForEvent('page'), start.click()])
  p = tab
  await heading('Item Studio')
  assert.equal(url(), '#/ac/items/MAKER-TINY/v1')
  await role(issuer)
  await eq('Source', source)
  await field('Product type').selectOption('External Item')
  await field('Target wardrobe Part').selectOption(part)
  await field('New Product style label').fill(styleTitle)
  await field('Upload Component PNG').setInputFiles({name:'signal-amber.png', mimeType:'image/png', buffer:png})
  await see(styleTitle)
  await field('Product name').fill(productTitle)
  await click('Review Item Product')
  const publication = dialog('Review Item Product')
  await eq('Maker release', source, publication)
  await eq('Part', 'Gear', publication)
  await eq('Issue result', 'Product definition only', publication)
  await click('Prepare storage and publication', publication)
  const publicationRequest = id()
  for (const phase of ['Register and store the PNG sources', 'Publish Product definition']) {
    await eq('Current phase', phase)
    await approve()
  }
  await heading('Publish Item Product · Success')
  const pid = await value('Item Product')
  await click('Open Item Product')
  await eq('Product controller', issuer)
  await eq('Issued wallet Items', '0')
  await see('Active')
  await field('Recipient demo wallet').selectOption('player')
  await click('Review issuance')
  const issueReview = dialog('Issue owned Item')
  await eq('Product', pid, issueReview)
  await eq('Maker release', source, issueReview)
  await eq('Target Part', part, issueReview)
  await eq('Recipient', recipient, issueReview)
  await click('Continue to wallet review', issueReview)
  const issueRequest = id()
  await eq('Item Product', pid)
  await eq('Maker release', source)
  await eq('Target Part', part)
  await eq('Recipient', recipient)
  await eq('Fee / payment', '0.04 demo USDC')
  await see('0 of 1 confirmed')
  await p.locator('.toast').waitFor({state:'hidden'})
  await capture('02-issue-signing', button('Approve and continue'))
  await approve()
  await heading('Issue owned Item · Success')
  await eq('Issued to', recipient)
  await eq('Item Product', pid)
  const iid = await value('Delivered asset')
  await capture('03-issuer-receipt', text('Issued to'))
  Object.assign(result, { product:pid, item:iid, publicationRequest, issueRequest })

  await click('Wallet Components')
  await heading('My Souls')
  assert.equal(await wallet(), issuer)
  assert.equal(await itemLink(iid).count(), 0)
  await role(recipient)
  await p.reload()
  await itemLink(iid).click()
  await eq('Holder', recipient)
  await eq('Item ID', iid)
  await eq('Product', pid)
  await eq('Source', source)
  await eq('Slot', part)
  await capture('04-recipient-and-compatible-soul', button('TINY Starfarer · Wardrobe'))

  const gearRow = p.locator('.equipment-wallet-item').filter({hasText:iid})
  const custody = p.getByRole('region', {name:'Soul wardrobe inventory'})
  const itemInCustody = custody.locator('.inline-item').filter({hasText:iid})
  async function state(name, expected) {
    const data = await ledger()
    const soul = data.souls.find(row => row.id === soulId)
    const item = data.items.find(row => row.id === iid)
    const product = data.products.find(row => row.id === pid)
    assert.equal(soul.owner, 'player')
    assert.equal(soul.makerId, 'MAKER-TINY')
    assert.equal(soul.makerVersion, 1)
    assert.equal(item.owner, 'player')
    assert.equal(item.productId, pid)
    assert.equal(item.makerId, 'MAKER-TINY')
    assert.equal(item.makerVersion, 1)
    assert.equal(item.slot, part)
    assert.equal(product.controller, 'buyer')
    assert.equal(product.issued, 1)
    const actual = {
      custody: item.wardrobeSoulId || null,
      worn: soul.equippedItems[part] === iid,
      revision: soul.revision,
      balance: data.balances.player,
    }
    assert.deepEqual(actual, expected, name)
    evidence[name] = actual
    return data
  }
  await click('TINY Starfarer · Wardrobe')
  assert.equal(url(), '#' + wardrobeRoute(iid))
  await see(/In wallet/, gearRow)
  await state('received', {custody:null,worn:false,revision:1,balance:100})
  await click('Select Style', gearRow)
  const chooser = dialog('Select component Style and color')
  await eq('Item ID', iid, chooser)
  await chooser.getByText(/^Equipping transfers this Item/).waitFor()
  result.reviewReadback = {
    combinedDialogShowsSoulId: (await chooser.innerText()).includes(soulId),
  }
  await capture('05-transfer-and-equip-review')
  await click('Try component', chooser)
  await see(/Unsaved preview/)
  assert(await button('Replace selected').isDisabled())
  await state('trial', {custody:null,worn:false,revision:1,balance:100})
  await capture('05b-wallet-item-preview', button('Replace selected'))
  await click('Cancel try-on')

  await click('Store in wardrobe', gearRow)
  const storeDialog = dialog('Store Item in Soul wardrobe')
  await eq('Soul ID', soulId, storeDialog)
  await eq('Item ID', iid, storeDialog)
  await capture('05c-store-review')
  await click('Review inventory move', storeDialog)
  const storeRequest = id()
  await eq('Fee / payment', '0.00 demo USDC')
  await eq('Object ID', soulId)
  result.reviewReadback.storeWalletReviewShowsItemId = (await p.locator('main').innerText()).includes(iid)
  await capture('05d-store-wallet-review', button('Approve and continue'))
  await click('Cancel review')
  await see('Review cancelled')
  await state('storageCancelled', {custody:null,worn:false,revision:1,balance:100})
  await click('Resume original request')
  await approve()
  await heading('Store Item in Soul wardrobe · Success')
  await eq('Item', iid)
  await eq('Location', 'Soul wardrobe')
  assert.equal(id(), storeRequest)
  await click('Open Wardrobe')
  await p.reload()
  await seeslot()
  await see(new RegExp(iid + ' · Stored'), itemInCustody)
  const stored = await ledger()
  const storedRevision = stored.souls.find(row => row.id === soulId).revision
  await state('stored', {custody:soulId,worn:false,revision:storedRevision,balance:100})
  await capture('06-stored-after-reload', itemInCustody)

  await p.setViewportSize({ width:1440, height:970 })
  await click('Select Style', gearRow)
  await button(/^(Equip|Replace) component$/, chooser).click()
  await see('Equipment updated.')
  await p.reload()
  await seeslot()
  await see(new RegExp(iid + ' · Worn in gear'), itemInCustody)
  const equipped = await state('equipped', {custody:soulId,worn:true,revision:storedRevision+1,balance:99.98})
  const equipRequest = equipped.requests.find(req => req.kind === 'equip' && req.payload.revision === storedRevision && req.payload.itemRefs?.gear === iid).id
  await capture('07-same-soul-equipped-after-reload', p.locator('#wardrobe-preview'))
  await nav('/so/mine/components')
  await heading('My Souls')
  assert.equal(await itemLink(iid).count(),0)
  await nav(itemRoute(iid))
  await see('In Soul wardrobe')
  assert(!(await button('List Component').isVisible()))
  await click('Open its Soul wardrobe')
  assert.equal(url(), '#' + wardrobeRoute(iid))
  await seeslot()
  await click('Unequip Gear')
  await see('Equipment updated.')
  await p.reload()
  await seeslot()
  await see(new RegExp(iid + ' · Stored'), itemInCustody)
  const unequipped = await state('unequipped', {custody:soulId,worn:false,revision:storedRevision+2,balance:99.96})
  const unequipRequest = unequipped.requests.find(req => req.kind === 'equip' && req.payload.revision === storedRevision+1 && !req.payload.itemRefs?.gear).id
  await click('Return to wallet', itemInCustody)
  const returnDialog = dialog('Return Item to wallet')
  await eq('Soul ID', soulId, returnDialog)
  await eq('Item ID', iid, returnDialog)
  await capture('07b-return-review')
  await click('Review inventory move', returnDialog)
  const returnRequest = id()
  await eq('Object ID', soulId)
  result.reviewReadback.returnWalletReviewShowsItemId = (await p.locator('main').innerText()).includes(iid)
  await approve()
  await heading('Return Item to wallet · Success')
  await eq('Item', iid)
  await eq('Location', 'Wallet Components')
  await click('Wallet Components')
  await p.reload()
  await itemLink(iid).click()
  const returnRevision = (await ledger()).souls.find(row => row.id === soulId).revision
  await state('returned', {custody:null,worn:false,revision:returnRevision,balance:99.96})
  await capture('08-returned-same-item-to-wallet')
  await click('TINY Starfarer · Wardrobe')
  await see(/In wallet/, gearRow)
  await click('Select Style', gearRow)
  await click('Transfer & equip', chooser)
  await see('Equipment updated.')
  await p.reload()
  await seeslot()
  await see(new RegExp(iid + ' · Worn in gear'), itemInCustody)
  const final = await state('transferredAndEquipped', {custody:soulId,worn:true,revision:returnRevision+1,balance:99.94})
  const combinedRequest = final.requests.find(req => req.kind === 'equip' && req.payload.revision === returnRevision && req.payload.itemRefs?.gear === iid).id
  assert.equal(new Set([publicationRequest, issueRequest, storeRequest, equipRequest, unequipRequest, returnRequest, combinedRequest]).size, 7)
  await nav('/so/mine/souls')
  const owned = p.locator('.portfolio-row').filter({hasText:soulId})
  assert.deepEqual(await owned.locator('button, a').allTextContents(), ['Manage','Sell'])
  await click('Manage', owned)
  await click('Open Wardrobe')
  await seeslot()
  await see(new RegExp(iid + ' · Worn in gear'), itemInCustody)
  await role(issuer)
  await nav('/request/' + issueRequest)
  await heading('Issue owned Item · Success')
  await eq('Delivered asset', iid)
  await eq('Issued to', recipient)
  await click('Open Item Product')
  await eq('Issued wallet Items', '1')
  await eq('Product controller', issuer)
  result.requests = {storeRequest, equipRequest, unequipRequest, returnRequest, combinedRequest}
  assert.deepEqual(errors,[])
  result.pass = true

  async function seeslot() {
    await heading('Wardrobe')
    assert(url().startsWith('#/so/wardrobe/' + soulId))
    await click('Gear slot')
  }
} catch (error) {
  result.error = String(error.stack || error)
  console.error(await p.locator('body').innerText().then(s => s.slice(0,4000)).catch(() => ''))
  await capture('failure').catch(() => {})
  throw error
} finally {
  await writeFile(output + '/results.json', JSON.stringify(result, null, 2) + '\n')
  await browser.close()
}
