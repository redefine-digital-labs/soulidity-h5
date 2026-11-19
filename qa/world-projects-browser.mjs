import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
import {chromium} from 'playwright'

const [origin='http://127.0.0.1:8987/',out='/tmp/world-projects',only]=process.argv.slice(2)
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const token=process.env.SITE_QA_BEARER
async function contextFor(viewport){
  const context=await browser.newContext({viewport,acceptDownloads:true})
  if(token){
    const site=new URL(origin).origin
    assert.equal(site,'https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site')
    await context.route(site+'/**',async route=>{
      try{
        const response=await route.fetch({headers:{...route.request().headers(),'OAI-Sites-Authorization':'Bearer '+token},maxRedirects:0,timeout:25000})
        try{await route.fulfill({response})}finally{await response.dispose()}
      }catch{await route.abort().catch(()=>{})}
    })
  }
  return context
}
try{
  for(const device of only?[only]:['desktop','mobile']){
    const desktop=device==='desktop',folder=path.join(out,device)
    await mkdir(folder,{recursive:true})
    const ctx=await contextFor(desktop?{width:1320,height:950}:{width:390,height:844})
    const page=await ctx.newPage();page.setDefaultTimeout(22000)
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    const go=hash=>page.goto(new URL('#'+hash,origin).href,{waitUntil:'domcontentloaded'})
    const button=name=>page.getByRole('button',{name,exact:true}).first()
    const click=name=>button(name).click()
    const field=name=>page.getByLabel(name,{exact:true})
    const role=async name=>{await page.locator('.wallet-button').click();await page.getByRole('dialog').getByRole('button',{name:new RegExp(name)}).click()}
    const shot=async(name,locator)=>{
      await page.locator('.toast').waitFor({state:'hidden'})
      if(locator)await locator.scrollIntoViewIfNeeded()
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      await (locator||page).screenshot({path:path.join(folder,name+'.png'),animations:'disabled'})
    }
    const pageTitle=name=>page.getByRole('heading',{name,exact:true}).first().waitFor()
    const settle=async title=>{
      await page.waitForURL('**/#/request/**');await click('Approve and continue')
      await pageTitle(title+' · Success')
      return new URL(page.url()).hash
    }
    const rows=()=>page.locator('.world-checks>div').allTextContents()
    const record={origin,device}
    try{
      await go('/so/community')
      await page.getByRole('link',{name:/World projects/}).click();await pageTitle('World projects')
      await click('Create world');await role('Maker Creator')
      const name=desktop?'Neon Expedition':'Courier Crossing'
      await field('World name').fill(name)
      await field('World introduction').fill(desktop?'A field journal for expedition crews charting the outer districts of the Neon Archive.':'A meeting place for Archive Couriers and expedition crews to exchange routes through the city.')
      await click('Publish world');await pageTitle(name)
      const url=new URL(page.url()).hash.slice(1)
      await role('OC Owner');await page.getByText('Ready to enter',{exact:true}).waitFor()
      await click('Enter world');await pageTitle('Inside the world')
      record.open=true
      await role('Maker Creator');await click('Edit world')
      await field('World name').fill(name+' Commons');await click('Publish changes');await pageTitle(name+' Commons')
      // A separate project isolates conditional admission from the open membership.
      await page.getByRole('link',{name:'World projects',exact:true}).click();await click('Create world')
      await field('World name').fill(name)
      await field('World introduction').fill(desktop?'Expedition crews record their journeys beyond the city grid. Bring your Archive courier and its expedition kit.':'Archive couriers and expedition crews share maps, sightings and safe passage through the city.')
      await field('Admission policy').selectOption(desktop?'all':'any')
      const registry=page.locator('.world-registry')
      await registry.locator('summary').click()
      await registry.getByRole('button',{name:desktop?/TINY man/:/TINY Archive Couriers/}).click()
      await registry.getByRole('button',{name:/Archive Expedition Pack/}).click()
      await registry.locator('summary').click()
      await shot('01-planner-rules',page.locator('.world-editor'))
      await click('Publish world');await pageTitle(name)
      const dest=new URL(page.url()).hash.slice(1)
      await shot('02-planner-published',page.locator('.world-lore'))
      await role('Market Buyer');await page.getByText(/This wallet has no Souls/).waitFor()
      await role('OC Owner');assert.equal(await button('Edit world').count(),0)
      assert.equal(await field('Your Soul').inputValue(),'SOUL-DEMO-TINY')
      await page.getByText('Entry unavailable',{exact:true}).waitFor();assert(await button('Enter world').isDisabled())
      record.before=await rows();assert.equal(record.before.filter(x=>x.endsWith('Meets')).length,desktop?1:0)
      await shot('03-entrant-before',page.locator('.world-entry'))
      if(desktop){
        await go('/so/pack/PACK-ARCHIVE/SOUL-DEMO-TINY')
        await click('Review Paid Pack purchase');record.receipt=await settle('Purchase Paid Pack')
      }else{
        await go('/so/soul/SOUL-WAYFINDER');await click('Buy Soul');await click('Prepare purchase request');record.receipt=await settle('Buy Soul')
      }
      await go(dest);await pageTitle(name)
      if(!desktop){
        await field('Your Soul').selectOption('SOUL-DEMO-TINY');assert(await button('Enter world').isDisabled())
        await field('Your Soul').selectOption('SOUL-WAYFINDER')
      }
      await page.getByText('Ready to enter',{exact:true}).waitFor()
      record.after=await rows();assert.equal(record.after.filter(x=>x.endsWith('Meets')).length,desktop?2:1)
      record.soul=await field('Your Soul').inputValue()
      await shot('04-entrant-qualified',page.locator('.world-entry'))
      await click('Enter world');await pageTitle('Inside the world')
      const note=desktop?'Expedition kit ready. First route logged from the north relay.':'Wayfinder found a clear route through the eastern checkpoint.'
      await field('Write as your Soul').fill(note);await click('Post field note')
      await page.getByText(note,{exact:true}).waitFor()
      await page.reload({waitUntil:'domcontentloaded'});await field('Your Soul').selectOption(record.soul)
      await page.getByText(note,{exact:true}).waitFor();await shot('05-entrant-inside',desktop?page.locator('.world-layout'):page.locator('.world-entry'))
      // A stricter policy preserves the current visit, then governs re-entry once the holder leaves.
      await role('Maker Creator');await click('Edit world')
      await field('Admission policy').selectOption('all')
      if(desktop){
        await registry.locator('summary').click()
        await registry.getByRole('button',{name:/TINY Archive Couriers/}).click()
      }
      await click('Publish changes');await pageTitle(name)
      await role('OC Owner');await field('Your Soul').selectOption(record.soul);await pageTitle('Inside the world')
      const assets=()=>page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ac-so-journey-v1'));return [s.souls,s.items,s.balances]})
      const held=await assets()
      await click('Leave world');await click('Stay here');await pageTitle('Inside the world')
      await click('Leave world');await click('Confirm exit');await page.getByText('Entry unavailable',{exact:true}).waitFor()
      assert(await button('Enter world').isDisabled());assert.equal(await field('Write as your Soul').count(),0)
      assert.deepEqual(await assets(),held)
      await shot('06-entrant-exited',page.locator('.world-entry'))
      await role('Maker Creator');await click('Edit world');await field('Admission policy').selectOption('open')
      await click('Publish changes');await pageTitle(name)
      await role('OC Owner');await field('Your Soul').selectOption(record.soul)
      await click('Enter world');await page.getByText(/has entered · Rules v3/).waitFor()
      await page.locator('.world-records summary').click()
      await shot('07-visit-records',page.locator('.world-records'))
      record.reentered=true;record.assetsPreserved=true
      await go(url);await field('Your Soul').selectOption('SOUL-DEMO-TINY');await pageTitle('Inside the world')
      const result=await page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')).worlds)
      const conditional=result.find(w=>w.id===dest.split('/').at(-1))
      assert.deepEqual(conditional.entries.map(e=>e.revision),[1,3]);assert.equal(conditional.exits.length,1)
      assert.deepEqual(conditional.policies.map(p=>p.revision),[1,2,3])
      assert.equal(result.find(w=>w.id===url.split('/').at(-1)).revision,1)
      assert.deepEqual(errors,[]);record.notesPersist=true
      await writeFile(path.join(folder,'result.json'),JSON.stringify(record,null,2));console.log(device+' passed')
    }finally{await ctx.unrouteAll({behavior:'ignoreErrors'});await ctx.close()}
  }
}finally{await browser.close()}
