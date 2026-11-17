import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const origin = new URL(process.env.CLARITY_ORIGIN)
assert(['127.0.0.1','localhost'].includes(origin.hostname))
const output = process.env.CLARITY_OUTPUT
const freeze = JSON.parse(await readFile(process.env.CLARITY_FREEZE,'utf8'))
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const browser = await chromium.launch({
  executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const fingerprints = {}
for (const [key,path] of Object.entries({
  app:'app.js',theme:'theme.css',entry:'journeys/index.html',
  catalog:'journeys/catalog.json',manifest:'journeys/manifest.json',
})) {
  const response = await fetch(new URL(path,origin))
  assert.equal(response.status,200)
  fingerprints[key] = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
  assert.equal(fingerprints[key],freeze.fingerprints[key],path)
}
await mkdir(output,{recursive:true})
const results = []
const faults = []

async function replay(width) {
  const context = await browser.newContext({viewport:{width,height:width===1440?1000:844}})
  assert.deepEqual(await context.storageState(),{cookies:[],origins:[]})
  const page = await context.newPage()
  page.setDefaultTimeout(9000)
  page.on('pageerror',error=>faults.push(error.message))
  const button = (name,root=page) => root.getByRole('button',{name,exact:true}).first()
  const click = (name,root) => button(name,root).click()
  const dialog = name => page.getByRole('dialog',{name,exact:true})
  const see = text => page.getByText(text,{exact:typeof text==='string'}).first().waitFor()
  const db = () => page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const records = []
  const shots = []
  const shot = async (name,focus) => {
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name)
    await page.locator('.toast').waitFor({state:'hidden'})
    if (focus) await focus.scrollIntoViewIfNeeded()
    const file = width + '-' + name + '.jpg'
    const bytes = await page.screenshot({path:output+'/'+file,quality:86,animations:'disabled'})
    shots.push({file,sha256:createHash('sha256').update(bytes).digest('hex'),route:new URL(page.url()).hash})
  }
  const wallet = async name => {
    await page.locator('.wallet-button').click()
    await dialog('Demo wallet').getByRole('button',{name:new RegExp(name)}).click()
    assert.equal(await page.locator('.wallet-button').textContent(),name)
  }
  const navigate = async route => {
    const links = page.locator('a[href="#'+route+'"]:visible')
    if (!await links.count()) await click('Open menu')
    await links.first().click()
    assert.equal(new URL(page.url()).hash,'#'+route)
  }
  const settle = async (name,phases=1) => {
    await page.waitForURL('**/#/request/**')
    const id = new URL(page.url()).hash.split('/').at(-1)
    assert.equal(await page.getByLabel('Simulated wallet response',{exact:true}).isVisible(),false)
    const details = page.locator('details').filter({has:page.getByText('Object and request details',{exact:true})})
    assert.equal(await details.getAttribute('open'),null)
    await shot('request-'+id)
    for(let i=0;i<phases;i++) await click('Approve and continue')
    await page.getByRole('heading',{name:name+' · Success',exact:true}).waitFor()
    const request = (await db()).requests.find(row=>row.id===id)
    assert.equal(request.status,'complete')
    records.push(request)
    return request
  }
  const returnFromRequest = () => page.getByRole('link',{name:'Return to original page',exact:true}).click()
  const save = async action => {
    await click(action)
    await dialog(action).waitFor()
    await shot(action.toLowerCase().replaceAll(' ','-'),dialog(action))
    await click('Continue to wallet review',dialog(action))
    const request = await settle(action)
    await returnFromRequest()
    return request
  }
  let soulId
  const soul = async () => (await db()).souls.find(row=>row.id===soulId)
  const holding = () => page.locator('.portfolio-row').filter({has:page.getByText(soulId,{exact:true})})
  const manage = async slot => {
    await navigate('/so/mine')
    assert.deepEqual(await holding().locator('button,a').allTextContents(),['Manage','Sell'])
    await click('Manage',holding())
    await click('Open Wardrobe')
    await click(slot+' slot')
  }
  const inventory = name => click(new RegExp('^'+name+' \\('))
  const item = id => page.locator('[data-item-id="'+id+'"]')
  const move = async (id,action) => {
    await click(action,item(id))
    await click('Continue to wallet review',dialog(action))
    const request = await settle(action)
    await click('Open Wardrobe')
    return request
  }

  try {
    await page.goto(origin.href)
    await page.locator('.wallet-button').waitFor()
    await page.locator('a[href="#/so/home"]').first().click()
    await navigate('/so/market')
    await click('Packs')
    await page.locator('a[href="#/so/pack/PACK-ARCHIVE"]').first().click()
    if (await button('Connect wallet').isVisible()) {
      await see('Connect your wallet to choose a Soul for this Pack.')
      await shot('disconnected')
    }
    await wallet('Market Buyer')
    await see(/You have no Souls in this wallet/)
    await shot('no-soul')
    await click('Create a compatible Soul')
    assert.equal(new URL(page.url()).hash,'#/ac/player/MAKER-TINY/v1/PACK-ARCHIVE')
    await click('Start making')
    await click('Identity')
    await page.getByLabel('OC Name',{exact:true}).fill('Clarity Trailkeeper '+width)
    await click('Export & Complete')
    await click('Player Complete')
    const created = await settle('Player Complete',2)
    soulId = created.results.soulId
    assert.deepEqual(created.payload.attachedPacks,[])
    await click('Continue to Pack offer')
    assert.equal(await page.getByLabel('Target Soul',{exact:true}).inputValue(),soulId)
    await shot('returned-to-original-pack')
    await click('Review Paid Pack purchase')
    const purchased = await settle('Purchase Paid Pack')
    assert.equal(purchased.payload.soulId,soulId)
    assert.deepEqual(purchased.receipts.map(row=>row.amount),[4])
    await click('Open Soul wardrobe')
    await click('Gear slot')
    const beforePreview = await db()
    await click('Try on Archive Expedition Pack')
    await see(/Not saved/)
    assert.deepEqual(await db(),beforePreview)
    await shot('pack-preview-only',page.locator('[aria-label="Try-on actions"]'))
    const worn = await save('Wear and save')
    assert.deepEqual(worn.receipts.map(row=>row.amount),[.02])
    await page.reload()
    assert.equal((await soul()).equipment.gear,'PACK-ARCHIVE')
    await shot('pack-saved-after-refresh')

    for(const id of ['ITEM-BODY-B','ITEM-GEAR-C']) {
      await navigate('/so/market')
      await click('Components')
      await page.locator('a[href="#/so/item/'+id+'"]').first().click()
      await click('Buy Component')
      await click('Prepare purchase request')
      await settle('Buy Component')
    }
    await manage('Body')
    await inventory('Wallet items')
    const beforeItemPreview = await db()
    await click('Try on',item('ITEM-BODY-B'))
    await click('Try on',dialog('Try on'))
    assert.deepEqual(await db(),beforeItemPreview)
    await click('Cancel try-on')
    assert.deepEqual(await db(),beforeItemPreview)
    await click('Try on',item('ITEM-BODY-B'))
    await click('Try on',dialog('Try on'))
    await save('Wear and save')
    assert.equal((await soul()).equippedItems.body,'ITEM-BODY-B')
    await inventory('Wallet items')
    assert.equal(await item('ITEM-BODY-B').count(),0)
    await inventory('Wardrobe storage')
    assert.equal(await item('ITEM-BODY-B').count(),0)
    await save('Remove to wardrobe')
    await inventory('Wardrobe storage')
    await see('Stored in this Soul’s wardrobe')
    assert.equal((await soul()).equippedItems.body,undefined)
    await shot('body-removed-to-storage',item('ITEM-BODY-B'))
    await move('ITEM-BODY-B','Return to wallet')
    assert.equal((await db()).items.find(row=>row.id==='ITEM-BODY-B').wardrobeSoulId,undefined)
    await shot('body-returned-to-wallet')
    await click('Gear slot')
    await inventory('Wallet items')
    await move('ITEM-GEAR-C','Move to wardrobe')
    assert.equal((await db()).items.find(row=>row.id==='ITEM-GEAR-C').wardrobeSoulId,soulId)
    assert.equal((await soul()).equipment.gear,'PACK-ARCHIVE')
    await navigate('/so/mine')
    await click('Sell',holding())
    await page.getByLabel('Listing price (demo USDC)',{exact:true}).fill('14')
    const seller = dialog('List Soul')
    await shot('seller-review',seller)
    const objectDetails = seller.locator('details').filter({hasText:'Object details'}).first()
    assert.equal(await objectDetails.getAttribute('open'),null)
    await objectDetails.locator('summary').click()
    await seller.getByText('ITEM-BODY-B',{exact:false}).first().waitFor()
    await shot('seller-expanded-objects',seller)
    await click('Continue to wallet review',seller)
    const listed = await settle('List Soul')
    assert.equal(listed.payload.wardrobeDelivery.items.some(row=>row.id==='ITEM-BODY-B'),false)
    assert.equal(listed.payload.wardrobeDelivery.items.some(row=>row.id==='ITEM-GEAR-C'),true)
    await wallet('OC Owner')
    await navigate('/so/market')
    await click('Souls')
    await page.locator('a[href="#/so/soul/'+soulId+'"]').first().click()
    await click('Buy Soul')
    await shot('buyer-review',dialog('Review purchase'))
    await dialog('Review purchase').locator('.sale-object-details summary').click()
    await dialog('Review purchase').getByText(purchased.results.passId,{exact:false}).first().waitFor()
    await shot('buyer-expanded-objects',dialog('Review purchase'))
    await click('Prepare purchase request',dialog('Review purchase'))
    const sale = await settle('Buy Soul')
    assert.deepEqual(sale.results.wardrobeDelivery,listed.payload.wardrobeDelivery)
    await shot('buyer-historical-receipt')
    await manage('Gear')
    assert.equal((await soul()).packPasses['PACK-ARCHIVE'].id,purchased.results.passId)
    assert.equal((await soul()).equipment.gear,'PACK-ARCHIVE')
    await inventory('Wardrobe storage')
    await item('ITEM-GEAR-C').waitFor()
    assert.equal((await db()).items.find(row=>row.id==='ITEM-BODY-B').owner,'buyer')
    assert.equal((await db()).requests.filter(row=>row.kind==='packAccess'&&row.status==='complete').length,1)
    await shot('buyer-inherited-original-pack-and-storage')
    return {width,passed:true,soulId,packId:'PACK-ARCHIVE',passId:purchased.results.passId,
      seller:'Market Buyer',buyer:'OC Owner',returned:'ITEM-BODY-B',stored:'ITEM-GEAR-C',
      records:records.map(({id,kind,actor,status,payload,results,receipts})=>({
        id,kind,actor,status,payload,results,receipts,
      })),screenshots:shots}
  } catch(error) {
    await page.screenshot({path:output+'/'+width+'-failed.png',fullPage:true}).catch(()=>{})
    await writeFile(output+'/'+width+'-failed.txt',await page.locator('body').innerText())
    return {width,passed:false,soulId,error:error.message,at:page.url(),screenshots:shots}
  } finally {
    await context.close()
  }
}

try {
  for(const width of [1440,390]) results.push(await replay(width))
  await writeFile(output+'/results.json',JSON.stringify({
    origin:origin.href,freezeCommit:freeze.commit,archiveSha256:freeze.archiveSha256,
    fingerprints,browser:browser.version(),results,faults,
  },null,2)+'\n')
  if(results.some(row=>!row.passed)||faults.length) process.exitCode=1
} finally {
  await browser.close()
}
