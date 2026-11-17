import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const [origin, output, widthArg = '1440', version = 'after'] = process.argv.slice(2)
assert(origin && output, 'Provide origin and evidence directory.')
const width = Number(widthArg)
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const errors = []
const results = {origin,width,version,chrome:browser.version(),capturedAt:new Date().toISOString(),checks:{}}
await mkdir(output,{recursive:true})
results.fingerprints = {}
for (const file of ['app.js','theme.css']) {
  const response = await fetch(new URL(file,origin))
  assert.equal(response.status,200)
  results.fingerprints[file] = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
}
const context = await browser.newContext({viewport:{width,height:width < 500 ? 844 : 1020},isMobile:width < 500,hasTouch:width < 500})
assert.deepEqual(await context.storageState(),{cookies:[],origins:[]})
let p = await context.newPage()
p.setDefaultTimeout(6500)
p.on('pageerror',error => errors.push(error.message))
const button = (name, root=p) => root.getByRole('button',{name,exact:typeof name === 'string'})
const click = (name,root) => button(name,root).first().click()
const see = (text,root=p) => root.getByText(text,{exact:typeof text === 'string'}).first().waitFor()
const dialog = name => p.getByRole('dialog',{name,exact:true})
const title = name => p.getByRole('heading',{name,exact:true}).waitFor()
const db = () => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const soul = async () => (await db()).souls.find(soul => soul.id === 'SOUL-DEMO-TINY')
const body = 'ITEM-BODY-B', gear = 'ITEM-GEAR-C'
const row = id => p.locator('[data-item-id="'+id+'"]')
const req = () => new URL(p.url()).hash.split('/').at(-1)
async function shot(name,focus) {
  if (focus) await focus.scrollIntoViewIfNeeded()
  await p.evaluate(async()=>{await document.fonts.ready})
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,name)
  await p.screenshot({path:output+'/'+name+'.jpg',type:'jpeg',quality:88,animations:'disabled'})
}
async function role(name) {
  await p.locator('.wallet-button').click()
  await dialog('Demo wallet').getByRole('button',{name:new RegExp(name)}).click()
  assert.equal(await p.locator('.wallet-button').textContent(),name)
}
async function approve(name) {
  const id = req()
  await click('Approve and continue')
  await title(name+' · Success')
  const request = (await db()).requests.find(request => request.id === id)
  assert.equal(request.status,'complete')
  return request
}
async function navigate(route) {
  const link = p.locator('a[href="#' + route + '"]:visible')
  if (!await link.count()) await click('Open menu')
  await link.first().click()
}
async function backToWardrobe(slot='Body') {
  await navigate('/so/mine')
  const held = p.locator('.portfolio-row').filter({hasText:'SOUL-DEMO-TINY'})
  assert.deepEqual(await held.locator('button,a').allTextContents(),['Manage','Sell'])
  await click('Manage',held)
  await click('Open Wardrobe')
  await click(slot+' slot')
}
async function acquire(id) {
  await navigate('/so/market')
  await click('Components')
  await p.locator('a[href="#/so/item/'+id+'"]').first().click()
  await click('Buy Component')
  await click('Prepare purchase request')
  return (await approve('Buy Component')).id
}
async function reviewSave(name='Wear and save') {
  await click(name)
  await dialog(name).waitFor()
  await click('Continue to wallet review',dialog(name))
  return approve(name)
}
async function inventory(kind) {
  await click(new RegExp('^'+kind+' \\('))
}
async function move(id,kind) {
  await click(kind,row(id))
  await click('Continue to wallet review',dialog(kind))
  const result = await approve(kind)
  await click('Open Wardrobe')
  return result
}

