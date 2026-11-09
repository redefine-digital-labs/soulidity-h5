import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { initialState } from '../src/model.js'

const round = Number(process.env.AUDIT_ROUND || 2)
const first = round === 1
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:8751/'
const build = await (await fetch(origin + 'app.js')).arrayBuffer()
const fingerprint = Buffer.from(await crypto.subtle.digest('SHA-256',build)).toString('hex')
const b = await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const soul = 'SOUL-DEMO-TINY', maker = 'MAKER-TINY', pack = 'PACK-AUDIT-V1', product = 'PRODUCT-AUDIT-V1', item = 'ITEM-AUDIT-V1'
const png = './assets/layers/gear-c.png'
const checks=[], pageErrors=[]
let ctx,p
const btn = name => p.getByRole('button',{name,exact:true})
const click = name => btn(name).first().click()
const go = path => p.goto(origin + '#' + path)
const field = name => p.getByLabel(name,{exact:true}).first()
const select = (name,value) => name === 'Equipment slot' && round >= 4
  ? p.locator('[data-slot="' + value + '"]').click() : field(name).selectOption(value)
const fill = (name,value) => field(name).fill(value)
const see = text => p.getByText(text,{exact:typeof text==='string'}).first().waitFor({state:'visible'})
const req = () => p.url().split('/').at(-1)
const db = () => p.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const role = async label => {
  await p.locator('.wallet-button').click()
  await p.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(label)}).click()
}
async function open(actor='player', width=1440, alter=()=>{}) {
  await ctx?.close()
  const s=initialState()
  s.role=actor
  s.packs.push({id:pack,makerId:maker,makerVersion:1,creator:'creator',name:'Audit paid Pack',description:'V1 only',status:'Published',
    accessKind:'PAID',price:5,offerRev:1,slots:['gear'],styles:[{id:'g',slot:'gear',label:'Audit Pack gear',asset:png}]})
  const styles=[{id:'default',name:'Audit amber',asset:png}]
  s.products.push({id:product,makerId:maker,makerVersion:1,type:'External Item',slot:'gear',author:'buyer',controller:'buyer',
    name:'Audit external definition',admission:'Open',status:'Active',revision:1,issued:1,styles})
  s.items.push({id:item,productId:product,makerId:maker,makerVersion:1,type:'External Item',slot:'gear',owner:'player',
    creator:'buyer',name:'Audit external item',price:null,marketRev:0,styles,cover:png,swatches:[]})
  alter(s)
  ctx=await b.newContext({viewport:{width,height:960}})
  p=await ctx.newPage()
  p.setDefaultTimeout(5500)
  p.on('pageerror',e=>pageErrors.push(e.message))
  await p.addInitScript(state=>{
    if (!localStorage.getItem('ac-so-journey-v1')) localStorage.setItem('ac-so-journey-v1',JSON.stringify(state))
  },s)
}
async function step(count=1) { for(let i=0;i<count;i++) await click('Approve and continue') }
const success = title => p.getByRole('heading',{name:title+' · Success',exact:true}).waitFor()
async function settle(title,count=1) { await step(count); await success(title) }
async function apply() { await click('Review & apply look'); await click('Review equipment request'); await settle('Apply equipment') }
async function equipExternal() {
  await go('/so/wardrobe/'+soul)
  await select('Equipment slot','gear')
  await p.locator('.inline-item').filter({hasText:'Audit external item'}).getByRole('button',{name:'Select Style'}).click()
  await select('Style','default')
  await select('Color','original')
  await click('Try component')
  await apply()
}
async function saveLook(name) {
  await click('Unlock private loadouts')
  await fill('Loadout name',name)
  await click('Save current loadout')
  await settle('Save current loadout',2)
}
async function listSoul() {
  await go('/so/soul/'+soul)
  await click('List Soul')
  await click('Continue to wallet review')
}
async function buySoul() {
  await go('/so/soul/'+soul)
  await click('Buy Soul'); await click('Prepare purchase request'); await settle('Buy Soul')
}
async function record(name,fn) {
  try { const detail=await fn(); checks.push({name,passed:true,...detail}); console.log('PASS',name,detail) }
  catch(e){ checks.push({name,passed:false,error:e.message,url:p?.url()}); console.error('FAIL',name,e.message); await p?.screenshot({path:'qa/screens/conflict-'+round+'-fail-'+checks.length+'.png'}).catch(()=>{}) }
}
await mkdir('qa/screens',{recursive:true})
try {
  await record('A · Paid Pack seller, cancellation and new Soul owner',async()=>{
    await open()
    await go('/so/pack/'+pack)
    await click('Review Pack purchase'); await settle('Purchase Pack access')
    await go('/so/wardrobe/'+soul+'/'+pack)
    await click('Attach Pack definition'); await settle('Attach Pack definition')
    await click('Return to original page')
    await click('Choose slot for this Style')
    await click('Audit Pack gear'); await apply()
    await click('Return to original page')
    await saveLook('Seller audit look')
    const before=(await db()).souls[0]
    const original=before.cover
    await listSoul(); await click('Cancel review'); await go('/so/wardrobe/'+soul)
    assert.equal((await db()).souls[0].equipment.gear,pack+'/g')
    await go('/so/soul/'+soul); await click('Resume market request'); await click('Resume original request'); await settle('List Soul')
    await go('/so/soul/'+soul)
    await click('Delist'); await click('Continue to wallet review'); await settle('Delist Soul')
    assert.equal((await db()).souls[0].equipment.gear,'none')
    await listSoul(); await settle('List Soul')
    await role('Market Buyer'); await buySoul()
    const state=await db(), after=state.souls[0]
    assert.equal(after.id,soul); assert.equal(after.ocId,before.ocId); assert.equal(after.cover,original); assert.equal(after.makerVersion,1)
    assert.equal(after.owner,'buyer'); assert.equal(after.equipment.gear,'none')
    assert.equal(after.equipment.face,'default'); assert.deepEqual(after.attachedPacks,[]); assert.equal(after.loadouts.length,0)
    assert(state.entitlements['player/'+pack]); assert(!state.entitlements['buyer/'+pack]); assert(!state.packUsage[pack])
    await go('/so/wardrobe/'+soul+'/'+pack); await p.reload(); await click('Open Pack offer')
    await btn('Review Pack purchase').waitFor()
    await role('OC Owner'); await p.reload(); await see('Access held')
    await go('/so/wardrobe/'+soul); await btn('Switch demo wallet').waitFor()
    if(!first){
      await go('/so/soul/'+soul+'/wardrobe'); await see(/Current owner/); await btn('Open Wardrobe').waitFor({state:'hidden'})
    }
    return {sellerPass:state.entitlements['player/'+pack].id,buyerPass:false,epoch:after.epoch,wardrobe:true}
  })
  await record('B · Publish Maker V2, old Soul and paid pinned V1 Player',async()=>{
    await open('creator',1440,s=>{
      s.makers[0].draft.accessFee=2
      s.makers[0].versions[0].data.accessFee=2
      s.entitlements['player/'+maker+'/1']=true
    })
    if(round >= 4) { await go('/ac/player/'+maker+'/v1'); await click('Start making') }
    await go('/ac/maker/'+maker+'/composable')
    await p.getByRole('group',{name:'Behavior for Gear'}).getByRole('button',{name:'Fixed in base',exact:true}).click()
    await click('Publish'); await click('Continue to publish'); await settle('Publish Maker',2)
    if(round >= 4) { await click('Open in Player'); assert(p.url().endsWith('/v2')); await click('Close') }
    await role('OC Owner'); await go('/so/wardrobe/'+soul)
    await select('Equipment slot','gear'); await click('Phantom Scope B'); await apply()
    await go('/so/wardrobe/'+soul); await p.reload()
    assert.equal((await db()).souls[0].makerVersion,1)
    await see('Current · Archive Courier A')
    await select('Equipment slot','gear'); await see('Current · Phantom Scope B')
    await role('Market Buyer'); await go('/ac/player/'+maker+'/v1')
    await click('Get Maker access'); await settle('Maker access')
    await click('Return to original page'); await p.reload()
    assert((await db()).entitlements['buyer/'+maker+'/1'])
    const usable=await btn('Start making').isVisible()
    assert.equal(usable,!first)
    if(usable) await click('Start making')
    await go('/ac/player/'+maker+'/v2')
    await btn('Get Maker access').waitFor()
    return {oldGear:(await db()).souls[0].equipment.gear,oldVersion:1,latestVersion:2,pinnedAccessUsable:usable,defect:first}
  })
  await record('C · External revocation, existing layer, holder removal and reapply',async()=>{
    await open()
    await equipExternal()
    await click('Return to original page')
    await saveLook('Revoked audit look')
    await role('Maker Creator'); await go('/ac/product/'+product)
    await click('Review revocation'); await click('Continue to wallet review'); await settle('Revoke Product admission')
    await click('Open Item Product')
    const readmit=await btn('Review open admission').count()>0
    assert.equal(readmit,first)
    await role('OC Owner'); await go('/so/wardrobe/'+soul); await p.reload()
    await select('Equipment slot','gear')
    await see(/Current · Audit external item/)
    assert.equal((await db()).souls[0].equippedItems.gear,item)
    assert(await p.locator('.inline-item').filter({hasText:'Audit external item'}).getByRole('button',{name:'Select Style'}).isDisabled())
    await select('Equipment slot','body'); await click('Arctic Vanguard B'); await apply()
    assert.equal((await db()).souls[0].equippedItems.gear,item)
    await click('Return to original page'); await select('Equipment slot','gear'); await click('Unequip Gear')
    if(round <= 3) { await apply(); await click('Return to original page') }
    await click('Unlock private loadouts'); await click('View'); await click('Apply to Soul')
    if(first) {
      await click('Review equipment request'); await step(); await see('Confirmed failure')
    } else {
      await see(/External Product admission was revoked/)
      assert(await btn('Review equipment request').isDisabled())
      await click('Close')
    }
    assert.equal((await db()).items.find(i=>i.id===item).owner,'player')
    assert.equal((await db()).souls[0].equippedItems.gear,undefined)
    if(!first){
      await go('/so/item/'+item)
      await click('List Component'); await click('Continue to wallet review'); await settle('List Component')
      await role('Market Buyer'); await go('/so/item/'+item); await click('Buy Component')
      await see(/admission was revoked/i); await click('Prepare purchase request'); await settle('Buy Component')
      assert.equal((await db()).items.find(i=>i.id===item).owner,'buyer')
    }
    return {retainedUntilRemoval:true,canReadmitSameProduct:readmit,blockedReapply:true,walletCustody:true,defect:first}
  })
  await record('D · Soul listing quote and later changed equipment revision',async()=>{
    await open()
    await listSoul(); const listing=req()
    await go('/so/wardrobe/'+soul); await select('Equipment slot','gear'); await click('Phantom Scope B'); await apply()
    await go('/request/'+listing); await step()
    const row=(await db()).requests.find(x=>x.id===listing)
    assert.equal(row.status,first?'complete':'failed')
    if(!first) {
      await see(/Equipment changed since this listing review/)
      assert.equal((await db()).souls[0].equipment.gear,'b')
      assert.equal((await db()).souls[0].price,null)
      await click('Refresh listing review'); await click('List Soul'); await click('Continue to wallet review'); await settle('List Soul')
    }
    return {staleQuoteWasAccepted:row.status==='complete',defect:first}
  })
  await record('E · Paused External Product and new selection',async()=>{
    await open('buyer')
    await go('/ac/product/'+product)
    await click('Pause issuance'); await click('Continue to wallet review'); await settle('Pause Product issuance')
    await role('OC Owner'); await go('/so/wardrobe/'+soul); await select('Equipment slot','gear')
    const selectStyle=p.locator('.inline-item').filter({hasText:'Audit external item'}).getByRole('button',{name:'Select Style'})
    assert.equal(await selectStyle.isEnabled(),first)
    if(!first) await see(/External Product is paused/i)
    return {newPlacementWasOffered:await selectStyle.isEnabled(),defect:first}
  })
  await record('F · Existing Creator Parts and Soulidity navigation on desktop and phone',async()=>{
    await open('creator')
    await go('/ac/maker/'+maker)
    const native=await p.locator('[data-part-list]').count()>0
    assert.equal(native,!first)
    if(native) {
      await p.locator('[data-part-list] [data-action="select-part"][data-part-id="gear"]').click()
      await p.locator('[data-part-list] [data-action="toggle-part-preview"][data-part-id="gear"]').click()
      assert.equal(await p.locator('[data-part-list] [data-action="toggle-part-preview"][data-part-id="gear"]').getAttribute('aria-pressed'),'false')
      await p.screenshot({path:'qa/screens/conflict-native-parts.png'})
    }
    await go('/so/soul/'+soul)
    const nav=await p.locator('header nav').first().evaluate(el=>[...el.children].map(n=>n.textContent.trim()))
    assert.deepEqual(nav,first?['Market','Community','+ New','Docs','My Souls']:['Market','Community','My Souls','+ New','Docs'])
    assert.equal(await btn('Wardrobe').count(),first?0:1)
    if(!first) {
      await btn('View Wardrobe status').waitFor()
      await click('Wardrobe'); await btn('Switch demo wallet').waitFor()
      await role('OC Owner'); await click('Open Wardrobe')
      assert(p.url().endsWith('/so/wardrobe/'+soul))
      await p.setViewportSize({width:360,height:840})
      await go('/so/soul/'+soul)
      await click('Open menu')
      const mobile=await p.locator('header a:visible').allTextContents()
      assert(mobile.indexOf('My Souls')<mobile.indexOf('Docs'))
      await click('Close menu')
      await click('Wardrobe'); await btn('Open Wardrobe').waitFor()
      await p.getByRole('heading',{name:'Wardrobe & equipment',exact:true}).scrollIntoViewIfNeeded()
      await p.locator('.toast').waitFor({state:'hidden'})
      await p.screenshot({path:'qa/screens/conflict-mobile-wardrobe.png'})
    }
    return {nativePartList:native,nav,wardrobeTab:!first,defect:first}
  })
} finally {
  await b.close()
  await writeFile('qa/conflict-round-'+round+'.json',JSON.stringify({round,target:origin,appSha256:fingerprint,checkedAt:new Date().toISOString(),checks,pageErrors},null,2)+'\n')
  if(checks.some(c=>!c.passed)||pageErrors.length)process.exitCode=1
}
