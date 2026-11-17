import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const [originArg, expectedAppSha, output, widthArg = '390'] = process.argv.slice(2)
assert(output, 'Usage: node qa/wardrobe-preview-frozen.mjs ORIGIN APP_SHA OUTPUT [WIDTH]')
const origin = new URL(originArg)
assert.equal(origin.protocol,'http:')
assert(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const result = await fetch(new URL('app.js',origin))
assert.equal(result.status,200)
const appSha = createHash('sha256').update(Buffer.from(await result.arrayBuffer())).digest('hex')
assert.equal(appSha,expectedAppSha)
const width = Number(widthArg)
const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const context = await browser.newContext({ viewport:{width,height:844},isMobile:width < 500,hasTouch:width < 500 })
assert.deepEqual(await context.storageState(),{cookies:[],origins:[]})
const page = await context.newPage()
page.setDefaultTimeout(7000)
const errors = []
page.on('pageerror',error => errors.push(error.message))
await mkdir(output,{recursive:true})

const b = (name, root=page) => root.getByRole('button',{name,exact:true})
const click = (name, root) => b(name,root).click()
const dialog = name => page.getByRole('dialog',{name,exact:true})
const heading = name => page.getByRole('heading',{name,exact:true})
const soulId = 'SOUL-DEMO-TINY'
const itemId = 'ITEM-BODY-B'
const row = page.locator('.equipment-wallet-item').filter({hasText:itemId})
const wardrobeInventory = page.getByRole('region',{name:'Soul wardrobe inventory'})
const owned = page.locator('.portfolio-row').filter({hasText:soulId})
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const go = route => page.goto(new URL('#'+route,origin).href)
const snapshot = async () => {
  const ledger = await state()
  const soul = ledger.souls.find(value => value.id === soulId)
  const item = ledger.items.find(value => value.id === itemId)
  return { soulRef:item.wardrobeSoulId ?? null,itemHolder:item.owner,current:soul.equippedItems.body ?? null,
    revision:soul.revision,requestCount:ledger.requests.length,balance:ledger.balances.player }
}
async function shot(name) {
  const widthReadback = await page.evaluate(() => [innerWidth,document.documentElement.scrollWidth])
  assert.deepEqual(widthReadback,[width,width])
  await page.screenshot({path:output+'/'+name+'.jpg',type:'jpeg',quality:86,animations:'disabled'})
}
async function approve(title) {
  const id = new URL(page.url()).hash.split('/').at(-1)
  await click('Approve and continue')
  await heading(title+' · Success').waitFor()
  const record = (await state()).requests.find(value => value.id===id)
  assert.equal(record.status,'complete')
  return id
}
async function body() {
  await click('Body slot')
  await row.waitFor()
}

try {
  await go('/so/mine')
  await page.locator('.wallet-button').click()
  await dialog('Demo wallet').getByRole('button',{name:/OC Owner/}).click()
  await go('/so/item/'+itemId)
  await click('Buy Component')
  await click('Prepare purchase request')
  const purchase = await approve('Buy Component')
  await go('/so/mine')
  assert.deepEqual(await owned.locator('button,a').allTextContents(),['Manage','Sell'])
  await click('Manage',owned)
  await click('Open Wardrobe')
  await body()
  const before = await snapshot()
  assert.equal(before.itemHolder,'player')
  assert.equal(before.soulRef,null)
  assert.equal(before.current,null)
  await click('Select Style',row)
  const picker = dialog('Select component Style and color')
  await click('Try component',picker)
  assert(await b('Replace selected').isDisabled())
  await click('Review & apply look')
  const preview = dialog('Review equipment changes')
  await preview.getByText(/Review the transfer of this wallet Item into the Soul wardrobe/).waitFor()
  assert(await b('Review equipment request',preview).isDisabled())
  assert.deepEqual(await snapshot(),before)
  await shot('01-wallet-preview-custody-gate')
  await click('Back',preview)
  await click('Cancel try-on')
  await click('Select Style',row)
  await picker.getByText(/Equipping transfers this Item into the Soul wardrobe/).waitFor()
  await shot('02-explicit-transfer-and-equip')
  await click('Transfer & equip',picker)
  await page.reload()
  await body()
  const worn = await snapshot()
  assert.equal(worn.soulRef,soulId)
  assert.equal(worn.current,itemId)
  assert.equal(worn.requestCount,before.requestCount+1)
  assert.equal(worn.balance,Number((before.balance-.02).toFixed(2)))
  await click('Unequip Body')
  await page.reload()
  await body()
  const stored = await snapshot()
  assert.equal(stored.soulRef,soulId)
  assert.equal(stored.current,null)
  assert.equal(stored.itemHolder,'player')
  assert.equal(stored.balance,Number((worn.balance-.02).toFixed(2)))
  const inventory = wardrobeInventory.locator('.inline-item').filter({hasText:itemId})
  await inventory.getByText(/Stored/).waitFor()
  await inventory.scrollIntoViewIfNeeded()
  await shot('03-after-unequip-still-in-wardrobe')
  await click('Return to wallet',inventory)
  const returning = dialog('Return Item to wallet')
  await click('Review inventory move',returning)
  const returnRequest = await approve('Return Item to wallet')
  await go('/so/mine/components')
  await page.getByText(itemId,{exact:true}).waitFor()
  const returned = await snapshot()
  assert.equal(returned.soulRef,null)
  assert.equal(returned.current,null)
  assert.equal(returned.itemHolder,'player')
  assert.equal(returned.balance,stored.balance)
  const receipt = (await state()).requests.find(request=>request.id===returnRequest)
  assert.deepEqual(receipt.receipts.map(phase=>phase.amount),[0])
  await shot('04-returned-item-in-wallet')
  assert.deepEqual(errors,[])
  await writeFile(output+'/readback.json',JSON.stringify({origin:origin.href,appSha,width,chrome:browser.version(),
    wallet:'OC Owner',soulId,itemId,purchase,returnRequest,before,worn,stored,returned,errors},null,2)+'\n')
  console.log(JSON.stringify({width,itemId,soulId,purchase,returnRequest,stages:['wallet','worn','stored','wallet']}))
} catch (error) {
  console.error(page.url(),await page.locator('main').innerText().catch(()=>''))
  throw error
} finally {
  await browser.close()
}
