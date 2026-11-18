import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright'

const base = (process.argv[2] || 'http://127.0.0.1:8979/').replace(/\/?$/, '/')
const dir = resolve(process.argv[3] || fileURLToPath(new URL('.',import.meta.url)))
const assets = fileURLToPath(new URL('../../../dist/assets/',import.meta.url))
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const digest = async()=>createHash('sha256').update(Buffer.from(await (await fetch(base+'app.js')).arrayBuffer())).digest('hex')
const build = await digest()
const rounds = []
await mkdir(dir,{recursive:true})
try {
  for (const mobile of [false,true]) {
    const viewport={width:mobile?390:1440,height:mobile?844:980}
    const tag=mobile?'mobile':'desktop'
    const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile})
    const page=await context.newPage()
    page.setDefaultTimeout(5500)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const button=(name,within=page)=>within.getByRole('button',{name,exact:true}).first()
    const click=(name,within)=>button(name,within).click()
    const label=name=>page.getByLabel(name,{exact:true}).first()
    const go=route=>page.goto(base+'#'+route)
    const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const receipts=[],samples=[],screens=[]
    const A='SOUL-DEMO-TINY', nameB=mobile?'Archive Runner':'Archive Scout'
    let B,slot,stableStyle,productId,itemId='ITEM-GEAR-C'
    const snap=async(stage, focus)=>{
      if(focus) await focus.scrollIntoViewIfNeeded()
      await page.evaluate(()=>document.fonts.ready)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),stage+' overflow')
      const file=tag+'-'+stage+'.jpg'
      await page.screenshot({path:resolve(dir,file),type:'jpeg',quality:88,animations:'disabled'})
      screens.push(file)
    }
    const check=async(stage,expectedHost,expectedKey,refresh=false)=>{
      if(refresh)await page.reload()
      const ledger=await state()
      const items=ledger.items.filter(i=>i.id===itemId)
      assert.equal(items.length,1)
      const item=items[0]
      const placements=ledger.souls.flatMap(soul=>Object.entries(soul.equippedItems).filter(([,id])=>id===itemId)
        .map(([key])=>({soul:soul.id,key,style:soul.equippedStyles[key]})))
      const fixed=JSON.stringify([item.styleId,item.styleName,item.cover])
      stableStyle??=fixed
      assert.equal(fixed,stableStyle)
      assert.ok(item.styleId && item.styleName)
      assert.equal(item.owner,'player')
      assert.equal(item.wardrobeSoulId || null,expectedHost)
      assert.deepEqual(placements,expectedKey?[{soul:expectedHost,key:expectedKey,style:item.styleId}]:[])
      samples.push({stage,id:item.id,style:item.styleName,styleId:item.styleId,owner:item.owner,wardrobe:item.wardrobeSoulId || null,placements})
    }
    const finish=async(title,count=1)=>{
      for (let i=0;i<count;i++) await click('Approve and continue')
      await page.getByRole('heading',{name:title+' · Success',exact:true}).waitFor()
      const requestId=page.url().split('/').at(-1)
      const r=(await state()).requests.find(row=>row.id===requestId)
      assert.equal(r.status,'complete')
      receipts.push({title,requestId,stages:r.receipts.map(({ref,actor,action,amount,asset})=>({ref,actor,action,amount,asset}))})
    }
    const role=async(name)=>{
      await page.locator('.wallet-button').click()
      await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    }
    const wear=async()=>{
      await page.getByRole('button',{name:/^Wallet items/}).click()
      await click('Try on',page.locator('[data-item-id="'+itemId+'"]'))
      await click('Try on',page.getByRole('dialog',{name:'Try on',exact:true}))
      await click('Wear and save')
      await click('Continue to wallet review',page.getByRole('dialog',{name:'Wear and save'}))
      await finish('Wear and save')
      await page.getByRole('link',{name:'Return to original page',exact:true}).click()
    }
    const takeBack=async()=>{
      const pane=page.getByRole('region',{name:'Wearing in selected slot'})
      await click('Return to wallet',pane)
      const modal=page.getByRole('dialog',{name:'Return to wallet',exact:true})
      return modal
    }
    const confirmReturn=async modal=>{
      await click('Continue to wallet review',modal)
      await finish('Return to wallet')
      await page.getByRole('link',{name:'Return to original page',exact:true}).click()
    }

    if(!mobile){
      await go('/ac/items/MAKER-TINY/v1/gear')
      await role('Maker Creator')
      await label('Product type').selectOption('External Item')
      await label('Product name').fill('Courier signals')
      for(const [name,file] of [['Teal trail','signal-teal.png'],['Amber trail','signal-amber.png']]){
        await label('New Product style label').fill(name)
        await label('Upload Component PNG').setInputFiles(resolve(assets,'wardrobe-demo/'+file))
        await page.getByText(name,{exact:true}).first().waitFor()
      }
      await click('Review Item Product')
      await click('Prepare storage and publication')
      await finish('Publish Item Product',2)
      const product=(await state()).products.find(p=>p.name==='Courier signals')
      productId=product.id
      await go('/ac/product/'+productId)
      await label('Instance Style').selectOption({label:'Amber trail'})
      await label('Distribution').selectOption('FIXED')
      await label('Listing price (demo USDC)').fill('2.5')
      await click('Review issuance')
      await click('Continue to wallet review',page.getByRole('dialog',{name:'Issue owned Item'}))
      await finish('Issue owned Item')
      itemId=(await state()).items.find(i=>i.productId===productId).id
      await go('/ac/product/'+productId)
      await click('Pause issuance')
      await click('Continue to wallet review',page.getByRole('dialog',{name:'Pause Product issuance'}))
      await finish('Pause Product issuance')
      await go('/ac/product/'+productId)
      await label('Instance Style').selectOption({label:'Amber trail'})
      assert.ok(await button('Review issuance').isDisabled())
      await snap('paused-supply',page.getByRole('heading',{name:'Issue an Item'}))
    }
    await go('/so/market/components')
    await page.locator('a[href="#/so/item/'+itemId+'"]').first().click()
    if(mobile){
      await role('Maker Creator')
      await click('Change price')
      await label('Listing price (demo USDC)').fill('0')
      await click('Continue to wallet review')
      await finish('Update price Component')
      await go('/so/market/components')
      await page.locator('a[href="#/so/item/'+itemId+'"]').first().click()
    }
    await role('OC Owner')
    assert.equal((await state()).items.find(i=>i.id===itemId).price,mobile?0:2.5)
    await click('Try on my Soul')
    await page.getByRole('img',{name:/Try-on preview of .* on TINY Starfarer/}).waitFor()
    assert.equal((await state()).souls[0].equippedItems.gear,undefined)
    await snap('listed-preview',page.locator('.asset-head'))
    const purchase=mobile?'Claim Item':'Buy Component'
    await click(purchase)
    await click(mobile?'Prepare claim request':'Prepare purchase request')
    await finish(purchase)
    await click('View asset',page.locator('.request-page'))
    await check('received in wallet',null,null)
    if(!mobile)assert.equal((await state()).items.find(i=>i.id===itemId).styleName,'Amber trail')
    await click('TINY Starfarer · Wardrobe')
    await wear()
    await check('wearing on A',A,'gear')
    await check('refresh A',A,'gear',true)
    await snap('on-A',page.locator('.equipment-board'))

    await go('/so/mine')
    await click('Create Soul')
    await label('Soul Name').fill(nameB)
    await label('Description').fill('A self-uploaded OC with a required signal slot.')
    await page.locator('.cover-picker input[type=file]').setInputFiles(resolve(assets,'oc/oc-wayfinder.png'))
    await click('Use this crop',page.getByRole('dialog',{name:'Crop cover image'}))
    await page.locator('.cover-picker img').waitFor()
    await click('Continue')
    for(const field of ['soul','memory']) await label('Upload '+field+'.md').setInputFiles(resolve(assets,'oc/'+field+'.md'))
    await page.waitForFunction(()=>[...document.querySelectorAll('textarea')].every(n=>n.value.length>0))
    await label('Appearance mode').selectOption('layers')
    await label('Upload base PNG').setInputFiles(resolve(assets,'oc/oc-wayfinder.png'))
    await click('Add layer Part')
    await label('Layer Part name').fill('Signal')
    await label('Require a default in this Part').check()
    await label('New layer name').fill('Teal default')
    await label('Upload aligned Part PNG').setInputFiles(resolve(assets,'wardrobe-demo/signal-teal.png'))
    await page.getByText('Teal default',{exact:true}).first().waitFor()
    await page.getByRole('switch',{name:'Enable Soul wardrobe'}).click()
    await click('Wardrobe Slot',page.getByRole('group',{name:'Behavior for Signal',exact:true}))
    await click('Continue')
    await click('Review fees & continue')
    await finish('Create Soul',2)
    const uploaded=(await state()).souls.find(s=>s.name===nameB)
    B=uploaded.id
    const part=uploaded.wardrobeDefinition.parts.find(t=>t.name==='Signal')
    slot=part.key
    assert.ok(part.required && part.defaultItem)
    await go('/so/wardrobe/'+A+'/'+itemId)
    const transfer=await takeBack()
    await transfer.getByText(/position will be empty/).waitFor()
    await snap('withdraw-A',transfer)
    await confirmReturn(transfer)
    await check('withdrew A',null,null)
    await check('refresh wallet',null,null,true)
    assert.equal((await state()).souls.find(s=>s.id===A).equipment.gear,'none')

    await go('/so/item/'+itemId)
    const unavailable=page.getByText(/Unavailable for 1 owned Soul/)
    await unavailable.click()
    await page.getByText(/No compatible slot for this Item’s specification/).waitFor()
    assert.equal(await button(nameB+' · Wardrobe').count(),0)
    await snap('incompatible-B',unavailable)
    await check('incompatible B rejected',null,null)
    await go('/so/wardrobe/'+B+'/slot-'+slot)
    await click('Adopt a public specification')
    await label('Public specification').selectOption('/ac/slots/MAKER-TINY/v1/gear')
    await click('Confirm adoption')
    await go('/so/item/'+itemId)
    await click(nameB+' · Wardrobe')
    await wear()
    await check('wearing on B',B,slot)
    await check('refresh B',B,slot,true)
    const required=await takeBack()
    await required.getByText(/Restores Teal default/).waitFor()
    await snap('required-fallback',required)
    await confirmReturn(required)
    await check('withdrew B',null,null)
    assert.equal((await state()).souls.find(s=>s.id===B).equipment[slot],part.defaultItem)
    await wear()
    await check('re-equipped B after required fallback',B,slot,true)
    await snap('on-B',page.locator('.equipment-board'))
    assert.deepEqual(errors,[])
    rounds.push({tag,viewport,A,B,itemId,productId,localPosition:slot,receipts,samples,screens})
    await context.close()
    console.log('PASS',tag)
  }
  assert.equal(await digest(),build,'build changed while auditing; replay this candidate')
  await writeFile(resolve(dir,'results.json'),JSON.stringify({base,build,chrome:browser.version(),at:new Date().toISOString(),rounds},null,2)+'\n')
} finally {await browser.close()}
