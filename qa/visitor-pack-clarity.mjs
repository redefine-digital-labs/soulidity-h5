import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { initialState, upgradeState } from '../src/model.js'

const base = process.env.QA_URL || 'http://127.0.0.1:8912/'
const output = resolve(process.env.QA_EVIDENCE || 'docs/role-runs/01-visitor/ecosystem-v2/clarity/evidence')
await mkdir(output, { recursive:true })
const hash = value => createHash('sha256').update(value).digest('hex')
const report = { base, date:'2026-11-17', source:'5b86317', playerContinuation:'6b1eb3a · resultLinks only', fingerprints:{}, cases:[], screens:{}, errors:[] }
for (const file of ['app.js','theme.css','index.html']) {
  const response = await fetch(new URL(file,base))
  assert.equal(response.status,200)
  report.fingerprints[file] = hash(Buffer.from(await response.arrayBuffer()))
}
const browser = await chromium.launch({ channel:'chrome' })
report.chrome = browser.version()
const key = 'ac-so-journey-v1'
const offer = '/so/pack/PACK-ARCHIVE'
const button = (p,name) => p.getByRole('button',{name,exact:true}).first()
const see = (p,name) => p.getByText(name,{exact:typeof name === 'string'}).first().waitFor()
const wallet = p => p.locator('.wallet-button')
const state = p => p.evaluate(key => JSON.parse(localStorage.getItem(key)),key)
const raw = p => p.evaluate(key => localStorage.getItem(key),key)
const route = p => new URL(p.url()).hash.slice(1)
async function fresh(width,height) {
  const context = await browser.newContext({ viewport:{width,height},isMobile:width<500,hasTouch:width<500,colorScheme:'dark' })
  assert.deepEqual(await context.storageState(),{cookies:[],origins:[]})
  const p = await context.newPage()
  p.setDefaultTimeout(6500)
  p.on('pageerror', e => report.errors.push(e.message))
  return p
}
async function choose(p,name) {
  const before = route(p)
  await wallet(p).click()
  await p.getByRole('dialog',{name:'Demo wallet',exact:true}).getByRole('button',{name:new RegExp(name)}).click()
  await wallet(p).getByText(name === 'Disconnect' ? 'Connect demo wallet' : name,{exact:true}).waitFor()
  assert.equal(route(p),before)
}
async function shoot(p,name) {
  await p.evaluate(() => scrollTo(0,0))
  const data = await p.screenshot({path:resolve(output,name+'.jpg'),type:'jpeg',quality:86,animations:'disabled'})
  report.screens[name+'.jpg'] = {sha256:hash(data),viewport:p.viewportSize()}
}
async function approve(p,phases) {
  await p.waitForURL('**/#/request/**')
  const id = route(p).split('/').at(-1)
  for(let i=0;i<phases;i++) {
    await see(p,i+' of '+phases+' confirmed')
    await button(p,'Approve and continue').click()
  }
  await see(p,phases+' of '+phases+' confirmed')
  return (await state(p)).requests.find(request => request.id === id)
}
async function enter(p) {
  await p.goto(base+'#/so/market')
  await wallet(p).getByText('Connect demo wallet',{exact:true}).waitFor()
  await button(p,'Packs').click()
  await p.getByText('Archive Expedition Pack',{exact:true}).first().click()
  assert.equal(route(p),offer)
}
async function fixture(p,build) {
  const s = upgradeState(initialState())
  s.role = 'buyer'
  s.connected = true
  build(s)
  await p.evaluate(([key,s]) => localStorage.setItem(key,JSON.stringify(s)),[key,s])
  await p.reload()
}
const heldSoul = s => {
  s.souls[0].owner = 'buyer'
  return s.souls[0]
}
try {
  for (const [width,height] of [[1440,1000],[390,844],[320,720]]) {
    const p = await fresh(width,height)
    await enter(p)
    await shoot(p,'01-disconnected-'+width)
    const before = await raw(p)
    await p.locator('main').getByRole('button',{name:'Connect demo wallet',exact:true}).click()
    await p.keyboard.press('Escape')
    assert.equal(await raw(p),before)
    await choose(p,'Market Buyer')
    await see(p,'You do not hold any Souls yet. Create a compatible Soul or find one in Market.')
    assert.equal(await button(p,'Review Pack purchase').count(),0)
    await shoot(p,'02-no-soul-'+width)
    await button(p,'Find a compatible Soul').click()
    assert.equal(route(p),'/so/market/souls/PACK-ARCHIVE')
    assert.equal(await p.locator('.tiles .tile').count(),0)
    await button(p,'Back to Pack').click()
    if (width === 320) {
      const box = await button(p,'Create a compatible Soul').boundingBox()
      assert.ok(box.x >= 0 && box.x + box.width <= width)
      await p.context().close()
      continue
    }
    await button(p,'Create a compatible Soul').click()
    assert.equal(route(p),'/ac/player/MAKER-TINY/v1/PACK-ARCHIVE')
    await button(p,'Start making').click()
    await button(p,'Identity').click()
    await p.getByLabel('OC Name',{exact:true}).fill('Visitor Trailkeeper '+width)
    await button(p,'Export & Complete').click()
    await button(p,'Player Complete').click()
    const complete = await approve(p,2)
    const id = complete.results.soulId
    assert.equal(id,'SOUL-00102')
    const created = await state(p)
    assert.equal(created.souls.find(soul=>soul.id===id).packPasses?.['PACK-ARCHIVE'],undefined)
    assert.equal(created.balances.buyer,99.9)
    await shoot(p,'03-complete-'+width)
    await button(p,'Continue to Pack offer').click()
    assert.equal(route(p),offer+'/'+id)
    assert.equal(await p.getByLabel('Choose your Soul').inputValue(),id)
    await shoot(p,'04-target-'+width)
    await button(p,'Review Pack purchase').click()
    await see(p,'0 of 1 confirmed')
    const request = (await state(p)).requests[0]
    assert.equal(request.payload.soulId,id)
    assert.equal(request.phases[0].amount,4)
    await choose(p,'OC Owner')
    await see(p,'Switch to the preparing demo wallet')
    assert.doesNotMatch(await p.locator('main').innerText(),/Target Soul|Wallet balance|4.00 demo USDC/)
    await choose(p,'Market Buyer')
    await see(p,'0 of 1 confirmed')
    assert.equal((await state(p)).requests[0].id,request.id)
    await approve(p,1)
    await button(p,'Open Soul wardrobe').click()
    assert.equal(route(p),'/so/wardrobe/'+id+'/PACK-ARCHIVE')
    assert.ok((await state(p)).souls.find(soul=>soul.id===id).attachedPacks.includes('PACK-ARCHIVE'))
    await button(p,'Choose slot for this Style').click()
    const previewBefore = await raw(p)
    await button(p,'Archive Expedition Pack').click()
    assert.equal(await raw(p),previewBefore)
    await p.getByText('Unsaved preview',{exact:false}).first().waitFor()
    await shoot(p,'05-try-on-'+width)
    await button(p,'Replace selected').click()
    await p.waitForFunction(([key,id])=>JSON.parse(localStorage.getItem(key)).souls.find(soul=>soul.id===id).equipment.gear === 'PACK-ARCHIVE',[key,id])
    await p.reload()
    const saved = await state(p)
    const soul = saved.souls.find(soul=>soul.id===id)
    assert.equal(soul.equipment.gear,'PACK-ARCHIVE')
    assert.equal(soul.packPasses['PACK-ARCHIVE'].soulId,id)
    assert.equal(saved.balances.buyer,95.88)
    await shoot(p,'06-saved-'+width)
    report.cases.push({width,journey:'Market → Pack → create → Complete → original Pack → separate purchase → available Pack styles → try-on → save → refresh',soul:id,complete:complete.id,purchase:request.id,pass:soul.packPasses['PACK-ARCHIVE'].id,balance:saved.balances.buyer,revision:soul.revision})
    await p.context().close()
  }
  const p = await fresh(1440,1000)
  await enter(p)
  const scenarios = [
    ['version',s=>{heldSoul(s).makerVersion=2},/This Soul uses a different Maker release/,'Create a compatible Soul'],
    ['wardrobe',s=>{const soul=heldSoul(s);soul.equipment=null;soul.original=null},/This Soul has no enabled wardrobe/,'Set up wardrobe'],
    ['listed',s=>{heldSoul(s).price=8},/This Soul is listed for sale/,'Manage listing'],
    ['holder',()=>{},/This Soul belongs to another wallet/,'Switch wallet'],
    ['parts',s=>{const soul=heldSoul(s);soul.wardrobeDefinition.parts=soul.wardrobeDefinition.parts.map(p=>({...p,wardrobeMode:'FIXED'}))},/wardrobe does not support this Pack’s Parts/,'Find a compatible Soul'],
  ]
  for(const [name,build,message,next] of scenarios) {
    await fixture(p,build)
    if(name==='holder') await p.goto(base+'#'+offer+'/SOUL-DEMO-TINY')
    else await p.getByLabel('Choose your Soul').selectOption('SOUL-DEMO-TINY')
    await see(p,message)
    assert.equal(await button(p,'Review Pack purchase').count(),0)
    const before = await state(p)
    assert.equal(before.requests.length,0)
    await shoot(p,'07-'+name)
    await button(p,next).click()
    if(name==='holder') {
      await p.getByRole('dialog',{name:'Demo wallet',exact:true}).waitFor()
      await p.keyboard.press('Escape')
    }
    if(name==='listed') assert.equal(route(p),'/so/soul/SOUL-DEMO-TINY/listing')
    if(name==='wardrobe') assert.equal(route(p),'/so/wardrobe-setup/SOUL-DEMO-TINY')
    await p.goto(base+'#'+offer)
    report.cases.push({fixture:name,next,noPurchase:true})
  }
  const mobile = await fresh(390,844)
  await enter(mobile)
  for(const [name,build,message,next] of scenarios) {
    await fixture(mobile,build)
    if(name === 'holder') await mobile.goto(base+'#'+offer+'/SOUL-DEMO-TINY')
    else await mobile.getByLabel('Choose your Soul').selectOption('SOUL-DEMO-TINY')
    await see(mobile,message)
    assert.equal(await button(mobile,'Review Pack purchase').count(),0)
    await button(mobile,next).scrollIntoViewIfNeeded()
    const bounds = await button(mobile,next).boundingBox()
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390)
    assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth),390)
    await shoot(mobile,'07-'+name+'-390')
  }
  await mobile.context().close()
  await fixture(p,s=>{
    const soul=heldSoul(s)
    const other=structuredClone(soul)
    other.id='SOUL-OTHER'
    other.name='Other compatible Soul'
    s.souls.push(other)
    soul.packPasses={'PACK-ARCHIVE':{id:'PASS-FIXTURE',packId:'PACK-ARCHIVE',soulId:soul.id}}
  })
  await p.getByLabel('Choose your Soul').selectOption('SOUL-DEMO-TINY')
  await see(p,'This Soul already owns this Pack. Use it in its wardrobe.')
  await p.getByLabel('Choose your Soul').selectOption('SOUL-OTHER')
  assert.equal(await button(p,'Use Pack in wardrobe').count(),0)
  await button(p,'Review Pack purchase').waitFor()
  await shoot(p,'08-separate-souls')
  for(const kind of ['FREE','INCLUDED_WITH_MAKER']) {
    await p.goto(base+'#'+offer)
    await fixture(p,s=>{s.packs[0].accessKind=kind;s.packs[0].price=0})
    if(kind==='FREE') {
      await button(p,'Claim free Pack').click()
      const claim=await approve(p,1)
      assert.equal(claim.phases[0].amount,0)
      assert.equal(claim.payload.soulId,undefined)
    }else{
      await see(p,/This Pack is included with access to this Maker release/)
      assert.equal(await button(p,'Claim free Pack').count(),0)
      await button(p,'Open compatible Player').waitFor()
    }
    report.cases.push({kind,walletAccess:true})
  }
  await p.context().close()
  const a = await fresh(1440,1000)
  await enter(a)
  await fixture(a,s=>{const soul=s.souls[0];soul.price=8;soul.marketRev=1})
  await button(a,'Find a compatible Soul').click()
  assert.equal(route(a),'/so/market/souls/PACK-ARCHIVE')
  await a.getByText('TINY Starfarer',{exact:true}).first().click()
  assert.equal(route(a),'/so/soul/SOUL-DEMO-TINY/pack/PACK-ARCHIVE')
  await button(a,'Buy Soul').click()
  await button(a,'Prepare purchase request').click()
  const sale = await approve(a,1)
  await button(a,'Continue to Pack offer').click()
  assert.equal(route(a),offer+'/SOUL-DEMO-TINY')
  await shoot(a,'09-received-soul')
  assert.equal(await a.getByLabel('Choose your Soul').inputValue(),'SOUL-DEMO-TINY')
  report.cases.push({acquisition:sale.id,target:sale.results.assetId,continuation:route(a),fixture:'OC Owner Starfarer listed at 8'})
  await a.context().close()
  assert.deepEqual(report.errors,[])
} finally {
  await writeFile(resolve(output,'results.json'),JSON.stringify(report,null,2)+'\n')
  await browser.close()
}
console.log(JSON.stringify({cases:report.cases.length,screens:Object.keys(report.screens).length,app:report.fingerprints['app.js']}))
