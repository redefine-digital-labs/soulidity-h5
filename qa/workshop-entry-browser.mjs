import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'
const origin=process.argv[2] || 'http://127.0.0.1:8979/'
const out=process.argv[3] || '/tmp/wardrobe-workshop-entry'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try {
  for (const mobile of [false,true]) {
    const context=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:960}})
    const page=await context.newPage()
    page.setDefaultTimeout(5000)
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
    const initialPixels=await canvas.evaluate(c=>c.toDataURL())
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
    await click('Try on Crimson Visor');await click('Body slot');await click('Try on Chrome Paladin')
    await page.waitForFunction(old=>document.querySelector('.equipment-board canvas').toDataURL()!==old,initialPixels)
    assert.equal((await way()).price,12);assert(!(await way()).original)
    await board.screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-try-on.jpg',type:'jpeg',quality:87})
    if(mobile){
      await click('Buy Soul',board);await click('Prepare purchase request');await settle('Buy Soul')
    }else{
      await click('Delist and continue setup',board);await click('Cancel')
      assert.equal((await way()).price,12)
      await click('Delist and continue setup',board);await click('Continue to wallet review');await settle('Delist Soul')
    }
    await click('Continue wardrobe setup');await click('Enable wardrobe and wear');await click('Continue to wallet review');await settle('Enable wardrobe and wear',2)
    await click('Open Wardrobe');await page.waitForURL('**/#/so/soul/SOUL-WAYFINDER/wardrobe')
    assert.equal((await way()).equipment.body,'body-1');assert.equal((await way()).original.body,'body-4')
    assert.equal((await way()).equipment.gear,'gear-0')
    await click('Gear slot');await click('Try on Ember Crest Helm');await click('Wear and save');await click('Continue to wallet review');await settle('Wear and save')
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
    assert.deepEqual(errors,[])
    console.log(mobile?'Mobile buyer and blank Maker passed':'Desktop seller and character Maker passed')
    await context.close()
  }
}finally{await browser.close()}
