import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const [origin, historical, output, widthValue = '1440'] = process.argv.slice(2)
assert(output, 'Usage: node qa/wardrobe-custody-browser.mjs NEW_ORIGIN HISTORICAL_ORIGIN OUTPUT [WIDTH]')
const width = Number(widthValue)
const key = 'ac-so-journey-v1'
const soulId = 'SOUL-DEMO-TINY'
const receiver = 'OC Owner'
const buyer = 'Market Buyer'
const wardrobe = '/so/wardrobe/' + soulId
const detail = '/so/soul/' + soulId
const png = await fetch(historical + '/assets/wardrobe-demo/signal-teal.png')
assert.equal(png.status, 200)
const pngBytes = Buffer.from(await png.arrayBuffer())
const readback = { width, checks:{}, fingerprints:{} }
await mkdir(output, {recursive:true})
for (const base of [origin,historical]) {
  readback.fingerprints[base] = {}
  for (const file of ['index.html','app.js','theme.css']) {
    const response = await fetch(base + '/' + file)
    assert.equal(response.status,200)
    readback.fingerprints[base][file] = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
  }
}
assert.equal(readback.fingerprints[historical]['app.js'],'7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca')
const browser = await chromium.launch({ executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
readback.chrome = browser.version()
const context = await browser.newContext({ viewport:{width,height:width < 500 ? 844 : 1030}, isMobile:width < 500, hasTouch:width < 500 })
assert.deepEqual(await context.storageState(),{cookies:[],origins:[]})
const p = await context.newPage()
p.setDefaultTimeout(6000)
const errors = []
p.on('pageerror', error => errors.push(error.message))
const b = (name, scope=p) => scope.getByRole('button',{name,exact:true})
const c = (name, scope=p) => b(name,scope).click()
const dlg = name => p.getByRole('dialog',{name,exact:true})
const h = name => p.getByRole('heading',{name,exact:true})
const see = (value, scope=p) => scope.getByText(value,{exact:typeof value === 'string'}).first().waitFor()
const rev = () => new URL(p.url()).hash.split('/').at(-1)
const approve = () => c('Approve and continue')
const db = () => p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
const soul = async () => (await db()).souls.find(row => row.id === soulId)
const item = async id => (await db()).items.find(row => row.id === id)
const go = (route, base=origin) => p.goto(base + '/#' + route)
const owned = () => p.locator('.portfolio-row').filter({hasText:soulId})
const label = name => p.getByLabel(name,{exact:true})
const inWallet = id => p.locator('.equipment-wallet-item').filter({hasText:id})
const inWardrobe = id => p.locator('.equipment-wardrobe-item').filter({hasText:id})
const value = name => p.locator('dl.meta > div').filter({has:p.getByText(name,{exact:true})}).locator('dd').first().textContent()
const mark = (name, data) => {readback.checks[name]=data; console.log(name,JSON.stringify(data))}
async function role(name) {
  await p.locator('.wallet-button').click()
  await dlg('Demo wallet').getByRole('button',{name:new RegExp(name)}).click()
  assert.equal(await p.locator('.wallet-button').innerText(),name)
}
async function done(title, count=1) {
  const request = rev()
  for (let i=0;i<count;i++) await approve()
  await h(title+' · Success').waitFor()
  assert.equal((await db()).requests.find(row=>row.id===request).status,'complete')
  return request
}
async function shot(name, focus) {
  if (focus) await focus.scrollIntoViewIfNeeded()
  await p.evaluate(async()=>{await document.fonts.ready})
  const widths = await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth])
  assert.deepEqual(widths,[width,width],name)
  await p.screenshot({path:output+'/'+name+'.jpg',type:'jpeg',quality:86,animations:'disabled'})
}
async function importLedger(base, record, path) {
  await p.goto(base+'/index.html')
  await p.evaluate(([k,state])=>localStorage.setItem(k,JSON.stringify(state)),[key,record])
  await p.goto(base+'/#'+path)
  await p.reload()
}
async function goOwned(slot='Gear') {
  await go('/so/mine')
  await c('Manage',owned())
  await c('Open Wardrobe')
  await c(slot+' slot')
}
async function acquire(id) {
  await go('/so/item/'+id)
  await c('Buy Component')
  await c('Prepare purchase request')
  return done('Buy Component')
}
async function prepareMove(id, direction) {
  const deposit = direction === 'store'
  const title = deposit ? 'Transfer into Wardrobe' : 'Take back to wallet'
  await c(title,deposit ? inWallet(id) : inWardrobe(id))
  const panel = dlg(deposit ? 'Transfer Component into Wardrobe' : 'Take Component back to wallet')
  await see(new RegExp(id),panel)
  await c('Continue to wallet review',panel)
  return title
}
async function move(id, direction) {
  const title = await prepareMove(id,direction)
  const request = await done(title)
  await c('Open Wardrobe')
  return request
}
async function equip(id) {
  await c('Select Style',inWardrobe(id))
  const picker=dlg('Select component Style and color')
  const action=await b('Replace component',picker).count() ? 'Replace component' : 'Equip component'
  await c(action,picker)
  await see('Equipment updated.')
}
async function list(expected, withheld) {
  await go('/so/mine')
  assert.deepEqual(await owned().locator('button,a').allTextContents(),['Manage','Sell'])
  await c('Sell',owned())
  const panel=dlg('List Soul')
  for (const id of expected) await see(new RegExp(id),panel)
  for (const id of withheld) assert.equal(await panel.getByText(new RegExp(id)).count(),0)
  const manifest = await panel.getByRole('region',{ name:'Wardrobe delivery' }).innerText()
  await shot(withheld.length ? 'seller-reviewed-delivery' : 'seller-original-delivery',panel)
  await c('Continue to wallet review',panel)
  return { request:await done('List Soul'), manifest }
}
async function issueProductLegacy() {
  await go('/ac/items/MAKER-TINY/v1',historical)
  assert.equal(await db(),null)
  await role(receiver)
  await label('Product type').selectOption('External Item')
  await label('Target wardrobe Part').selectOption('gear')
  await label('New Product style label').fill('Legacy teal overlay')
  await label('Upload Component PNG').setInputFiles({name:'signal-teal.png',mimeType:'image/png',buffer:pngBytes})
  await see('Legacy teal overlay')
  await label('Product name').fill('Custody legacy Gear')
  await c('Review Item Product')
  await c('Prepare storage and publication',dlg('Review Item Product'))
  const publish=await done('Publish Item Product',3)
  const product=await value('Item Product')
  await c('Open Item Product')
  await role('Maker Creator')
  await c('Review open admission')
  await c('Continue to wallet review',dlg('Approve open admission'))
  const admit=await done('Approve open admission')
  await c('Open Item Product')
  await role(receiver)
  async function issueOne() {
    await label('Recipient demo wallet').selectOption({label:receiver})
    await c('Review issuance')
    await c('Continue to wallet review',dlg('Issue owned Item'))
    const request=await done('Issue owned Item')
    const id=await value('Delivered asset')
    await c('Open Item Product')
    return {id,request}
  }
  const worn=await issueOne()
  const stored=await issueOne()
  const wallet=await issueOne()
  const instance=worn.id
  const record=await db()
  // Both builds serve this exact bundled PNG. Replace the browser-local reference for the audited handoff.
  const stable='./assets/wardrobe-demo/signal-teal.png'
  for (const entry of [record.products.find(row=>row.id===product),...record.items.filter(row=>row.productId===product)]) {
    entry.cover=stable
    for (const style of entry.styles) style.asset=stable
  }
  return {record,product,worn,stored,wallet,publish,admit}
}
try {
  const {record,product,worn,stored:legacyStored,wallet:walletOnly,publish,admit}=await issueProductLegacy()
  const instance=worn.id
  await importLedger(origin,record,wardrobe+'/'+instance)
  await h('Current equipped appearance').waitFor()
  await c('Try from wallet',inWallet(walletOnly.id))
  await c('Try component',dlg('Select component Style and color'))
  await see('Transfer wallet Components into this Soul’s Wardrobe before saving this preview.')
  assert.equal((await item(walletOnly.id)).wardrobeSoulId,undefined)
  assert.equal((await soul()).equippedItems.gear,undefined)
  await shot('wallet-preview-without-transfer',p.locator('#wardrobe-preview'))
  const beforeCancel=(await soul()).revision
  await c('Transfer into Wardrobe',inWallet(instance))
  const transferReview=dlg('Transfer Component into Wardrobe')
  await shot('transfer-confirmation',transferReview)
  await c('Continue to wallet review',transferReview)
  await c('Cancel review')
  assert.equal((await soul()).revision,beforeCancel)
  assert.equal((await item(instance)).wardrobeSoulId,undefined)
  await c('Resume original request')
  const transfer=await done('Transfer into Wardrobe')
  await c('Open Wardrobe')
  await see(/Stored in Wardrobe/,inWardrobe(instance))
  await shot('transferred-but-not-equipped',inWardrobe(instance))
  const restrictedStored=await move(legacyStored.id,'store')
  assert.equal((await soul()).equippedItems.gear,undefined)
  await equip(instance)
  await p.reload()
  await see(/Equipped here/,inWardrobe(instance))
  assert.equal((await soul()).equippedItems.gear,instance)
  await shot('confirmed-wear',p.locator('#wardrobe-preview'))
  const baseline=(await soul()).revision
  const beforeRevoke=await db()
  await importLedger(historical,beforeRevoke,'/ac/product/'+product)
  await role('Maker Creator')
  await c('Review revocation')
  await c('Continue to wallet review',dlg('Revoke Product admission'))
  const revoke=await done('Revoke Product admission')
  const revoked=await db()
  assert.equal(revoked.products.find(row=>row.id===product).admission,'Revoked')
  await importLedger(origin,revoked,'/ac/product/'+product)
  await role(receiver)
  assert(await b('Review issuance').isDisabled())
  await shot('revoked-issuance-blocked')
  const body='ITEM-BODY-B', spare='ITEM-GEAR-C'
  const purchases=[await acquire(body),await acquire(spare)]
  await goOwned('Body')
  const stored=await move(body,'store')
  await see(/Stored in Wardrobe/,inWardrobe(body))
  await c('Gear slot')
  const extra=await move(spare,'store')
  assert.equal((await item(spare)).wardrobeSoulId,soulId)
  assert.equal((await soul()).equippedItems.gear,instance)
  const listing=await list([body,instance,spare,legacyStored.id],[])
  await go(wardrobe+'/'+instance)
  assert(await b('Take back to wallet',inWardrobe(spare)).isDisabled())
  const listed=await soul()
  assert.equal(listed.equippedItems.gear,instance)
  await go('/so/mine')
  await c('Manage listing',owned())
  await c('Delist')
  await c('Continue to wallet review',dlg('Review delisting'))
  const delist=await done('Delist Soul')
  await goOwned()
  const returned=await move(spare,'return')
  assert.equal((await item(spare)).wardrobeSoulId,undefined)
  assert.equal((await item(spare)).owner,'player')
  await shot('returned-item-in-wallet',inWallet(spare))
  const signedListing=await list([body,instance,legacyStored.id],[spare,walletOnly.id])
  const snapshot=await soul()
  await c('View asset')
  await role(buyer)
  await c('Buy Soul')
  const quote=dlg('Review purchase')
  for (const delivered of [body,instance,legacyStored.id]) await see(new RegExp(delivered),quote)
  for (const withheld of [spare,walletOnly.id]) assert.equal(await quote.getByText(new RegExp(withheld)).count(),0)
  assert.equal(await quote.getByRole('region',{name:'Wardrobe delivery'}).innerText(),signedListing.manifest)
  await shot('buyer-same-delivery',quote)
  await c('Prepare purchase request',quote)
  const sale=await done('Buy Soul')
  await goOwned()
  await p.reload()
  await c('Gear slot')
  await see(/Equipped here/,inWardrobe(instance))
  assert.deepEqual((await soul()).equippedItems,snapshot.equippedItems)
  assert.deepEqual((await soul()).equipment,snapshot.equipment)
  assert.equal((await soul()).revision,snapshot.revision)
  assert.equal((await soul()).epoch,snapshot.epoch+1)
  assert.equal((await item(instance)).owner,'buyer')
  assert.equal((await item(body)).owner,'buyer')
  assert.equal((await item(spare)).owner,'player')
  assert.equal((await item(walletOnly.id)).owner,'player')
  assert.equal((await item(legacyStored.id)).wardrobeSoulId,soulId)
  assert.equal((await item(legacyStored.id)).owner,'buyer')
  assert(await b('Select Style',inWardrobe(legacyStored.id)).isDisabled())
  await shot('buyer-wears-inherited-instance',p.locator('#wardrobe-preview'))
  await c('Store in Wardrobe')
  const gate=dlg('Review removal of restricted equipment')
  await see(/cannot equip it again/,gate)
  await shot('confirm-removal-keeps-storage',gate)
  await c('Confirm equipment change',gate)
  await see('Equipment updated.')
  await p.reload()
  await c('Gear slot')
  await see(/Stored in Wardrobe/,inWardrobe(instance))
  assert(await b('Select Style',inWardrobe(instance)).isDisabled())
  assert.equal((await soul()).equippedItems.gear,undefined)
  assert.equal((await item(instance)).wardrobeSoulId,soulId)
  await shot('stored-revoked-reequip-blocked',inWardrobe(instance))
  await c('Body slot')
  await equip(body)
  await p.reload()
  await c('Body slot')
  assert.equal((await soul()).equippedItems.body,body)
  await shot('buyer-equips-stored-component',p.locator('#wardrobe-preview'))
  await c('Gear slot')
  const buyerReturn=await move(instance,'return')
  assert.equal((await item(instance)).wardrobeSoulId,undefined)
  assert.equal((await item(instance)).owner,'buyer')
  assert(await b('Transfer into Wardrobe',inWallet(instance)).isDisabled())
  await role(receiver)
  await go(wardrobe+'/'+instance)
  await see('Connect the current owner to view or change equipped appearance.')
  await go('/so/mine/components')
  await see(spare)
  assert.equal(await p.locator('a[href="#/so/item/'+body+'"]').count(),0)
  await shot('seller-keeps-returned-item')
  assert.deepEqual(errors,[])
  mark('two-wallet-sale',{soulId,purchases,product,instance,publish,admit,issues:[worn,legacyStored,walletOnly],
    transfer,revoke,stored,restrictedStored,extra,listing:listing.request,delist,returned,signedListing:signedListing.request,
    sale,buyerReturn,retainedRevision:baseline,wornAfterSale:instance,storedAfterSale:[body,legacyStored.id],
    returnedToSeller:spare,walletOnly:walletOnly.id,sellerBuyerSameDelivery:true,buyerEquippedStoredBody:true,errors})
  await writeFile(output+'/readback.json',JSON.stringify(readback,null,2)+'\n')
}catch(error){
  console.error(p.url(),await p.locator('main').innerText().catch(()=>''))
  throw error
}finally{
  await browser.close()
}
