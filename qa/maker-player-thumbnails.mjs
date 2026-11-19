import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {resolve} from 'node:path'
import {chromium} from 'playwright'

const url=process.argv[2] || 'http://127.0.0.1:8987/'
const output=process.argv[3] || '/tmp/maker-player-thumbnails'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try {
  for(const mobile of [false,true]) {
    const context=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:1000}})
    const page=await context.newPage()
    page.setDefaultTimeout(6500)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const go=path=>page.goto(url+'#'+path)
    const button=(name,within=page)=>within.getByRole('button',{name,exact:true})
    const click=(name,within)=>button(name,within).click()
    const maker=async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')).makers.find(m=>m.id==='MAKER-TINY'))
    const archive='/ac/maker/MAKER-TINY/manage'
    const snap=async(name,focus)=>{
      await focus.scrollIntoViewIfNeeded()
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      await page.screenshot({path:output+'/'+(mobile?'mobile':'desktop')+'-'+name+'.jpg',quality:88,animations:'disabled'})
    }
    await go('/ac/maker/MAKER-TINY')
    await page.locator('.wallet-button').click();await page.getByRole('dialog').getByRole('button',{name:/Maker Creator/}).click()
    await click('Save')
    const layer=(await maker()).draft.parts.find(p=>p.key==='body').items[0].styles[0].asset
    const upload=page.getByLabel('Item thumbnail PNG',{exact:true})
    await upload.setInputFiles(resolve('dist/assets/wayfinder/body-0.png'))
    await button('Use style thumbnail').waitFor()
    await click('Use style thumbnail')
    await page.waitForFunction(()=>!document.querySelector('.item-thumbnail-editor img')?.src.startsWith('blob:'))
    await upload.setInputFiles(resolve('dist/assets/wayfinder/body-1.png'))
    await button('Use style thumbnail').waitFor();await page.reload()
    // Wait for the new icon to resolve from the persisted local asset store.
    await page.locator('.item-thumbnail-editor img[src^="blob:"]').waitFor()
    await snap('item-thumbnail',upload)
    assert.equal((await maker()).draft.parts.find(p=>p.key==='body').items[0].styles[0].asset,layer)
    await go(archive);await click('Archive Maker');await click('Continue to wallet review');await click('Approve and continue')
    await click('Manage Maker');await click('Create next version draft');await click('Publish');await click('Continue to publish')
    await click('Approve and continue');await click('Approve and continue')
    await page.getByRole('heading',{name:'Publish Maker · Success',exact:true}).waitFor()
    const model=await maker()
    assert(!model.versions[0].data.parts.find(p=>p.key==='body').items[0].thumbnailAssetId)
    const body=model.versions[1].data.parts.find(p=>p.key==='body').items[0]
    assert(body.thumbnailAssetId.startsWith('local:'))
    assert.equal(body.styles[0].asset,layer)
    await go('/ac/player/MAKER-TINY/v2');await click('Start making')
    const parts=page.getByRole('group',{name:'Parts',exact:true})
    const items=page.getByRole('group',{name:'Items',exact:true})
    await click('Gear',parts);await click('Expedition Gear C',items)
    await click('Body',parts);await click('Archive Courier A',items)
    await button('Archive Courier A',items).locator('img[src^="blob:"]').waitFor()
    assert.equal(await parts.getByRole('button').count(),7)
    assert.equal(await page.getByRole('combobox',{name:'Part',exact:true}).count(),0)
    await snap('player-picker',button('Body',parts))
    await page.reload();await button('Archive Courier A',items).locator('img[src^="blob:"]').waitFor()
    assert.deepEqual(errors,[])
    await context.close()
    console.log((mobile?'Mobile':'Desktop')+' Maker thumbnail upload, reset, publish, and Player selection passed')
  }
} finally {await browser.close()}
