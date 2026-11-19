import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import path from 'node:path'
import {chromium} from 'playwright'

const [origin='http://127.0.0.1:8987/',out='/tmp/community-forum',only]=process.argv.slice(2)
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
    const check=(msg)=>page.getByText(msg,{exact:true}).first().waitFor()
    const account=page.locator('.account-trigger')
    const choose=async val=>{await account.click();await field('Current identity').selectOption(val);await page.keyboard.press('Escape')}
    const hub='/so/community',world=hub+'/worlds/NEON-ARCHIVE',forum=hub+'/forum'
    const display=desktop?'OC Owner':'Maker Creator',author=desktop?'player':'creator',oc=desktop?'SOUL-DEMO-TINY':'SOUL-WAYFINDER'
    const other=desktop?'Maker Creator':'OC Owner',otherId=desktop?'creator':'player',otherOC=desktop?'SOUL-WAYFINDER':'SOUL-DEMO-TINY'
    const soul=desktop?'TINY Starfarer':'TINY Wayfinder'
    const headline=desktop?'Where should the last letter go?':'Who keeps the light on at North Station?'
    const body='I found a sealed letter on the last train. Where would you begin looking for its owner?'
    const response='Try the lantern keeper on platform seven.',inCharacter='I tucked the letter into my courier bag and followed the platform lights.'
    try{
      await go(hub);await title('Community');await shot('01-community')
      await click('World projects');assert.equal(await page.locator('.feed-stream .feed-card:not(.feed-world)').count(),0)
      await click('Forum');assert.equal(await page.locator('.feed-stream .feed-world').count(),0)
      await page.getByRole('link',{name:'Browse forum channels'}).click()
      await page.getByRole('link',{name:'Night shift at North Station',exact:true}).click()
      if(await page.getByRole('button',{name:/Account menu/}).count()){await page.locator('.wallet-button').click();await click('Disconnect')}
      await title('Night shift at North Station');assert.equal(await field('Your reply').count(),0)
      await role('Market Buyer');await page.getByRole('button',{name:'Register forum profile'}).waitFor()
      assert.equal(await field('Your reply').count(),0);await click('Register forum profile');await field('Your reply').waitFor()
      await role(display);await choose('');await go(forum+'/questions');await click('Post')
      await field('Title').fill(headline);await field('Post').fill(body);await field('Tags').fill('North Station, Courier')
      await shot('02-personal-compose',page.getByRole('dialog'))
      await click('Publish post');await title(headline)
      const permalink=new URL(page.url()).hash
      assert.equal(await page.locator('main>article .feed-by a').getAttribute('href'),'#/so/person/'+author)
      await role(other);await choose(otherOC)
      await field('Your reply').fill(response);await click('Post reply');await check(response)
      await shot('03-oc-forum-signature',page.locator('.feed-thread'))
      await role(display);await choose(oc);await page.reload();await check(response)
      const by=page.locator('.thread-reply .feed-by a');assert.equal(await by.getAttribute('href'),'#/so/person/'+otherId)
      await by.click();await title(other);await page.getByRole('link',{name:headline}).click()
      assert.equal(new URL(page.url()).hash,permalink)
      await go(hub);await page.locator('.feed-card').first().getByRole('link',{name:headline,exact:true}).waitFor()
      await go(forum+'/general');await click('Post')
      await field('Title').fill('Return to North Station');await field('Post').fill('The keeper found the letter.');await click('Publish post')
      await title('Return to North Station')
      assert.equal(await page.locator('main>article .feed-by a').getAttribute('href'),'#/so/person/'+author)
      await role(other);await choose('');await field('Your reply').fill('See you at the station.');await click('Post reply')
      assert.equal(await page.locator('.thread-reply .feed-by a').getAttribute('href'),'#/so/person/'+otherId)
      await role(display);await choose(oc)
      await go(world);const pin=page.locator('.world-topic')
      assert.equal(await pin.locator('textarea').count(),0)
      await click('Enter world');await field('Reply as '+soul).fill(inCharacter);await click('Post reply');await check(inCharacter)
      await choose('');assert.equal(await pin.locator('textarea').count(),0)
      await role(other);await choose('');await check(inCharacter);assert.equal(await pin.locator('textarea').count(),0)
      const note=pin.locator('blockquote').filter({hasText:inCharacter});await shot('04-world-byline',pin)
      assert.equal(await note.getByRole('link',{name:soul,exact:true}).getAttribute('href'),'#/so/soul/'+oc)
      await note.getByRole('link',{name:soul,exact:true}).click();await title(soul)
      await go(world);await note.getByRole('link',{name:display,exact:true}).click();await title(display)
      await shot('05-reader-profile',page.locator('main'))
      await go(hub);await click('World projects');await page.locator('.feed-latest').getByText(inCharacter,{exact:true}).waitFor()
      await role(display);await go(world);await click('Leave world');await click('Confirm exit');assert.equal(await pin.locator('textarea').count(),0)
      await page.getByRole('link',{name:'Soul Feed forum'}).click();await title('Soul Feed')
      assert.equal(new URL(page.url()).origin,new URL(origin).origin);assert.equal(ctx.pages().length,1);assert.deepEqual(errors,[])
      await writeFile(path.join(folder,'result.json'),JSON.stringify({device,origin,personalAuthor:author,forumReplyWithOCSelected:otherId,worldAuthor:oc,forumReadAfterReload:true,guestReadOnly:true,profileRegistration:true,soulProfileAndHolderProfile:true,exitRevoked:true},null,2))
      console.log(device+' passed')
    }finally{await ctx.unrouteAll({behavior:'ignoreErrors'});await ctx.close()}
  }
}finally{await browser.close()}
