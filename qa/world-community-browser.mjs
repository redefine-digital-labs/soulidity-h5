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
    const title=name=>page.getByRole('heading',{name,exact:true}).first().waitFor()
    const world=async id=>page.evaluate(id=>JSON.parse(localStorage.getItem('ac-so-journey-v1')).worlds?.find(w=>w.id===id),id)
    const scene=page.locator('.world-scene'), roster=page.locator('.world-residents'), topic=page.locator('.world-topic')
    const imageReady=async img=>{await img.waitFor();await img.evaluate(el=>el.decode())}
    try{
      const planner=desktop?'Maker Creator':'Market Buyer', entrant=desktop?'OC Owner':'Maker Creator'
      const soul=desktop?'TINY Starfarer':'TINY Wayfinder', soulId=desktop?'SOUL-DEMO-TINY':'SOUL-WAYFINDER'
      await go('/so/community');await page.getByRole('link',{name:/World projects/}).click()
      await page.getByRole('link',{name:/Neon Archive/}).click();await title('Neon Archive')
      await imageReady(scene.locator('img'));await imageReady(topic.locator('img'))
      await shot('01-neon-archive',desktop?page.locator('main.world-page'):scene)
      await scene.getByRole('button').click();await imageReady(page.getByRole('dialog').locator('img'));await click('Close')
      let id='NEON-ARCHIVE'
      await role(planner)
      const prompt=desktop?'A memory letter arrived on the last train. Which door will you knock on first?':'The station clock has stopped. What did your Soul see before the lights went out?'
      if(!desktop){
        await page.getByRole('link',{name:'World projects',exact:true}).click();await click('Create world')
        await field('World name').fill('Night Dispatch');await field('World introduction').fill('The couriers gather at North Station after dark.')
        await field('Admission policy').selectOption('all')
        await page.locator('.world-registry summary').click()
        await page.locator('.world-registry').getByRole('button',{name:/TINY Archive Couriers/}).click()
        await click('Publish world');await title('Night Dispatch')
        id=new URL(page.url()).hash.split('/').at(-1)
        assert.equal(await scene.count(),0);assert.equal(await topic.count(),0)
      }
      const route='/so/community/worlds/'+id
      await click('Edit world')
      await field('Pinned opening topic').fill(prompt)
      await field('Cover or scene').setInputFiles(path.resolve('dist/assets/worlds/north-station.jpg'))
      await page.waitForFunction(()=>document.querySelector('.scene-field img')?.src.startsWith('blob:'))
      await field('Scene caption').fill(desktop?'The night train at North Station':'North Station after lights-out')
      if(!desktop)await field('Topic illustration').setInputFiles(path.resolve('dist/assets/worlds/memory-letter.jpg'))
      await shot('02-planner-editor',page.locator('.world-content-fields'))
      await click('Publish changes');await imageReady(scene.locator('img'))
      const published=await world(id);assert.equal(published.revision,1)
      const rules=JSON.stringify([published.mode,published.conditions,published.policies])
      if(!desktop){
        await role('OC Owner');await page.getByText('Entry unavailable',{exact:true}).waitFor();assert(await button('Enter world').isDisabled())
      }
      await role(entrant);await click('Enter world');await title('Inside the world')
      const avatar=roster.getByRole('link',{name:'Open '+soul+' profile'})
      await avatar.waitFor();assert.equal(await roster.locator('a').count(),1)
      await shot('03-resident',roster)
      await avatar.click();await page.waitForURL('**/#/so/soul/'+soulId);await title(soul);await shot('04-soul-profile',page.locator('.asset-head'))
      await page.goBack();await title('Inside the world')
      const answer=desktop?'I would knock on the old signal keeper’s door. She remembers every courier.':'The amber lamps blinked twice before the clock stopped.'
      await field('Reply as '+soul).fill(answer);await click('Post reply')
      await topic.getByText(answer,{exact:true}).waitFor();await shot('05-soul-reply',topic)
      await role(planner);await click('Edit world')
      await click('Remove cover or scene')
      await field('Pinned opening topic').fill('Which platform should the next courier visit?')
      await click('Publish changes');assert.equal(await scene.count(),0)
      await topic.locator('summary').click();await topic.getByText(answer,{exact:true}).waitFor()
      assert.equal(await roster.locator('a').count(),1)
      await role(entrant);await title('Inside the world')
      await click('Leave world');await click('Confirm exit');await roster.getByText('No Souls are visiting yet.').waitFor()
      assert.equal(await roster.locator('a').count(),0);assert.equal(await button('Post reply').count(),0)
      await topic.locator('summary').click();await topic.getByText(answer,{exact:true}).waitFor()
      await shot('06-after-exit',page.locator('.world-layout'))
      await page.reload({waitUntil:'domcontentloaded'});await roster.getByText('No Souls are visiting yet.').waitFor()
      const saved=await world(id);assert.equal(saved.revision,1);assert.equal(JSON.stringify([saved.mode,saved.conditions,saved.policies]),rules)
      assert.equal(saved.notes[0].soulId,soulId);assert.equal(saved.notes[0].topicText,prompt)
      assert.equal(saved.exits.length,1);assert.deepEqual(errors,[])
      await writeFile(path.join(folder,'result.json'),JSON.stringify({origin,device,id,soul,planner,entrant,policyRevision:saved.revision,visits:saved.entries.length,exits:saved.exits.length,reply:saved.notes[0].text,profile:'/so/soul/'+soulId},null,2))
      console.log(device+' passed')
    }finally{await ctx.unrouteAll({behavior:'ignoreErrors'});await ctx.close()}
  }
}finally{await browser.close()}
