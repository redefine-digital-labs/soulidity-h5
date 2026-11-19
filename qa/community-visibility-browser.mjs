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
    const ctx=await contextFor(desktop?{width:1320,height:950}:{width:320,height:844})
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
    const hub='/so/community',route=hub+'/worlds/NEON-ARCHIVE'
    const pinned=page.locator('.world-topic'),roster=page.locator('.world-residents')
    const secret='Which courier still carries the key to platform seven?', reply='I left the key with the station keeper.'
    const user=desktop?'OC Owner':'Market Buyer'
    const isLocked=async()=>{
      await check('Enter this world to read the topic and its replies.')
      assert.equal(await page.getByText(secret,{exact:true}).count(),0)
      assert.equal(await page.getByText(reply,{exact:true}).count(),0)
      assert.equal(await pinned.locator('img,textarea,blockquote').count(),0)
    }
    try{
      await go(hub);await title('Community')
      assert.equal(await page.getByRole('link',{name:'Open forum'}).getAttribute('href'),'https://www.soulidity.ai/community')
      await shot('01-community',page.locator('main'))
      await page.getByRole('link',{name:'World projects',exact:true}).click()
      await page.getByRole('link',{name:/Neon Archive/}).click()
      await check('Public · Resident Souls can reply')
      await role('Maker Creator');await click('Edit world')
      await field('Pinned opening topic').fill(secret)
      await field('Who can read this topic?').selectOption('members')
      await field('Related forum link').fill('https://www.soulidity.ai/community/general')
      await click('Publish changes');await check(secret)
      assert.equal(await page.getByRole('link',{name:'Forum discussion'}).getAttribute('href'),'https://www.soulidity.ai/community/general')
      await page.locator('.wallet-button').click();await click('Disconnect')
      await go(route);await isLocked();await shot('02-guest',pinned)
      await go(hub);assert.equal(await page.getByText(secret,{exact:true}).count(),0)
      await role(user)
      const account=page.locator('.account-trigger')
      await account.click();await page.getByRole('link',{name:'Profile settings',exact:true}).click()
      const display=desktop?'Station Archivist':'Night Courier'
      await field('Public display name').fill(display);await field('Public bio').fill('I keep a ledger of night trains.')
      await click('Save profile');await title(display);await check('I keep a ledger of night trains.')
      await account.click();assert.equal(await field('Current identity').inputValue(),'')
      await field('Visual theme').selectOption('animacraft')
      await page.waitForFunction(()=>document.documentElement.dataset.theme==='animacraft')
      await field('Visual theme').selectOption('auto');await page.keyboard.press('Escape')
      if(!desktop){
        await go('/so/soul/SOUL-WAYFINDER');await click('Buy Soul');await click('Prepare purchase request');await click('Approve and continue');await title('Buy Soul · Success')
      }
      await go(route);await isLocked()
      await account.click();const sid=desktop?'SOUL-DEMO-TINY':'SOUL-WAYFINDER'
      await field('Current identity').selectOption(sid);await shot('05-account-menu',page.locator('.account-pop'))
      assert.equal(await page.getByRole('link',{name:/OC profile/}).getAttribute('href'),'#/so/soul/'+sid)
      await page.keyboard.press('Escape');await isLocked();await click('Enter world')
      await check(secret)
      const soul=desktop?'TINY Starfarer':'TINY Wayfinder'
      await field('Reply as '+soul).fill(reply);await click('Post reply');await check(reply)
      await shot('03-member',pinned)
      await account.click();await field('Current identity').selectOption('');await page.keyboard.press('Escape')
      assert.equal(await button('Post reply').count(),0);await check(reply)
      await click('Use '+soul+' to reply');await field('Reply as '+soul).waitFor()
      await go('/so/person/'+(desktop?'player':'buyer'));await title(display);assert.equal(await page.getByText(reply,{exact:true}).count(),0)
      await shot('06-public-profile',page.locator('main'));await go(route)
      await click('Leave world');await click('Confirm exit')
      await isLocked();await roster.getByText('No Souls are visiting yet.').waitFor()
      await page.reload({waitUntil:'domcontentloaded'});await isLocked()
      await shot('04-after-exit',pinned)
      await role('Maker Creator');await click('Edit world')
      await field('Pinned opening topic').fill('A public dispatch');await field('Who can read this topic?').selectOption('public')
      await click('Publish changes');await check('A public dispatch')
      await pinned.locator('summary').click();await check(reply)
      await role(user);await check('A public dispatch')
      assert.equal(await pinned.locator('summary').count(),0);assert.equal(await page.getByText(reply,{exact:true}).count(),0)
      assert.deepEqual(errors,[])
      await writeFile(path.join(folder,'result.json'),JSON.stringify({origin,device,holder:user,soul,privateMediaHidden:true,exitRevoked:true,privateArchiveProtected:true},null,2))
      console.log(device+' passed')
    }finally{await ctx.unrouteAll({behavior:'ignoreErrors'});await ctx.close()}
  }
}finally{await browser.close()}
