import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium} from 'playwright'
const origin=process.env.PREVIEW_URL || 'http://127.0.0.1:8840/'
const before=process.env.SELLER_QA_MODE === 'before'
const output=process.env.SELLER_QA_OUTPUT || '/tmp/seller-confirmation-clarity'
const width=Number(process.env.SELLER_QA_WIDTH || 390)
const key='ac-so-journey-v1', soulId='SOUL-DEMO-TINY'
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
await mkdir(output,{recursive:true})
const context=await browser.newContext({viewport:{width,height:960}})
const page=await context.newPage()
page.setDefaultTimeout(6500)
const faults=[]
page.on('pageerror',error=>faults.push(error.message))
const db=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
const go=path=>page.goto(origin+'#'+path)
const button=(name,scope=page)=>scope.getByRole('button',{name,exact:true}).first()
const click=(name,scope)=>button(name,scope).click()
const field=name=>page.getByLabel(name,{exact:true}).first()
const title=name=>page.getByRole('heading',{name,exact:true}).first().waitFor()
const shot=async name=>{
  await page.locator('.toast').waitFor({state:'hidden'}).catch(()=>{})
  await page.screenshot({path:output+'/'+name+'.png',animations:'disabled',fullPage:true})
  if (name.endsWith('-listing')) {
    const fees = before ? page.getByRole('dialog').getByText('Seller proceeds',{exact:true})
      : page.getByRole('region',{name:'Price and fees'})
    await fees.scrollIntoViewIfNeeded()
    await page.screenshot({path:output+'/'+name+'-fees.png',animations:'disabled'})
  }
}
const role=async name=>{
  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
}
async function settle(name,count=1) {
  await page.waitForURL('**/#/request/**')
  const id=new URL(page.url()).hash.split('/').at(-1)
  for(let i=0;i<count;i++) await click('Approve and continue')
  await title(name+' · Success')
  const request=(await db()).requests.find(request=>request.id===id)
  assert.equal(request.status,'complete')
  return request
}
async function holding(){
  await go('/so/mine/souls')
  const row=page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})})
  await row.waitFor()
  return row
}
async function manage(){
  await click('Manage',await holding())
  await click('Open Wardrobe')
}
async function move(id,direction){
  const store=direction==='store'
  const panel=store?page.locator('.equipment-wallet-item'):page.getByRole('region',{name:'Soul wardrobe inventory'}).locator('.inline-item')
  await click(store?'Store in wardrobe':'Return to wallet',panel.filter({hasText:id}))
  await click('Review inventory move')
  return settle(store?'Store Item in Soul wardrobe':'Return Item to wallet')
}
async function openListing(price){
  await click('Sell',await holding())
  await field('Listing price (demo USDC)').fill(price)
}
async function layout(){
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  const dialog=page.getByRole('dialog')
  if(await dialog.count()){
    const r=await dialog.boundingBox()
    assert(r.x>=0 && r.x+r.width<=width+1)
  }
}
try {
  await go('/so/mine')
  await role('OC Owner')
  await click('Manage',page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})}))
  await click('Open Wardrobe')
  await shot('01-first-manage')
  await click('Browse Pack access')
  await field('Choose Expansion Pack').selectOption('PACK-ARCHIVE')
  await click('Open Pack offer')
  await click('Review Paid Pack purchase')
  const purchase=await settle('Purchase Paid Pack')
  await click('Open Soul wardrobe')
  await click('Gear slot')
  await click('Archive Expedition Pack')
  await click('Replace selected')
  await click('Component Market')
  for(const id of ['ITEM-BODY-B','ITEM-GEAR-C']){
    await page.locator('a[href="#/so/item/'+id+'"]').first().click()
    await click('Buy Component')
    await click('Prepare purchase request')
    await settle('Buy Component')
    await go('/so/market/components')
  }
  await manage()
  await click('Body slot')
  await click('Select Style',page.locator('.equipment-wallet-item').filter({hasText:'ITEM-BODY-B'}))
  await click('Transfer & equip')
  await click('Gear slot')
  await move('ITEM-GEAR-C','store')
  await role('Market Buyer')
  await go('/ac/items/MAKER-TINY/v1')
  await field('Product type').selectOption('External Item')
  await field('Target wardrobe Part').selectOption('gear')
  await field('New Product style label').fill('Retained signal')
  await field('Upload Component PNG').setInputFiles('dist/assets/layers/gear-c.png')
  await page.getByText('Retained signal',{exact:true}).waitFor()
  await field('Product name').fill('Retained signal')
  await click('Review Item Product')
  await click('Prepare storage and publication')
  await settle('Publish Item Product',2)
  await click('Open Item Product')
  await field('Recipient demo wallet').selectOption('player')
  await click('Review issuance')
  await click('Continue to wallet review')
  const issue=await settle('Issue owned Item')
  const returnedId=issue.results.assetId
  await role('OC Owner')
  await manage()
  await click('Gear slot')
  await move(returnedId,'store')
  const beforeSoul=(await db()).souls.find(soul=>soul.id===soulId)
  const originalEquipment=structuredClone(beforeSoul.equipment)
  await openListing('13')
  await layout()
  await shot('02-first-listing')
  if(!before){
    await page.getByRole('region',{name:'Soul listing summary'}).waitFor()
    assert.equal(await page.getByRole('dialog').getByText(soulId,{exact:true}).isVisible(),false)
    await page.getByRole('dialog').getByText('Object details',{exact:true}).click()
    await page.getByRole('dialog').getByText(/ITEM-BODY-B/).first().waitFor()
    await page.getByRole('dialog').getByText('Object details',{exact:true}).click()
  }
  await click('Continue to wallet review')
  const firstId=new URL(page.url()).hash.split('/').at(-1)
  const beforeCancel=(await db()).balances.player
  await click('Cancel review')
  assert.equal((await db()).balances.player,beforeCancel)
  assert.equal((await db()).souls.find(s=>s.id===soulId).price,null)
  await click('Resume original request')
  const first=await settle('List Soul')
  assert.equal(first.id,firstId)
  assert.deepEqual((await db()).souls.find(s=>s.id===soulId).equipment,originalEquipment)
  await click('Manage listing',await holding())
  await click('Delist')
  await click('Continue to wallet review')
  const delist=await settle('Delist Soul')
  await manage()
  await click('Gear slot')
  const returned=await move(returnedId,'return')
  await openListing('14')
  await layout()
  await shot('03-final-listing')
  if(!before){
    await page.getByText('You receive when sold',{exact:true}).waitFor()
    await page.getByText('13.37 demo USDC',{exact:true}).waitFor()
    await page.getByText(/Excluded from this sale/).waitFor()
    assert.equal(await page.getByRole('dialog').getByText(returnedId,{exact:false}).isVisible(),false)
  }
  await click('Continue to wallet review')
  const requestId=new URL(page.url()).hash.split('/').at(-1)
  const staged=(await db()).requests.find(r=>r.id===requestId)
  if(!before){
    assert.deepEqual(staged.payload.assetSnapshot.returnedItems.map(i=>i.id),[returnedId])
    assert(!staged.payload.wardrobeDelivery.items.some(i=>i.id===returnedId))
    await shot('04-wallet-review')
    await page.reload()
    await page.getByText(/Excluded from this sale/).waitFor()
  }
  const listed=await settle('List Soul')
  await role('Market Buyer')
  await go('/so/market')
  await page.locator('a[href="#/so/soul/'+soulId+'"]').first().click()
  await click('Buy Soul')
  await layout()
  await shot('05-buyer-confirmation')
  await click('Prepare purchase request')
  const sellerManifest=listed.payload.wardrobeDelivery
  const sale=await settle('Buy Soul')
  assert.deepEqual(sale.payload.wardrobeDelivery,sellerManifest)
  assert.equal(sale.results.assetId,soulId)
  if(!before) assert.deepEqual(sale.payload.assetSnapshot,listed.payload.assetSnapshot)
  await shot('06-purchase-receipt')
  await manage()
  await page.reload()
  const after=(await db()).souls.find(s=>s.id===soulId)
  assert.deepEqual(after.equipment,originalEquipment)
  assert.equal(after.packPasses['PACK-ARCHIVE'].id,purchase.results.passId)
  await click('Gear slot')
  await page.getByText('Current · Archive Expedition Pack',{exact:true}).waitFor()
  await shot('07-buyer-wardrobe')
  await role('OC Owner')
  await go('/so/mine/components')
  await page.getByText(returnedId,{exact:true}).waitFor()
  const revenue=(await db()).revenue.player
  assert.equal(revenue,13.37)
  await go('/so/mine/activity')
  await click('Withdraw earnings')
  const withdrawal=await settle('Withdraw demo earnings')
  await shot('08-seller-receipt')
  if(!before){
    await go('/request/'+listed.id)
    const old=(await db()).requests.find(r=>r.id===listed.id)
    assert.deepEqual(old.payload.assetSnapshot,listed.payload.assetSnapshot)
    await page.getByRole('region',{name:'Soul listing summary'}).waitFor()
    await shot('09-historical-listing')
  }
  const appHash=createHash('sha256').update(Buffer.from(await (await fetch(origin+'app.js')).arrayBuffer())).digest('hex')
  assert.deepEqual(faults,[])
  await writeFile(output+'/result.json',JSON.stringify({before,width,origin,appHash,purchase:purchase.id,pass:purchase.results.passId,first:first.id,delist:delist.id,returned:returned.id,returnedId,listing:listed.id,sale:sale.id,withdrawal:withdrawal.id,sellerEarnings:revenue,delivery:sellerManifest,presentation:listed.payload.assetSnapshot,faults},null,2)+'\n')
  console.log('PASS',before?'baseline':'seller confirmation',width)
} catch(error){
  console.error(faults,page.url(),(await page.locator('main').first().innerText().catch(()=>'' )).slice(-3500))
  await shot('failure')
  throw error
}finally { await browser.close() }