try {
  await p.goto(origin+'#/so/mine')
  await role('OC Owner')
  const purchases=[await acquire(body),await acquire(gear)]
  await backToWardrobe()
  if (version === 'before') {
    await shot('01-inventory-before',p.locator('.equipment-board'))
    await click('Select Style',p.locator('.equipment-wallet-item').filter({hasText:body}))
    await shot('02-selection-before',dialog('Select component Style and color'))
    await click('Try component')
    await shot('03-preview-before',button('Review & apply look'))
    results.checks.baseline={purchases}
  } else {
    await inventory('Wallet items')
    await shot('01-wallet-items',p.getByRole('region',{name:'Wallet equipment'}))
    await click('Try on',row(body))
    const picker=dialog('Try on')
    assert.equal(await button('Wear and save',picker).count(),0)
    const before=await db()
    await shot('02-try-on-selection',picker)
    await click('Try on',picker)
    await see(/Not saved/)
    assert.deepEqual(await db(),before)
    await shot('03-preview-only',p.locator('.equipment-commit'))
    await click('Cancel try-on')
    assert.deepEqual(await db(),before)
    await click('Try on',row(body))
    await click('Try on',dialog('Try on'))
    await click('Wear and save')
    await see(/will move from your wallet/,dialog('Wear and save'))
    await shot('04-wear-transfer-review',dialog('Wear and save'))
    await click('Cancel',dialog('Wear and save'))
    assert.deepEqual(await db(),before)
    const first=await reviewSave()
    await p.getByRole('link',{name:'Return to original page',exact:true}).click()
    await p.reload()
    await click('Body slot')
    assert.equal((await soul()).equippedItems.body,body)
    assert.equal((await db()).items.find(item=>item.id===body).wardrobeSoulId,(await soul()).id)
    await inventory('Wardrobe storage')
    assert.equal(await row(body).count(),0)
    await inventory('Wallet items')
    assert.equal(await row(body).count(),0)
    await shot('05-wearing-not-duplicated',p.getByRole('region',{name:'Wearing in selected slot'}))
    const removed=await reviewSave('Remove to wardrobe')
    await p.getByRole('link',{name:'Return to original page',exact:true}).click()
    await p.reload()
    await click('Body slot')
    await inventory('Wardrobe storage')
    await see('Stored in this Soul’s wardrobe',row(body))
    assert.equal((await soul()).equippedItems.body,undefined)
    assert.equal((await db()).items.find(item=>item.id===body).wardrobeSoulId,(await soul()).id)
    await shot('06-removed-to-storage',row(body))
    await row(body).getByText('Object details',{exact:true}).click()
    await see(body,row(body))
    const returning=await move(body,'Return to wallet')
    assert.deepEqual(returning.receipts.map(receipt=>receipt.amount),[0])
    await inventory('Wallet items')
    await see('In your wallet',row(body))
    assert.equal((await db()).items.find(item=>item.id===body).wardrobeSoulId,undefined)
    const store=await move(body,'Move to wardrobe')
    assert.deepEqual(store.receipts.map(receipt=>receipt.amount),[0])
    await inventory('Wardrobe storage')
    await see('Stored in this Soul’s wardrobe',row(body))
    await shot('07-moved-without-wearing',row(body))
    assert.equal((await soul()).equippedItems.body,undefined)
    await click('Gear slot')
    await inventory('Wallet items')
    await move(gear,'Move to wardrobe')
    await inventory('Wardrobe storage')
    await click('Try on',row(gear))
    await click('Try on',dialog('Try on'))
    await reviewSave()
    await p.getByRole('link',{name:'Return to original page',exact:true}).click()
    // Same production market sequence, second wallet receives current outfit and storage.
    await navigate('/so/mine')
    await click('Sell',p.locator('.portfolio-row').filter({hasText:'SOUL-DEMO-TINY'}))
    await click('Continue to wallet review',dialog('List Soul'))
    const listed=await approve('List Soul')
    await click('View asset')
    await role('Market Buyer')
    await click('Buy Soul')
    await click('Prepare purchase request',dialog('Review purchase'))
    const purchased=await approve('Buy Soul')
    await backToWardrobe('Gear')
    assert.equal((await soul()).equippedItems.gear,gear)
    await inventory('Wardrobe storage')
    assert.equal(await row(gear).count(),0)
    await click('Body slot')
    await inventory('Wardrobe storage')
    await see('Stored in this Soul’s wardrobe',row(body))
    await shot('08-buyer-storage',row(body))
    results.checks.main={purchases,wear:first.id,remove:removed.id,return:returning.id,store:store.id,
      listing:listed.id,sale:purchased.id,stored:body,worn:gear,sameSoul:(await soul()).id,
      fees:{wear:first.receipts[0].amount,remove:removed.receipts[0].amount,return:returning.receipts[0].amount,store:store.receipts[0].amount}}
    // Historical revocation context uses the repository's traceable fixture.
    const fixture=JSON.parse(await readFile('docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json','utf8'))
    const revoked=await browser.newContext({viewport:{width,height:width<500?844:1020},hasTouch:width<500,isMobile:width<500})
    p=await revoked.newPage()
    p.setDefaultTimeout(6500)
    p.on('pageerror',error=>errors.push(error.message))
    await p.goto(origin+'#/so/mine')
    await p.evaluate(record=>localStorage.setItem('ac-so-journey-v1',JSON.stringify(record)),fixture.ledger)
    await p.reload()
    await backToWardrobe('Gear')
    await see(/Your current wear continues/)
    assert.equal((await soul()).equippedItems.gear,fixture.itemId)
    await click('Remove to wardrobe')
    await see(/You cannot wear it again/,dialog('Remove to wardrobe'))
    await shot('09-revoked-removal-review',dialog('Remove to wardrobe'))
    await click('Cancel',dialog('Remove to wardrobe'))
    assert.equal((await soul()).equippedItems.gear,fixture.itemId)
    await reviewSave('Remove to wardrobe')
    await p.getByRole('link',{name:'Return to original page',exact:true}).click()
    await click('Gear slot')
    await inventory('Wardrobe storage')
    assert(await button('Try on',row(fixture.itemId)).isDisabled())
    assert.equal((await db()).items.find(item=>item.id===fixture.itemId).wardrobeSoulId,fixture.soulId)
    await shot('10-revoked-in-storage',row(fixture.itemId))
    await move(fixture.itemId,'Return to wallet')
    await inventory('Wallet items')
    assert(await button('Try on',row(fixture.itemId)).isDisabled())
    assert.equal((await db()).items.find(item=>item.id===fixture.itemId).wardrobeSoulId,undefined)
    results.checks.revoked={sourceGit:fixture.sourceGit,itemId:fixture.itemId,soulId:fixture.soulId,
      keptWhileCancelled:true,removedStaysInWardrobe:true,returnedToWallet:true,newWearBlocked:true}
    assert.equal(await p.getByText('v3 visual reference extension',{exact:true}).count(),0)
    await revoked.close()
  }
  assert.deepEqual(errors,[])
  await writeFile(output+'/readback.json',JSON.stringify({...results,errors},null,2)+'\n')
  console.log(JSON.stringify(results.checks))
} catch(error) {
  console.error(p.url(),await p.locator('main').innerText().catch(()=>''))
  await p.screenshot({path:output+'/failure.jpg',type:'jpeg'}).catch(()=>{})
  throw error
} finally {
  await browser.close()
}
