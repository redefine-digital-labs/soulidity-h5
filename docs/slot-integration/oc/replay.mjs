import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const base = (process.argv[2] || 'http://127.0.0.1:8979/').replace(/\/?$/, '/')
const out = resolve(process.argv[3] || fileURLToPath(new URL('.', import.meta.url)))
const assets = resolve(root, 'dist/assets')
await mkdir(out,{recursive:true})
const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const records = []
try {
  for (const width of [1440,390]) {
    const mobile=width<500, mode=mobile?'layered':'cover'
    const ctx=await browser.newContext({viewport:{width,height:mobile?844:980},isMobile:mobile,hasTouch:mobile})
    const page=await ctx.newPage()
    const errors=[]
    page.on('pageerror', e=>errors.push(e.message))
    page.setDefaultTimeout(6500)
    const button=(name,container=page)=>container.getByRole('button',{name,exact:true}).first()
    const click=(name,container)=>button(name,container).click()
    const label=name=>page.getByLabel(name,{exact:true}).first()
    const see=(str)=>page.getByText(str,{exact:true}).first().waitFor()
    const raw=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const stop=async(title,times)=>{
      for(let i=0;i<times;i++)await click('Approve and continue')
      await page.getByRole('heading',{name:title+' · Success',exact:true}).waitFor()
      return page.url().split('/').at(-1)
    }
    const screenshot=async(name,locator)=>{
      if(locator)await locator.scrollIntoViewIfNeeded()
      await page.evaluate(()=>document.fonts.ready)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow · '+name)
      await page.screenshot({path:resolve(out,mode+'-'+name+'.jpg'),type:'jpeg',quality:88,animations:'disabled'})
    }
    const role=async name=>{
      await page.locator('.wallet-button').click()
      await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    }
    const backToMine=async()=>{
      const wallet=await raw()
      assert.equal(wallet.role,'player')
      const anchor=page.locator('a[href="#/so/mine"]:visible')
      if(!await anchor.count())await click('Open menu')
      await anchor.first().click()
    }
    const name=mobile?'Signal Scout':'Wayfinder Courier'
    const wrong=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=32;return c.toDataURL().split(',')[1]})
    const drawSlot=async reuse=>{
      if(reuse){
        await click('Use current Soul cover as base')
        await see('1024 × 1024 px')
        await screenshot('cover-reused',page.locator('.layer-setup'))
        // The original cover picker exports a 1024px crop. Supply the original
        // uncut artwork to match the existing 800px public Gear specification.
        await label('Upload base PNG').setInputFiles(resolve(assets,'oc/oc-wayfinder.png'))
        await see('800 × 800 px')
      }
      else await label('Upload base PNG').setInputFiles(resolve(assets,'oc/oc-wayfinder.png'))
      await click('Add layer Part')
      await label('Layer Part name').fill('Signal slot')
      await label('Upload aligned Part PNG').setInputFiles({name:'wrong-size.png',mimeType:'image/png',buffer:Buffer.from(wrong,'base64')})
      await see('PNG must match the Maker canvas 800 × 800 px.')
      for(const color of ['teal','amber']){
        const n='Signal '+color
        await label('New layer name').fill(n)
        await label('Upload aligned Part PNG').setInputFiles(resolve(assets,'wardrobe-demo/signal-'+color+'.png'))
        await see(n)
      }
      await page.getByRole('switch',{name:'Enable Soul wardrobe'}).click()
      await click('Wardrobe Slot',page.getByRole('group',{name:'Behavior for Signal slot',exact:true}))
      await screenshot('setup',page.getByRole('group',{name:'Behavior for Signal slot',exact:true}))
    }

    await page.goto(base+'#/so/mine')
    await role('OC Owner')
    await click('Equipment slots')
    await page.getByRole('heading',{name:'Equipment slots',exact:true}).waitFor()
    await page.goBack()
    await click('Create Soul')
    await label('Soul Name').fill(name)
    await label('Description').fill('An original archive courier with interchangeable signal overlays.')
    await page.locator('.cover-picker input[type=file]').setInputFiles(resolve(assets,'oc/oc-wayfinder.png'))
    await click('Use this crop',page.getByRole('dialog',{name:'Crop cover image'}))
    await page.getByRole('dialog',{name:'Crop cover image'}).waitFor({state:'hidden'})
    await page.locator('.cover-picker img').waitFor()
    await click('Continue')
    await label('Upload soul.md').setInputFiles(resolve(assets,'oc/soul.md'))
    await label('Upload memory.md').setInputFiles(resolve(assets,'oc/memory.md'))
    await page.waitForFunction(()=>[...document.querySelectorAll('textarea')].every(n=>n.value.length>0))
    if(mobile){await label('Appearance mode').selectOption('layers');await drawSlot(false)}
    await click('Continue')
    await click('Review fees & continue')
    const creation=await stop('Create Soul',2)
    const soulID=(await raw()).souls.find(s=>s.name===name)?.id
    assert.ok(soulID,'newly uploaded Soul')
    const getSoul=async()=>(await raw()).souls.find(s=>s.id===soulID)
    assert.ok((await getSoul()).cover.startsWith('local:'))
    await click('My Souls',page.locator('.request-page'))
    const card=page.locator('.portfolio-row').filter({hasText:soulID})
    await click('Manage',card)
    let setup=creation
    if(!mobile){
      assert.ok(!(await getSoul()).equipment)
      await click('Set up wardrobe')
      await drawSlot(true)
      await click('Review wardrobe setup')
      await click('Create Soul equipment')
      setup=await stop('Set up wardrobe',2)
    }
    const openWardrobe=page.getByRole('link',{name:'Open Wardrobe',exact:true})
    if(await openWardrobe.count())await openWardrobe.first().click()
    else await click('Open Wardrobe')
    const soul=await getSoul(),slot=soul.wardrobeDefinition.parts.find(p=>p.name==='Signal slot')
    assert.ok(slot)
    await click('Signal slot slot')
    await click('Try on Signal amber')
    await click('Wear and save')
    await click('Continue to wallet review',page.getByRole('dialog',{name:'Wear and save'}))
    const wear=await stop('Wear and save',1)
    await page.getByRole('link',{name:'Return to original page',exact:true}).click()
    await page.reload()
    await click('Signal slot slot')
    assert.equal((await getSoul()).equipment[slot.key],slot.items.find(i=>i.name==='Signal amber').id)
    await screenshot('wardrobe',page.locator('.equipment-board'))
    await click('Share slot specification')
    await click('Cancel',page.getByRole('dialog',{name:'Share slot specification'}))
    assert.ok(!(await raw()).makers.find(m=>m.id===soul.makerId).sharedSlots?.[1]?.includes(slot.key))
    await click('Share slot specification')
    await click('Share this slot')
    assert.ok((await raw()).makers.find(m=>m.id===soul.makerId).sharedSlots[1].includes(slot.key))
    assert.equal((await raw()).makers.find(m=>m.id===soul.makerId).status,'Private source')
    await click('Adopt a public specification')
    await label('Public specification').selectOption('/ac/slots/MAKER-TINY/v1/gear')
    await page.getByRole('img',{name:'Adopted slot try-on'}).waitFor()
    await screenshot('adopt',page.getByRole('dialog',{name:'Adopt a public specification'}))
    await click('Confirm adoption')
    assert.equal((await getSoul()).adoptedSlots[slot.key].partKey,'gear')
    assert.equal((await getSoul()).makerId,soul.makerId)
    await click('View adopted specification')
    assert.ok(page.url().endsWith('#/ac/slots/MAKER-TINY/v1/gear'))
    await page.goBack()
    await click('Find equipment')
    await page.locator('a[href="#/so/item/ITEM-GEAR-C"]').first().click()
    await click('Buy Component')
    await click('Prepare purchase request')
    const buy=await stop('Buy Component',1)
    await click('View asset',page.locator('.request-page'))
    await click(name+' · Wardrobe')
    assert.ok(page.url().includes('/so/wardrobe/'+soulID+'/ITEM-GEAR-C'))
    await page.getByRole('button',{name:/^Wallet items/}).click()
    const acquired=page.locator('[data-item-id="ITEM-GEAR-C"]')
    const canvas=page.locator('#wardrobe-preview canvas').first()
    await canvas.waitFor()
    await click('Try on',acquired)
    await click('Try on',page.getByRole('dialog',{name:'Try on',exact:true}))
    await page.waitForFunction(()=>{
      const [current,preview]=document.querySelectorAll('#wardrobe-preview canvas')
      return current?.width===800 && preview?.width===800 && current.toDataURL()!==preview.toDataURL()
    })
    const expectedPixels=await page.getByRole('img',{name:'Try-on preview',exact:true}).evaluate(c=>c.toDataURL())
    await click('Wear and save')
    await click('Continue to wallet review',page.getByRole('dialog',{name:'Wear and save'}))
    const equipItem=await stop('Wear and save',1)
    await page.getByRole('link',{name:'Return to original page',exact:true}).click()
    await page.reload()
    await click('Signal slot slot')
    assert.equal((await getSoul()).equippedItems[slot.key],'ITEM-GEAR-C')
    assert.equal((await raw()).items.find(i=>i.id==='ITEM-GEAR-C').wardrobeSoulId,soulID)
    await page.waitForFunction(pixels=>document.querySelector('#wardrobe-preview canvas')?.toDataURL()===pixels,expectedPixels)
    await screenshot('equipped-adopted-item',page.locator('.equipment-board'))
    await click('Add equipment slot')
    const addDialog=page.getByRole('dialog',{name:'Add equipment slot'})
    await addDialog.getByLabel('Slot name',{exact:true}).fill('Companion')
    await addDialog.getByLabel('Slot reference PNG',{exact:true}).setInputFiles(resolve(assets,'wardrobe-demo/signal-teal.png'))
    await click('Save equipment slot',addDialog)
    const newSlot=(await getSoul()).wardrobeDefinition.parts.find(p=>p.name==='Companion')
    assert.ok(newSlot?.key)
    assert.equal((await getSoul()).equippedItems[slot.key],'ITEM-GEAR-C')
    assert.ok(!((await raw()).makers.find(m=>m.id===soul.makerId).sharedSlots[1].includes(newSlot.key)))
    await click('Signal slot slot')
    const adoptLink=await page.getByText('Compatible with MAKER-TINY · V1 · gear',{exact:true}).count()
    assert.ok(adoptLink)
    await click('View slot specification')
    assert.ok(page.url().endsWith('#/ac/slots/'+soul.makerId+'/v1/'+slot.key))
    await role('Market Buyer')
    await page.getByRole('heading',{name:'Slot specification',exact:true}).waitFor()
    await screenshot('public-slot',page.getByRole('heading',{name:'Slot specification',exact:true}))
    assert.deepEqual(errors,[])
    const record={viewport:width,role:'OC Owner',start:'#/so/mine',appearance:mode,soul:soulID,source:soul.makerId,slot:slot.key,creation,setup,wear,buy,equipItem,checks:['real PNG and living content uploads','same Soul after wardrobe enablement','invalid PNG size blocks before commit','visible second style saved and reloaded','cancelled slot share leaves source private','adding another private slot retains the saved outfit','shared slot visible from another wallet','public Gear adoption retains OC source version','bought Gear reaches adopted slot, changes composed pixels, persists after reload'],screens:[...(mobile?[]:['cover-reused']),'setup','wardrobe','adopt','equipped-adopted-item','public-slot'].map(k=>mode+'-'+k+'.jpg')}
    records.push(record)
    console.log('PASS',mode,soulID)
    await ctx.close()
  }
  const res=await fetch(base+'app.js');assert.equal(res.status,200)
  const hash=createHash('sha256').update(Buffer.from(await res.arrayBuffer())).digest('hex')
  await writeFile(resolve(out,'results.json'),JSON.stringify({chrome:browser.version(),appSha256:hash,tested:new Date().toISOString(),origin:base,records},null,2)+'\n')
} finally {await browser.close()}
