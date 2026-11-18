const fs = require('node:fs/promises')
const path = require('node:path')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { chromium } = require('playwright')

async function main() {
  const origin = process.argv[2] || 'http://127.0.0.1:8979/'
  const out = process.argv[3] || __dirname
  const hash = async () => createHash('sha256').update(Buffer.from(await (await fetch(new URL('app.js',origin))).arrayBuffer())).digest('hex')
  const before = await hash()
  await fs.mkdir(out,{recursive:true})
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
  const ctx = await browser.newContext({viewport:{width:1400,height:960}})
  const page = await ctx.newPage()
  page.setDefaultTimeout(5500)
  const errors = [], screens = []
  page.on('pageerror',e => errors.push(e.message))
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const goto = route => page.goto(new URL('#'+route,origin).href)
  const button = (name,scope=page) => scope.getByRole('button',{name,exact:true}).first()
  const field = name => page.getByLabel(name,{exact:true}).first()
  async function shot(name,element) {
    if(element) await element.scrollIntoViewIfNeeded()
    else await page.evaluate(() => scrollTo(0,0))
    await page.locator('.toast').waitFor({state:'hidden'})
    await page.evaluate(async () => {await document.fonts.ready; await Promise.all([...document.images].map(img => img.decode().catch(()=>{})))})
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.screenshot({path:path.join(out,name+'.png'),animations:'disabled'})
    screens.push({name,route:new URL(page.url()).hash})
  }
  async function wallet(name) {
    await page.locator('.wallet-button').first().click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
  }
  async function settle(count) {
    await page.waitForURL('**/#/request/REQ-*')
    const id = new URL(page.url()).hash.split('/').at(-1)
    for(let n=0;n<count;n++) {
      await page.waitForFunction(({id,n})=>{const r=JSON.parse(localStorage.getItem('ac-so-journey-v1')).requests.find(r=>r.id===id);return r.status==='review'&&r.cursor===n},{id,n})
      await button('Approve and continue').click()
    }
    await page.getByRole('heading',{name:/ · Success$/}).first().waitFor()
    const request=(await state()).requests.find(r => r.id===id)
    assert.equal(request.status,'complete')
    return request
  }
  try {
    await goto('/ac/studio')
    await wallet('Maker Creator')
    await button('New Maker').waitFor()
    await shot('01-creator-studio')
    await button('New Item').click()
    await button('Browse public slots').click()
    await button('Create Item for this slot').click()
    assert.equal(await field('Target wardrobe Part').inputValue(),'gear')
    await field('Product type').selectOption('External Item')
    for(const [key,label] of [['b','Phantom scope'],['c','Expedition visor']]) {
      await field('New Product style label').fill(label)
      const name='gear-'+key+'.png'
      const response=await fetch(new URL('assets/layers/'+name,origin))
      assert.equal(response.status,200)
      await field('Upload Component PNG').setInputFiles({name,mimeType:'image/png',buffer:Buffer.from(await response.arrayBuffer())})
      await page.getByText(label,{exact:true}).first().waitFor()
    }
    await field('Product name').fill('Archive field kit')
    await field('Maximum instances (0 = unlimited)').fill('3')
    await shot('02-product-styles',field('Maximum instances (0 = unlimited)'))
    await button('Review Item Product').click()
    await button('Prepare storage and publication').click()
    const productId=(await settle(2)).results.productId
    await button('Open Item Product').click()
    const product=(await state()).products.find(p=>p.id===productId)
    const [phantom,expedition]=product.styles
    assert.equal(product.supplyCap,3)
    assert.equal(product.issued,0)
    await goto('/ac/maker/MAKER-TINY/composable')
    await button('Mint bonus').click()
    await field('Item and Style on mint').selectOption(JSON.stringify([productId,expedition.id]))
    await button('Save mint bonus').click()
    await page.reload()
    await button('Mint bonus').click()
    const release=(await state()).makers.find(m=>m.id==='MAKER-TINY').versions[0]
    assert.deepEqual(release.mintGift,{productId,styleId:expedition.id})
    assert.equal(release.mintOfferRev,1)
    await shot('03-maker-bonus',field('Item and Style on mint'))
    const instance = async id=>(await state()).items.find(i=>i.id===id)
    async function issue(distribution,style,recipient,price) {
      await goto('/ac/product/'+productId)
      await field('Instance Style').selectOption(style.id)
      await field('Distribution').selectOption(distribution)
      if(recipient) await field('Recipient demo wallet').selectOption(recipient)
      if(distribution==='FIXED') await field('Listing price (demo USDC)').fill(String(price))
      await button('Review issuance').click()
      const dialog=page.getByRole('dialog',{name:'Issue owned Item'})
      await dialog.getByText(style.name,{exact:true}).waitFor()
      if(distribution==='FIXED') await shot('04-fixed-listing-review',dialog)
      await button('Continue to wallet review',dialog).click()
      const issued=await settle(1)
      const item=await instance(issued.results.assetId)
      assert.equal(item.styleId,style.id)
      assert.deepEqual(item.styles,[style])
      assert.equal(item.cover,style.asset)
      assert.equal(item.price,price)
      assert.equal(item.owner,recipient || 'creator')
      return item.id
    }
    const directId=await issue('DIRECT',phantom,'player',null)
    const freeId=await issue('FREE',expedition,null,0)
    const fixedId=await issue('FIXED',phantom,null,6)
    assert.equal(new Set([directId,freeId,fixedId]).size,3)
    await button('Open Item Product').click()
    assert.ok(await button('Review issuance').isDisabled())
    await shot('05-edition-complete',button('Review issuance'))
    async function openMarketItem(id) {
      await goto('/so/market/components')
      await field('Search market').fill(id)
      const link=page.locator('a[href="#/so/item/'+id+'"]').first()
      await link.click()
    }
    async function buy(id,walletId,price) {
      const balance=(await state()).balances[walletId]
      await openMarketItem(id)
      await page.getByRole('button',{name:/^(Buy Component|Claim.*)$/}).first().click()
      await page.getByRole('button',{name:/^Prepare (purchase|claim) request$/}).first().click()
      await settle(1)
      assert.equal((await instance(id)).owner,walletId)
      assert.equal((await instance(id)).price,null)
      assert.equal((await state()).balances[walletId],balance-price)
    }
    await wallet('Market Buyer')
    await buy(freeId,'buyer',0)
    await buy(fixedId,'buyer',6)
    await goto('/so/item/'+fixedId)
    await button('List Component').click()
    await field('Listing price (demo USDC)').fill('4')
    await button('Continue to wallet review').click()
    await settle(1)
    await wallet('OC Owner')
    await buy(fixedId,'player',4)
    await goto('/so/item/'+fixedId)
    await page.reload()
    await shot('06-resold-instance')
    const final=await state()
    const row=final.items.find(i=>i.id===fixedId)
    assert.equal(row.owner,'player')
    assert.deepEqual(row.styles,[phantom])
    assert.equal(row.styleId,phantom.id)
    assert.equal(final.products.find(p=>p.id===productId).issued,3)
    assert.deepEqual(errors,[])
    const after=await hash()
    assert.equal(before,after,'Build changed during test')
    const result={passed:true,origin,bundleSha:before,chrome:browser.version(),productId,directId,freeId,fixedId,supplyCap:3,issued:3,
      mintGift:release.mintGift,fixedStyle:row.styleId,freeClaimPrice:0,firstSale:6,resale:4,holder:row.owner,screens,errors}
    await fs.writeFile(path.join(out,'result.json'),JSON.stringify(result,null,2)+'\n')
    console.log(JSON.stringify(result))
  } catch(error) {
    console.error(new URL(page.url()).hash,await page.locator('main').innerText().catch(()=>''));throw error
  } finally { await browser.close() }
}
main().catch(error=>{console.error(error);process.exitCode=1})
