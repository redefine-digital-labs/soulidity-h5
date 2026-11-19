import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
import {chromium} from 'playwright'

const [origin='http://127.0.0.1:8987/',out='/tmp/maker-author-release',only]=process.argv.slice(2)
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
    const folder=path.join(out,device);await mkdir(folder,{recursive:true})
    const viewport=device==='desktop'?{width:1440,height:980}:{width:390,height:844}
    const context=await contextFor(viewport)
    const page=await context.newPage();page.setDefaultTimeout(22000)
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    const go=route=>page.goto(origin+'#'+route,{waitUntil:'domcontentloaded'})
    const button=(name,scope=page)=>scope.getByRole('button',{name,exact:true}).first()
    const click=(name,scope)=>button(name,scope).click()
    const fill=(name,value)=>page.getByLabel(name,{exact:true}).fill(value)
    const tab=id=>page.locator('[data-tool="'+id+'"]').click()
    const ledger=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const role=async name=>{await page.locator('.wallet-button').click();await page.getByRole('dialog').getByRole('button',{name:new RegExp(name)}).click()}
    const shot=async(name,locator)=>{
      await locator.scrollIntoViewIfNeeded()
      await locator.screenshot({path:path.join(folder,name+'.png'),animations:'disabled'})
    }
    const painted=async selector=>page.waitForFunction(sel=>{
      const c=document.querySelector(sel)
      return c?.width===800 && c.getContext('2d').getImageData(400,400,1,1).data[3]>0
    },selector)
    const settle=async(label,n)=>{
      await page.waitForURL('**/#/request/**')
      for(let i=0;i<n;i++)await click('Approve and continue')
      await page.getByRole('heading',{name:label+' · Success',exact:true}).waitFor()
      return (await ledger()).requests.find(r=>r.id===page.url().split('/').at(-1))
    }
    await go('/ac/studio');await role('Maker Creator');await click('New Maker')
    await fill('OC Maker Name','Archive Signal');await page.getByLabel('Maker template').selectOption('Blank canvas')
    await click('Create OC Maker');await page.waitForURL('**/#/ac/maker/**')
    const id=page.url().split('/').at(-1)
    const getMaker=async()=>(await ledger()).makers.find(m=>m.id===id)
    const upload=async name=>{
      await page.getByLabel('Style PNG',{exact:true}).setInputFiles(path.resolve('dist/assets',name))
      await page.getByText('PNG assigned',{exact:true}).waitFor()
    }
    const addItem=async(name,file)=>{await click('Add Item');await fill('Item name',name);await upload(file)}
    await click('Add Part');await fill('Part name','Portrait');await addItem('Archive courier','oc/oc-look-a.png')
    await click('Add Part');await fill('Part name','Signal');await addItem('Amber beacon','wardrobe-demo/signal-amber.png')
    await addItem('Teal beacon','wardrobe-demo/signal-teal.png')
    await tab('persona');await fill('Default persona','A courier who marks the safe route through the Neon Archive.')
    await tab('composable')
    const settings=page.locator('[aria-label="Composable Items settings"]')
    const wardrobeSwitch=page.getByRole('switch',{name:'Enable Soul wardrobe'})
    assert.equal(await wardrobeSwitch.getAttribute('aria-checked'),'false')
    await shot('01-author-v1-off',settings)
    const result={origin,device,id,versions:[]}
    const releasePath=v=>'/ac/player/'+id+'/v'+v
    const declaration=page.getByRole('region',{name:'Release wardrobe declaration'})
    async function checkSummary(v){
      await declaration.getByRole('heading',{name:'Wardrobe · V'+v,exact:true}).waitFor()
      const values=await declaration.locator('dd').allTextContents()
      assert.deepEqual(values,v===1?['Portrait, Signal','None']:['Portrait','Signal'])
    }
    async function publish(v){
      await click('Publish');await checkSummary(v)
      await shot(v===1?'02-author-v1-review':'07-author-v2-review',page.getByRole('dialog',{name:'Publish preflight'}))
      await click('Continue to publish');const r=await settle('Publish Maker',2)
      assert.equal(r.results.makerId,id);assert.equal(r.results.version,v)
      return r.id
    }
    async function issue(v){
      await role(device==='desktop'?'OC Owner':'Market Buyer')
      await go(releasePath(v));await click('Start making');await click('Export & Complete')
      await checkSummary(v);await painted('.export-preview canvas')
      await shot(v===1?'03-player-v1-preview':'08-player-v2-preview',page.locator('.export-preview'))
      await click('Player Complete');const r=await settle('Player Complete',2)
      assert.equal(r.payload.makerId,id);assert.equal(r.payload.makerVersion,v)
      const soul=r.results.soulId
      await click('Open in Soulidity');await page.locator('.product-tabs').getByText('Wardrobe',{exact:true}).click()
      if(v===1){
        await page.getByText(/V1 declares no equipment slots/).last().waitFor()
        await shot('04-player-v1-fixed',page.locator('section.panel').filter({has:page.getByRole('heading',{name:'Wardrobe & equipment'})}).first())
      }else{
        assert.deepEqual(await page.locator('.equipment-slot').allTextContents(),['SignalAmber beacon'])
        assert.equal(await button('Portrait slot').count(),0)
        await click('Try on Teal beacon');await click('Wear and save');await click('Continue to wallet review')
        await settle('Wear and save',1);await go('/so/soul/'+soul+'/wardrobe');await page.reload({waitUntil:'domcontentloaded'})
        await page.locator('.equipment-slot').filter({hasText:'Teal beacon'}).waitFor()
        await painted('.wardrobe-figure canvas');await page.getByText('Fixed layers',{exact:true}).click()
        await shot('09-player-v2-dressed',page.locator('.equipment-board'))
      }
      return {mint:r.id,soul}
    }
    const pub1=await publish(1),one=await issue(1)
    result.versions.push({v:1,publish:pub1,...one})
    await role('Maker Creator');await go('/ac/maker/'+id+'/manage');await click('Archive Maker')
    await shot('05-archive-v1',page.getByRole('dialog'))
    await click('Continue to wallet review');await settle('Archive Maker',1)
    await go('/ac/maker/'+id+'/manage');await click('Create next version draft')
    await tab('composable');await wardrobeSwitch.click()
    await click('Wardrobe Slot',page.getByRole('group',{name:'Behavior for Signal'}))
    await page.getByLabel('Signal default',{exact:true}).selectOption('item-1')
    assert.equal(await button('Fixed in base',page.getByRole('group',{name:'Behavior for Portrait'})).getAttribute('aria-pressed'),'true')
    await shot('06-author-v2-slots',settings)
    const pub2=await publish(2),two=await issue(2)
    assert.notEqual(two.soul,one.soul)
    result.versions.push({v:2,publish:pub2,...two})
    const m=await getMaker()
    assert.equal(m.versions[0].lifecycle,'Archived');assert.equal(m.versions[1].lifecycle,'Active')
    assert.deepEqual(m.versions.map(v=>v.data.parts.map(p=>p.wardrobeMode)),[['FIXED','FIXED'],['FIXED','SLOT']])
    await go('/so/wardrobe-setup/'+one.soul);await page.getByText(/V1 declares no equipment slots/).waitFor()
    assert.equal(await page.locator('input[type=file]').count(),0)
    await shot('10-v1-after-v2',page.locator('main').last())
    const held=(await ledger()).souls.find(s=>s.id===two.soul)
    assert.equal(held.equipment['part-2'],'item-2');assert.equal(held.equipment['part-1'],'item-1')
    await go('/ac/player/'+id+'/v1');await page.getByText(/Maker is unavailable in Player/).waitFor()
    if(device==='desktop'){
      await role('Maker Creator');await go('/request/'+pub2)
      await page.getByText('Encrypted backup and recovery',{exact:true}).click()
      await fill('Backup passphrase','ArchiveSignalDemo')
      await page.getByLabel('Include demo ledger for a fresh browser').check()
      const download=page.waitForEvent('download');await click('Download encrypted recovery')
      const backup=path.join(folder,'archive-signal.demo-recovery.json')
      await (await download).saveAs(backup)
      const fresh=await contextFor(viewport)
      const restored=await fresh.newPage();restored.setDefaultTimeout(22000)
      await restored.goto(origin+'#/requests',{waitUntil:'domcontentloaded'})
      await restored.locator('.wallet-button').click()
      await restored.getByRole('dialog').getByRole('button',{name:/Maker Creator/}).click()
      await restored.getByText('Encrypted backup and recovery',{exact:true}).click()
      await restored.getByLabel('Backup passphrase',{exact:true}).fill('ArchiveSignalDemo')
      await restored.getByLabel('Select encrypted recovery',{exact:true}).setInputFiles(backup)
      await restored.getByRole('button',{name:'Restore original request'}).click()
      await restored.getByRole('button',{name:'Restore encrypted session'}).click()
      await restored.waitForURL('**/#/request/'+pub2)
      await restored.goto(origin+'#/ac/maker/'+id+'/composable',{waitUntil:'domcontentloaded'})
      assert.equal(await restored.getByRole('switch',{name:'Enable Soul wardrobe'}).getAttribute('aria-checked'),'true')
      await restored.waitForFunction(()=>document.querySelector('.studio-center canvas')?.getContext('2d').getImageData(400,400,1,1).data[3]>0)
      await fresh.unrouteAll({behavior:'ignoreErrors'});await fresh.close()
    }
    assert.deepEqual(errors,[]);await writeFile(path.join(folder,'result.json'),JSON.stringify(result,null,2))
    console.log(device+' passed: '+id+' '+one.soul+' '+two.soul)
    await context.unrouteAll({behavior:'ignoreErrors'});await context.close()
  }
}finally{await browser.close()}
