import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {chromium} from 'playwright'
const origin=process.argv[2] || 'http://127.0.0.1:8979/'
const out=process.argv[3] || '/tmp/wardrobe-workshop-entry'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try {
  for (const mobile of [false,true]) {
    const context=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:960}})
    const token=process.env.SITE_QA_BEARER
    if(token){
      const site=new URL(origin)
      assert.equal(site.origin,'https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site')
      await context.route(site.origin+'/**',async route=>{
        try {
          const response=await route.fetch({headers:{...route.request().headers(),'OAI-Sites-Authorization':'Bearer '+token},maxRedirects:0})
          try {await route.fulfill({response})} finally {await response.dispose()}
        } catch {
          await route.abort().catch(()=>{})
        }
      })
    }
    const page=await context.newPage()
    page.setDefaultTimeout(20000)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const go=route=>page.goto(origin+'#'+route)
    const b=(name,scope=page)=>scope.getByRole('button',{name,exact:true}).first()
    const click=(name,scope)=>b(name,scope).click()
    const role=async name=>{await page.locator('.wallet-button').click(); await page.getByRole('dialog').getByRole('button',{name:new RegExp(name)}).click()}
    const ledger=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const way=async()=>(await ledger()).souls.find(s=>s.id==='SOUL-WAYFINDER')
    const shot=async name=>{assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-'+name+'.jpg',type:'jpeg',quality:84})}
    const settle=async(label,n=1)=>{await page.waitForURL('**/#/request/**');for(let i=0;i<n;i++)await click('Approve and continue');await page.getByRole('heading',{name:label+' · Success',exact:true}).waitFor()}
    await go('/ac/studio'); await role('Maker Creator'); await click('New Maker')
    await page.getByLabel('OC Maker Name').fill('My own character')
    await page.getByLabel('Maker template').selectOption(mobile?'Blank canvas':'Character starter')
    await click('Create OC Maker')
    await page.waitForURL('**/#/ac/maker/**')
    const draft=(await ledger()).makers[0].draft
    assert.equal(draft.parts.length,mobile?0:8);assert.equal(draft.world,'');assert.equal(draft.composable,false)
    await go('/so/soul/SOUL-WAYFINDER/wardrobe')
    if(mobile)await role('Market Buyer')
    const board=page.locator('.equipment-board')
    const canvas=board.locator('canvas').first()
    await b('Try on Shadow Veil').waitFor()
    await page.waitForFunction(()=>document.querySelector('.equipment-board canvas')?.width===800)
    await page.waitForFunction(()=>document.querySelector('.equipment-board canvas')?.getContext('2d').getImageData(10,10,1,1).data[3]>0)
    const initialPixels=await canvas.evaluate(c=>c.toDataURL())
    await page.locator('.asset-head > img').scrollIntoViewIfNeeded();await shot('original-portrait')
    const mean=await canvas.evaluate(async c=>{
      const img=new Image();img.src='./assets/oc/oc-wayfinder.png';await img.decode()
      const ref=document.createElement('canvas');ref.width=c.width;ref.height=c.height
      const ctx=ref.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height)
      const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data,b=ctx.getImageData(0,0,c.width,c.height).data
      let diff=0;for(let i=0;i<a.length;i++)diff+=Math.abs(a[i]-b[i])
      return diff/a.length
    })
    console.log('Original cover mean channel delta',mean)
    assert(mean<2)
    const gear=mobile?'Siren Lens':'Crimson Visor', hair=mobile?'Golden Flame':'Sakura Flare',body=mobile?'Solar Monarch':'Chrome Paladin'
    await click('Try on '+gear);await click('Body slot');await click('Try on '+body)
    await click('Hair slot');await click('Try on '+hair)
    await page.getByRole('button',{name:'Hair slot'}).filter({hasText:hair}).waitFor()
    await page.waitForFunction(old=>document.querySelector('.equipment-board canvas').toDataURL()!==old,initialPixels)
    const preview=await canvas.evaluate(c=>c.toDataURL())
    const original=await page.locator('.asset-head > img').getAttribute('src')
    assert.equal(original,'./assets/oc/oc-wayfinder.png')
    assert.equal((await way()).price,12);assert(!(await way()).original)
    await board.screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-try-on.jpg',type:'jpeg',quality:87})
    await click('Review outfit',board)
    await page.getByRole('img',{name:'Outfit to confirm'}).waitFor()
    await page.getByRole('dialog',{name:'Review outfit'}).locator('.outfit-comparison').screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-compare.jpg',type:'jpeg',quality:88})
    await click('Close',page.getByRole('dialog',{name:'Review outfit'}))
    const walletTab=page.getByRole('button',{name:/^Wallet items/})
    await walletTab.click()
    const setup=page.getByRole('region',{name:'Inventory before setup'})
    await setup.waitFor()
    assert.equal(await setup.getByRole('button',{name:'Move to wardrobe'}).count(),0)
    await shot('inventory-before-setup')
    if(mobile){
      await click('Buy Soul',setup);await click('Prepare purchase request');await settle('Buy Soul')
    }else{
      await click('Delist and continue setup',setup);await click('Cancel')
      assert.equal((await way()).price,12)
      await click('Delist and continue setup',setup);await click('Continue to wallet review');await settle('Delist Soul')
    }
    await click('Continue wardrobe setup');await click('Enable wardrobe and wear');await click('Continue to wallet review');await settle('Enable wardrobe and wear',2)
    await click('Open Wardrobe');await page.waitForURL('**/#/so/soul/SOUL-WAYFINDER/wardrobe/wallet')
    assert.equal(await walletTab.getAttribute('aria-pressed'),'true')
    const assertPortrait=async(selector,expected)=>page.waitForFunction(({selector,expected})=>document.querySelector(selector)?.toDataURL()===expected,{selector,expected})
    const hero='.asset-head .soul-portrait canvas'
    await assertPortrait(hero,preview)
    await page.locator(hero).scrollIntoViewIfNeeded();await shot('confirmed-portrait')
    await go('/so/mine/souls')
    await page.locator('.portfolio-row').filter({hasText:'SOUL-WAYFINDER'}).locator('canvas').waitFor()
    assert(await page.locator('.portfolio-row').filter({hasText:'SOUL-WAYFINDER'}).locator('canvas').evaluate(async(c,p)=>{
      for(let i=0;i<100;i++){if(c.toDataURL()===p)return true;await new Promise(r=>requestAnimationFrame(r))}return false
    },preview))
    await go('/so/soul/SOUL-WAYFINDER/wardrobe');await page.reload();await assertPortrait(hero,preview)
    assert.equal((await way()).equipment.body,mobile?'body-5':'body-1');assert.equal((await way()).original.body,'body-4')
    assert.equal((await way()).equipment.gear,mobile?'gear-5':'gear-0')
    await click('Styles');await click('Gear slot');await click('Try on Ember Crest Helm');await click('Wear and save');await click('Continue to wallet review');await settle('Wear and save')
    await go('/so/soul/SOUL-WAYFINDER/wardrobe');await page.reload();assert.equal((await way()).equipment.gear,'gear-2')
    assert.equal((await way()).owner,mobile?'buyer':'creator')
    await click('Gear slot');await click('Create Item for this slot')
    await page.getByRole('heading',{name:'Try on TINY Wayfinder'}).waitFor();assert.equal(await page.getByLabel('Target wardrobe Part').inputValue(),'gear')
    await go('/ac/items'); await shot('new-item');await click('Choose a character')
    await page.getByLabel('Character',{exact:true}).selectOption('SOUL-WAYFINDER')
    await click('Create Item for this slot');await page.getByRole('heading',{name:'Try on TINY Wayfinder'}).waitFor()
    await go('/ac/items');await click('Browse public slots');await click('Create Item for this slot')
    assert(await page.getByLabel('Target wardrobe Part').isDisabled())
    await go('/ac/player/MAKER-TINY/v1');await click('Start making');await click('Create Item for this slot')
    assert.equal(await page.getByLabel('Target wardrobe Part').inputValue(),'body')
    // Use the existing independent Gear instance, keeping the original Wayfinder layers.
    const item='ITEM-GEAR-C', host='SOUL-WAYFINDER', wardrobe='/so/soul/'+host+'/wardrobe'
    const itemState=async()=>(await ledger()).items.find(i=>i.id===item)
    await go('/so/item/'+item)
    if(mobile){await click('Buy Component');await click('Prepare purchase request');await settle('Buy Component')}
    else {await click('Delist');await click('Continue to wallet review');await settle('Delist Component')}
    await go(wardrobe);await click('Gear slot');await walletTab.click()
    const row=page.locator('[data-item-id="'+item+'"]')
    assert(await b('Move to wardrobe',row).isDisabled())
    await click('Adopt a public specification')
    await page.getByLabel('Public specification',{exact:true}).selectOption('/ac/slots/MAKER-TINY/v1/gear')
    await click('Confirm adoption')
    async function move(label,scope) {
      await click(label,scope)
      await click('Continue to wallet review',page.getByRole('dialog',{name:label}))
      await settle(label);await click('Open Wardrobe')
    }
    await click('Move to wardrobe',row);await click('Cancel',page.getByRole('dialog'))
    assert(!(await itemState()).wardrobeSoulId)
    await row.scrollIntoViewIfNeeded();await shot('wallet-items')
    const beforeStore=await page.locator(hero).evaluate(c=>c.toDataURL())
    await move('Move to wardrobe',row)
    await assertPortrait(hero,beforeStore)
    assert.equal((await itemState()).wardrobeSoulId,host);assert(!(await way()).equippedItems.gear)
    await row.scrollIntoViewIfNeeded();await shot('wardrobe-storage')
    await move('Return to wallet',row);assert(!(await itemState()).wardrobeSoulId)
    await move('Move to wardrobe',row)
    const wear=async()=>{await click('Try on',row);await click('Try on',page.getByRole('dialog'));await click('Wear and save');await click('Continue to wallet review');await settle('Wear and save')}
    await wear();assert.equal((await way()).equippedItems.gear,item)
    await go(wardrobe);await click('Gear slot')
    await page.waitForFunction(({hero,p})=>{const c=document.querySelector(hero);return c && c.getContext('2d').getImageData(10,10,1,1).data[3]>0 && c.toDataURL()!==p},{hero,p:beforeStore})
    const wornPortrait=await page.locator(hero).evaluate(c=>c.toDataURL())
    await click('Remove to wardrobe');await click('Continue to wallet review');await settle('Remove to wardrobe')
    assert.equal((await itemState()).wardrobeSoulId,host);assert(!(await way()).equippedItems.gear)
    await go(wardrobe);await page.getByRole('button',{name:/^Wardrobe storage/}).click();await wear()
    await go(wardrobe);await click('Gear slot')
    await move('Return to wallet',page.getByRole('region',{name:'Wearing in selected slot'}))
    await page.reload();assert(!(await itemState()).wardrobeSoulId);assert(!(await way()).equippedItems.gear)
    assert.equal(await walletTab.getAttribute('aria-pressed'),'true')
    await page.waitForFunction(({hero,wornPortrait})=>{const c=document.querySelector(hero);return c && c.getContext('2d').getImageData(10,10,1,1).data[3]>0 && c.toDataURL()!==wornPortrait},{hero,wornPortrait})
    await click('Styles');await click('Gear slot');await click('Try on '+gear)
    await click('Wear and save');await click('Continue to wallet review');await settle('Wear and save')
    await go(wardrobe);await assertPortrait(hero,preview)
    const screenshot=async(locator,name)=>{
      await locator.scrollIntoViewIfNeeded()
      await locator.screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-'+name+'.png',animations:'disabled'})
    }
    const compare=async(locator)=>{
      const handle=await locator.elementHandle()
      assert(handle)
      await page.waitForFunction(([c,target])=>c.toDataURL()===target,[handle,preview],{timeout:25000})
      return createHash('sha256').update(Buffer.from((await locator.evaluate(c=>c.toDataURL())).split(',')[1],'base64')).digest('hex')
    }
    const seller=mobile?'Market Buyer':'Maker Creator',buyer=mobile?'OC Owner':'Market Buyer'
    const sellerId=mobile?'buyer':'creator',buyerId=mobile?'player':'buyer',price=mobile?18:14
    const surfaces={seller:await compare(page.locator(hero))}
    await screenshot(board,'seller-outfit')
    const before=await way()
    const portfolio=page.locator('.portfolio-row').filter({hasText:host})
    await go('/so/mine/souls');await click('Sell',portfolio)
    const listingReview=page.getByRole('region',{name:'Soul listing summary'})
    const exclusion=(scope,title)=>scope.locator('.sale-inventory-section').filter({has:page.getByRole('heading',{name:title,exact:true})})
    assert.match(await exclusion(listingReview,'You keep in your wallet').innerText(),/Expedition Gear C/)
    await screenshot(listingReview,'seller-listing')
    await page.getByLabel('Listing price (demo USDC)').fill(String(price));await click('Continue to wallet review');await settle('List Soul')
    const currentRequest=async()=>(await ledger()).requests.find(r=>r.id===page.url().split('/').at(-1))
    const listed=await currentRequest()
    const snapshot=listed.payload.assetSnapshot
    assert(snapshot.returnedItems.some(i=>i.id===item))
    assert(![...snapshot.items,...snapshot.worn].some(i=>i.id===item))
    await role(buyer);await go('/so/market')
    const listing=page.locator('.tile').filter({has:page.getByRole('heading',{name:'TINY Wayfinder',exact:true})})
    await listing.locator('canvas').waitFor()
    surfaces.market=await compare(listing.locator('canvas'))
    await screenshot(listing,'buyer-market')
    if(await listing.evaluate(el=>el.tagName)==='A')await listing.click();else await listing.locator('a').first().click()
    await click('Buy Soul')
    const summary=page.getByRole('region',{name:'Soul purchase summary'})
    surfaces.purchase=await compare(summary.locator('.sale-hero canvas'))
    assert.match(await exclusion(summary,'Stays with the seller').innerText(),/Expedition Gear C/)
    await click('Prepare purchase request');await settle('Buy Soul')
    const purchased=await currentRequest()
    assert.deepEqual(purchased.results.assetSnapshot,snapshot)
    const receipt=page.getByRole('region',{name:'Soul purchase receipt'})
    await compare(receipt.locator('.sale-hero canvas'));await screenshot(receipt,'buyer-receipt')
    const after=await way()
    assert.equal(after.owner,buyerId);assert.equal(after.price,null);assert.equal(after.epoch,before.epoch+1)
    for(const field of ['equipment','equippedItems','equippedStyles','equippedTints'])assert.deepEqual(after[field],before[field])
    await go('/so/mine/souls');await portfolio.waitFor()
    surfaces.mine=await compare(portfolio.locator('canvas'));await screenshot(portfolio,'buyer-mine')
    await click('Manage',portfolio);await page.locator('.product-tabs').getByText('Wardrobe',{exact:true}).click()
    await page.reload()
    const figure=page.locator('.wardrobe-figure').first()
    surfaces.wardrobe=await compare(figure.locator('canvas'))
    await screenshot(board,'buyer-wardrobe')
    await page.getByRole('button',{name:/^Wardrobe storage/}).click()
    assert.equal(await row.count(),0)
    await walletTab.click();assert.equal(await row.count(),0)
    const finalItem=await itemState()
    assert.equal(finalItem.owner,sellerId);assert(!finalItem.wardrobeSoulId)
    assert(!(await ledger()).souls.some(s=>Object.values(s.equippedItems||{}).includes(item)))
    await role(seller);await go('/so/item/'+item)
    await page.getByText(seller+' · Wallet',{exact:true}).waitFor()
    await screenshot(page.locator('.asset-head'),'seller-wallet')
    assert.equal(new Set(Object.values(surfaces)).size,1)
    const report={origin,host,seller,buyer,price,list:listed.id,buy:purchased.id,styles:{body,hair,gear},surfaces,
      wardrobe:after.equipment,excludedItem:{id:item,owner:finalItem.owner,location:'wallet'},captured:new Date().toISOString()}
    await writeFile(out+'/'+(mobile?'mobile':'desktop')+'-readback.json',JSON.stringify(report,null,2))
    assert.deepEqual(errors,[])
    console.log(mobile?'Mobile buyer and blank Maker passed':'Desktop seller and character Maker passed')
    await context.unrouteAll({behavior:'wait'});await context.close()
  }
}finally{await browser.close()}
