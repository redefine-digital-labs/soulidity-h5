// Adapted from role 06 replay.mjs at 17e7ff9. Run against two isolated demo origins.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir,writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const { chromium }=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const origin=process.env.C03_HISTORICAL_URL
const candidate=process.env.C03_COMPARISON_URL
const out=resolve(process.env.C03_OUTPUT)
async function fingerprint(base, expected) {
  const fingerprints={}
  for(const [file,digest] of Object.entries(expected)) {
    const response=await fetch(base+file)
    assert.equal(response.status,200)
    const sha=createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
    assert.equal(sha,digest,file)
    fingerprints[file]=sha
  }
  return fingerprints
}
const fingerprints={
  historical:await fingerprint(origin,{'app.js':'7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca'}),
  candidate:await fingerprint(candidate,{'app.js':process.env.C03_COMPARISON_APP_SHA}),
}
await mkdir(out,{recursive:true})
const asset='assets/wardrobe-demo/signal-teal.png'
const oldResponse=await fetch(origin+asset)
const newResponse=await fetch(candidate+asset)
assert.equal(oldResponse.status,200)
assert.equal(newResponse.status,200)
const art=await oldResponse.arrayBuffer()
assert.deepEqual(Buffer.from(art),Buffer.from(await newResponse.arrayBuffer()))
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const ctx=await browser.newContext({viewport:{width:1440,height:970}})
const p=await ctx.newPage()
p.setDefaultTimeout(6500)
const errors=[],results={}
p.on('pageerror',e=>errors.push(e.message))
p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
const go=route=>p.goto(origin+'#'+route)
const hash=()=>new URL(p.url()).hash.slice(1)
const id=()=>hash().split('/').at(-1)
const button=(name,scope=p)=>scope.getByRole('button',{name,exact:true})
const click=(name,scope)=>button(name,scope).click()
const dialog=name=>p.getByRole('dialog',{name,exact:true})
const see=(name,scope=p)=>scope.getByText(name,{exact:true}).first().waitFor()
const title=name=>p.getByRole('heading',{name,exact:true})
const label=name=>p.getByLabel(name,{exact:true})
const choose=(name,value)=>label(name).selectOption(value)
const set=(name,value)=>label(name).fill(value)
const db=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const row=(name,scope=p)=>scope.locator('dl.meta > div').filter({has:p.getByText(name,{exact:true})}).locator('dd').first()
const value=async (name,scope=p)=>{await row(name,scope).waitFor();return (await row(name,scope).textContent()).trim()}
const eq=async (name,expected,scope)=>assert.equal(await value(name,scope),String(expected),name)
const wallet=()=>p.locator('.wallet-button').textContent()
async function role(name) {
  await p.locator('.wallet-button').click()
  await dialog('Demo wallet').getByRole('button',{name:new RegExp(name)}).click()
  assert.equal(await wallet(),name)
}
async function shot(name,focus) {
  if(focus) await focus.scrollIntoViewIfNeeded()
  else await p.evaluate(()=>window.scrollTo(0,0))
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))})
  await p.screenshot({path:out+'/'+name+'.jpg',type:'jpeg',quality:87,animations:'disabled'})
  console.log(name,hash())
}
const approve=()=>click('Approve and continue')
const studio=(v=1)=>'/ac/items/MAKER-TINY/v'+v
const product=id=>'/ac/product/'+id
const wardrobe='/so/wardrobe/SOUL-DEMO-TINY'
const save=(key,value)=>{results[key]=value;console.log('CHECK',key,JSON.stringify(value))}
async function upload(name,bytes=art,file='signal-teal.png') {
  await set('New Product style label',name)
  await label('Upload Component PNG').setInputFiles({name:file,mimeType:'image/png',buffer:Buffer.from(bytes)})
}
async function publish({type='External Item',name,v=1,part='gear',style='Teal signal',picture}) {
  await go(studio(v))
  await eq('Source','MAKER-TINY · V'+v)
  await choose('Product type',type)
  await choose('Target wardrobe Part',part)
  await upload(style)
  await see(style)
  await set('Product name',name)
  await p.reload()
  assert.equal(await label('Product name').inputValue(),name)
  await click('Review Item Product')
  const modal=dialog('Review Item Product')
  await eq('Maker release','MAKER-TINY · V'+v,modal)
  await eq('Part',part[0].toUpperCase()+part.slice(1),modal)
  await eq('Issue result','Product definition only',modal)
  if(picture) await shot(picture)
  await click('Prepare storage and publication',modal)
  const request=id()
  const phases=['Register and store the PNG sources','Certify the stored PNG styles','Publish Product definition']
  for(const phase of phases){await eq('Current phase',phase);await approve()}
  await title('Publish Item Product · Success').waitFor()
  const pid=await value('Item Product')
  await click('Open Item Product')
  await eq('Issued wallet Items',0)
  await eq('Product controller',await wallet())
  return {pid,request,phases}
}
async function prepareIssue(pid,receiver,v=1,part='gear') {
  await choose('Recipient demo wallet',{label:receiver})
  await click('Review issuance')
  const m=dialog('Issue owned Item')
  await eq('Recipient',receiver,m)
  await click('Continue to wallet review',m)
  await eq('Item Product',pid)
  await eq('Recipient',receiver)
  await eq('Maker release','MAKER-TINY · V'+v)
  await eq('Target Part',part)
  await eq('Fee / payment','0.04 demo USDC')
  return id()
}
async function settle(pid,receiver,query=false) {
  if(query) await click('Query original transaction')
  else await approve()
  await title('Issue owned Item · Success').waitFor()
  await eq('Item Product',pid)
  await eq('Issued to',receiver)
  const iid=await value('Delivered asset')
  assert(iid.startsWith('ITEM-') && iid!==pid)
  return iid
}
async function mutate(buttonName,action) {
  await click(buttonName)
  await click('Continue to wallet review',dialog(action))
  const request=id()
  await approve()
  await title(action+' · Success').waitFor()
  await click('Open Item Product')
  return request
}
async function receive(pid,iid,receiver) {
  await role(receiver)
  await go('/so/mine/components')
  const asset=p.locator(`a[href="#/so/item/${iid}"]`).first()
  await asset.waitFor()
  await p.reload()
  await asset.click()
  await eq('Item ID',iid)
  await eq('Holder',receiver)
  await eq('Product',pid)
}
function itemRow(iid) {return p.locator('.equipment-wallet-item').filter({hasText:iid})}
async function chooseGear(iid) {
  await go(wardrobe+'/'+iid)
  await click('Gear slot')
  await itemRow(iid).waitFor()
}
async function equip(iid,style,choice='Equip component') {
  await chooseGear(iid)
  await click('Select Style',itemRow(iid))
  if(style) await choose('Style',{label:style})
  await click(choice,dialog('Select component Style and color'))
  if (choice==='Try component') {
    await click('Review & apply look')
    await click('Review equipment request')
    await approve()
    await title('Apply equipment · Success').waitFor()
    await go(wardrobe+'/'+iid)
  } else {
    await see('Equipment updated.')
    await p.reload()
  }
  await click('Gear slot')
  await see(iid)
  assert.equal((await db()).souls.find(s=>s.id==='SOUL-DEMO-TINY').equippedItems.gear,iid)
}
async function releaseV2() {
  await role('Maker Creator')
  await go('/ac/maker/MAKER-TINY/composable')
  if (await button('Configure fixed Parts and Slots').count()) await click('Configure fixed Parts and Slots')
  await choose('Third-party Item admission','CERTIFIED')
  await click('Publish')
  await click('Continue to publish')
  await approve()
  await approve()
  await title('Publish Maker · Success').waitFor()
  await eq('Published version','2')
  return id()
}
try {
  await mkdir(out,{recursive:true})
  await p.goto(origin+'journeys/index.html#06-reviewer')
  await go('/ac/items/MAKER-TINY/v1')
  await role('Market Buyer')
  const old=await publish({name:'06 C03 Revocation Signal'})
  await see('Pending')
  assert(await button('Review issuance').isDisabled())
  await role('Maker Creator')
  const admit=await mutate('Review open admission','Approve open admission')
  await role('Market Buyer')
  const issuance=await prepareIssue(old.pid,'OC Owner')
  const iid=await settle(old.pid,'OC Owner')
  await receive(old.pid,iid,'OC Owner')
  const makerRelease=await releaseV2()
  await role('OC Owner')
  await equip(iid,'Teal signal','Try component')
  await shot('01-old-v1-soul-wears-after-v2',itemRow(iid))
  const equipped=await db()
  assert.equal(equipped.items.find(row=>row.id===iid).owner,'player')
  save('issuedAndWornAfterV2',{...old,admit,issuance,iid,soul:'SOUL-DEMO-TINY',makerRelease,oldGear:iid})

  await role('Maker Creator')
  await go(product(old.pid))
  const revoke=await mutate('Review revocation','Revoke Product admission')
  await see('Revoked')
  await role('OC Owner')
  await chooseGear(iid)
  const select=button('Select Style',itemRow(iid))
  assert(await select.isDisabled())
  assert.equal((await db()).souls.find(s=>s.id==='SOUL-DEMO-TINY').equippedItems.gear,iid)
  await shot('02-historical-revoked-retains-layer',itemRow(iid))
  await click('Unequip Gear')
  await p.reload()
  await click('Gear slot')
  assert(await select.isDisabled())
  assert.equal((await db()).souls.find(s=>s.id==='SOUL-DEMO-TINY').equippedItems.gear,undefined)
  await shot('03-historical-uninstalled-blocked',itemRow(iid))
  const ledger=await db()
  const oldProduct=ledger.products.find(row=>row.id===old.pid)
  const oldItem=ledger.items.find(row=>row.id===iid)
  assert.equal(oldProduct.admission,'Revoked')
  assert.equal(oldItem.owner,'player')
  save('revokedHistorical',{product:old.pid,item:iid,revoke,holder:oldItem.owner,retainedBeforeRemoval:true,blockedAfterRemoval:true})

  // Replace origin-bound artwork with the identical served PNG before copying browser-local state.
  for (const row of [oldProduct,oldItem]) {
    row.styles=row.styles.map(style=>({...style,asset:'./assets/wardrobe-demo/signal-teal.png'}))
    if(row.cover) row.cover='./assets/wardrobe-demo/signal-teal.png'
  }
  const migrated=await browser.newContext({viewport:{width:390,height:844}})
  migrated.setDefaultTimeout(6500)
  await migrated.addInitScript(value=>{
    if(!localStorage.getItem('ac-so-journey-v1')) localStorage.setItem('ac-so-journey-v1',JSON.stringify(value))
  },ledger)
  const next=await migrated.newPage()
  next.on('pageerror',e=>errors.push(e.message))
  next.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  const b=(name,scope=next)=>scope.getByRole('button',{name,exact:true})
  const capture=async (name,focus)=>{
    if(focus) await focus.scrollIntoViewIfNeeded()
    await next.screenshot({path:out+'/'+name+'.jpg',type:'jpeg',quality:86,animations:'disabled'})
  }
  await next.goto(candidate+'#'+wardrobe+'/'+iid)
  assert.equal(await next.locator('.wallet-button').innerText(),'OC Owner')
  await b('Gear slot').click()
  const restoredRow=next.locator('.equipment-wallet-item').filter({hasText:iid})
  const canInstall=await b('Select Style',restoredRow).isEnabled()
  if(!canInstall) {
    await capture('04-comparison-reinstallation-blocked',restoredRow)
    await next.locator('.wallet-button').click()
    await next.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
    await next.goto(candidate+'#'+product(old.pid))
    await b('Review issuance').waitFor()
    const canIssue=await b('Review issuance').isEnabled()
    await capture('05-comparison-issuance-gate',b('Review issuance'))
    const after=await next.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    assert.equal(after.products.find(row=>row.id===old.pid).admission,'Revoked')
    assert.equal(after.items.find(row=>row.id===iid).owner,'player')
    assert.equal(after.souls.find(s=>s.id==='SOUL-DEMO-TINY').equippedItems.gear,undefined)
    save('candidateMigration',{product:old.pid,item:iid,soul:'SOUL-DEMO-TINY',holder:'player',
      recordStillRevoked:true,sameItemActuallyReinstalled:false,selectStyleDisabled:true,issuanceDisabled:!canIssue})
    process.exitCode=canIssue ? 1 : 0
  } else {
    await capture('04-candidate-revoked-item-selectable',restoredRow)
    await b('Select Style',restoredRow).click()
    await b('Equip component',next.getByRole('dialog',{name:'Select component Style and color'})).click()
    await next.getByText('Equipment updated.',{exact:true}).waitFor()
    await next.reload()
    await b('Gear slot').click()
    const restored=await next.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    assert.equal(restored.souls.find(s=>s.id==='SOUL-DEMO-TINY').equippedItems.gear,iid)
    assert.equal(restored.products.find(row=>row.id===old.pid).admission,'Revoked')
    assert.equal(restored.items.find(row=>row.id===iid).owner,'player')
    await capture('05-candidate-revoked-item-reinstalled',restoredRow)
    await next.locator('.wallet-button').click()
    await next.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
    await next.goto(candidate+'#'+product(old.pid))
    assert(await b('Review issuance').isEnabled())
    await capture('06-candidate-revoked-product-issuance-enabled',b('Review issuance'))
    await next.getByLabel('Recipient demo wallet',{exact:true}).selectOption({label:'OC Owner'})
    await b('Review issuance').click()
    const issuanceModal=next.getByRole('dialog',{name:'Issue owned Item',exact:true})
    await b('Continue to wallet review',issuanceModal).click()
    const candidateIssuance=new URL(next.url()).hash.split('/').at(-1)
    await b('Approve and continue').click()
    await next.getByRole('heading',{name:'Issue owned Item · Success',exact:true}).waitFor()
    const afterIssue=await next.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const newItems=afterIssue.items.filter(row=>row.productId===old.pid && row.id!==iid)
    assert.equal(newItems.length,1)
    assert.equal(newItems[0].owner,'player')
    assert.equal(afterIssue.products.find(row=>row.id===old.pid).admission,'Revoked')
    await capture('07-candidate-revoked-product-issued')
    await migrated.close()
    save('candidateMigration',{product:old.pid,item:iid,soul:'SOUL-DEMO-TINY',holder:'player',recordStillRevoked:true,
      sameItemActuallyReinstalled:true,candidateIssuance,newItem:newItems[0].id,newItemHolder:newItems[0].owner})
    assert.deepEqual(errors,[])
  }
  await writeFile(out+'/browser-results.json',JSON.stringify({date:new Date().toISOString(),chrome:browser.version(),sourceGit:{historical:'05c0cea16454531ff5a633e914e33830e9aaf287',comparison:process.env.C03_COMPARISON_GIT},origins:{historical:origin,comparison:candidate},fingerprints,results,errors},null,2)+'\n')
} finally {
  await browser.close()
}
