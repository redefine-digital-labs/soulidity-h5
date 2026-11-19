import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium} from 'playwright'
import {initialState,newSoul,STORAGE_KEY} from '../src/model.js'

const [origin='http://127.0.0.1:8987/',out='/tmp/wardrobe-source-policy']=process.argv.slice(2)
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try{
  for(const mobile of (process.argv[4]==='mobile' ? [true] : [false,true])){
    const device=mobile?'mobile':'desktop'
    const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:960}})
    const token=process.env.SITE_QA_BEARER
    if(token){
      assert.equal(new URL(origin).origin,'https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site')
      await context.route(new URL(origin).origin+'/**',async route=>{
        try{
          const response=await route.fetch({headers:{...route.request().headers(),'OAI-Sites-Authorization':'Bearer '+token},maxRedirects:0,timeout:25000})
          try{await route.fulfill({response})}finally{await response.dispose()}
        }catch{await route.abort().catch(()=>{})}
      })
    }
    // Two published definitions allow testing an older fixed version against its slotted successor.
    const seed=initialState(),m=structuredClone(seed.makers[0])
    m.id='MAKER-VERSION-CHECK';m.draft.id=m.id
    const v1=m.versions[0],v2={...structuredClone(v1),number:2}
    for(const v of [v1,v2])v.data.id=m.id
    v1.data.name='Archive · fixed edition';v1.data.composable=false
    v1.data.parts.forEach(p=>{p.wardrobeMode='FIXED'})
    v2.data.name='Archive · wardrobe edition'
    m.versions.push(v2);m.draft=structuredClone(v2.data);seed.makers.push(m)
    const legacy=newSoul('SOUL-LEGACY-BOUND',{origin:'Animacraft',name:'Archive legacy',cover:seed.souls[0].cover,makerId:m.id,makerVersion:2},'creator')
    seed.souls.push(legacy)
    seed.souls.push({...structuredClone(legacy),id:'SOUL-UNVERIFIED',makerVersion:99})
    const page=await context.newPage(),errors=[]
    page.setDefaultTimeout(25000)
    page.on('pageerror',e=>errors.push(e.message))
    await page.addInitScript(({seed,key})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(seed))},{seed,key:STORAGE_KEY})
    const go=route=>page.goto(origin+'#'+route,{waitUntil:'domcontentloaded'})
    const button=name=>page.getByRole('button',{name,exact:true}).first()
    const click=name=>button(name).click()
    const ledger=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),STORAGE_KEY)
    const shot=async(label,locator)=>{await locator.scrollIntoViewIfNeeded();await locator.screenshot({path:out+'/'+device+'-'+label+'.png'})}
    const role=async name=>{await page.locator('.wallet-button').click();await page.getByRole('dialog').getByRole('button',{name:new RegExp(name)}).click()}
    const settle=async(label,total)=>{await page.waitForURL('**/#/request/**');for(let i=0;i<total;i++)await click('Approve and continue');await page.getByRole('heading',{name:label+' · Success',exact:true}).waitFor()}
    async function mint(version){
      await go('/ac/player/'+m.id+'/v'+version)
      await click('Start making');await click('Export & Complete');await click('Player Complete')
      await settle('Player Complete',2)
      return (await ledger()).requests.find(r=>r.id===page.url().split('/').at(-1)).results.soulId
    }
    const fixed=await mint(1),slotted=await mint(2)
    await go('/so/soul/'+fixed+'/wardrobe')
    const fixedText=page.getByText(/V1 declares no equipment slots/).last()
    await fixedText.waitFor();await shot('fixed-soul',page.locator('section.panel').filter({has:page.getByRole('heading',{name:'Wardrobe & equipment'})}).first())
    await go('/so/wardrobe-setup/'+fixed);await fixedText.waitFor()
    assert.equal(await button('Review wardrobe setup').count(),0)
    await click('Create a new Soul in Animacraft');await page.waitForURL('**/#/ac/studio')
    await go('/so/soul/'+fixed+'/sell')
    const listing=page.getByRole('dialog')
    await listing.getByText(/V1 declares no equipment slots/).waitFor()
    await page.getByLabel('Listing price (demo USDC)').fill('9');await click('Continue to wallet review');await settle('List Soul',1)
    await role('Market Buyer');await go('/so/soul/'+fixed)
    await click('Buy Soul');await page.getByRole('dialog').getByText(/V1 declares no equipment slots/).waitFor()
    await click('Prepare purchase request');await settle('Buy Soul',1)
    await go('/so/wardrobe/'+fixed);await fixedText.waitFor()
    const sold=(await ledger()).souls.find(s=>s.id===fixed)
    assert.equal(sold.owner,'buyer');assert.equal(sold.original,null);assert.equal(sold.makerVersion,1)
    await role('Maker Creator');await go('/so/soul/'+slotted+'/wardrobe');await page.locator('.equipment-board').waitFor()
    assert.equal(await button('Add equipment slot').count(),0)
    const allowed=(await ledger()).souls.find(s=>s.id===slotted)
    assert.equal(allowed.makerVersion,2);assert(allowed.original);assert.equal(allowed.makerId,m.id)
    await go('/so/wardrobe-setup/'+legacy.id);await click('Review declared slots');await settle('Enable declared slots',1)
    const restored=(await ledger()).souls.find(s=>s.id===legacy.id)
    assert.equal(restored.makerId,m.id);assert.equal(restored.makerVersion,2);assert(restored.original)
    await go('/so/wardrobe-setup/SOUL-UNVERIFIED');await page.getByText(/No verified slot declaration/).waitFor()
    await go('/so/soul/SOUL-WAYFINDER/wardrobe')
    if(mobile)await role('Market Buyer')
    const notice=page.getByText(/Direct upload · The current holder/)
    await notice.waitFor()
    if(mobile){await click('Buy Soul');await click('Prepare purchase request');await settle('Buy Soul',1)}
    else{await click('Delist and continue setup');await click('Continue to wallet review');await settle('Delist Soul',1)}
    await go('/so/wardrobe-setup/SOUL-WAYFINDER')
    await click('Review wardrobe setup');await click('Create Soul equipment');await settle('Set up wardrobe',2)
    await click('Open Wardrobe');await page.locator('.equipment-board').waitFor()
    const way=(await ledger()).souls.find(s=>s.id==='SOUL-WAYFINDER')
    assert.equal(way.owner,mobile?'buyer':'creator');assert.equal(way.wardrobeSource,'Uploaded layers')
    assert(way.original);assert.equal(way.ocId,'OC-WAYFINDER')
    await page.waitForFunction(()=>{
      const painting=document.querySelector('.equipment-board canvas')
      return painting?.width===800 && painting.getContext('2d').getImageData(400,400,1,1).data[3]===255
    })
    await shot('uploaded-soul',page.locator('.equipment-board'));assert.deepEqual(errors,[])
    await writeFile(out+'/'+device+'.json',JSON.stringify({origin,device,fixed,slotted,soldTo:sold.owner,boundV1:sold.makerVersion,boundV2:allowed.makerVersion,restored:restored.id,missingVersion:'blocked',uploaded:way.id,uploadedOwner:way.owner},null,2))
    console.log(device+' passed')
    await context.unrouteAll({behavior:'ignoreErrors'});await context.close()
  }
}finally{await browser.close()}
