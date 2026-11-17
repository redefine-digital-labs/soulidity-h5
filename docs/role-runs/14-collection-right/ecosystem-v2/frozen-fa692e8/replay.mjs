import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const output=dirname(fileURLToPath(import.meta.url))
const frozenRoot=process.env.ROLE14_FREEZE
if (!frozenRoot) throw new Error('Set ROLE14_FREEZE to the integration freeze directory')
const site=process.env.ROLE14_SITE || join(frozenRoot,'site')
const freeze=JSON.parse(await readFile(join(frozenRoot,'freeze.json'),'utf8'))
const origin=new URL(process.env.ROLE14_ORIGIN || freeze.origin).origin
const commit='fa692e894aa3e8ac562912f68478d678920de0a7'
assert.equal(freeze.commit,commit)
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex')
const archiveSha256=sha256(await readFile(join(frozenRoot,freeze.archive)))
assert.equal(archiveSha256,freeze.archiveSha256)
const files={
 '/app.js':'app',
 '/theme.css':'theme',
 '/journeys/index.html':'entry',
 '/journeys/manifest.json':'manifest',
 '/journeys/catalog.json':'catalog',
 '/journeys/ecosystem/index.html':'ecosystemEntry',
 '/journeys/ecosystem/catalog.json':'ecosystemCatalog',
}
const fingerprints={}
for(const [path,key] of Object.entries(files)){
 const res=await fetch(origin+path)
 assert.equal(res.status,200,path)
 const body=Buffer.from(await res.arrayBuffer())
 assert.deepEqual(body,await readFile(join(site,path)),path)
 fingerprints[path]=sha256(body)
 assert.equal(fingerprints[path],freeze.fingerprints[key],path)
}
const browser=await chromium.launch({channel:'chrome',args:['--disable-background-networking']})
const report={date:'2026-11-17',chrome:browser.version(),origin,entry:'/journeys/index.html#14-collection-right',productCommit:commit,archiveSha256,fingerprints,scope:'role 14 crossover on the published frozen H5',errors:[],cases:{},screens:{}}
const right='COLL-ARCHIVE', soul='SOUL-WAYFINDER'
await mkdir(join(output,'screens'),{recursive:true})
function watch(page){
 page.setDefaultTimeout(7000)
 page.on('pageerror',e=>report.errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)report.errors.push(r.status()+' '+r.url())})
}
async function launch(width,height){
 const ctx=await browser.newContext({viewport:{width,height}})
 const viewer=await ctx.newPage()
 watch(viewer)
 await viewer.goto(origin+report.entry)
 await viewer.locator('#role-route').waitFor()
 assert.equal(await viewer.evaluate(()=>localStorage.getItem('ac-so-journey-v1')),null)
 const popup=viewer.waitForEvent('popup')
 await viewer.locator('#role-route').click()
 const page=await popup
 watch(page)
 await page.getByRole('heading',{name:'TINY Archive Couriers',exact:true}).waitFor()
 assert.equal(await page.locator('.wallet-button').innerText(),'Market Buyer')
 return ctx
}
async function flow(ctx){
 const p=ctx.pages().at(-1)
 const b=(name,scope=p)=>scope.getByRole('button',{name,exact:true}).first()
 const c=(name,scope)=>b(name,scope).click()
 const text=(name,scope=p)=>scope.getByText(name,{exact:true}).first()
 const seen=(name,scope)=>text(name,scope).waitFor()
 const link=(name,scope=p)=>scope.getByRole('link',{name,exact:true}).first()
 const dlg=name=>p.getByRole('dialog',{name,exact:true})
 const main=p.locator('main')
 const path=()=>new URL(p.url()).hash
 const id=()=>path().split('/').at(-1)
 const db=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
 const go=route=>p.goto(origin+'/#'+route)
 const member=id=>main.locator('.tile-link').filter({hasText:id}).click()
 async function wallet(n){
  await p.locator('.wallet-button').click()
  await dlg('Demo wallet').getByRole('button',{name:new RegExp(n)}).click()
  assert.equal(await p.locator('.wallet-button').innerText(),n)
 }
 async function meta(label,value,scope=main){
  const row=scope.locator('dl.meta > div').filter({has:p.getByText(label,{exact:true})}).first()
  assert.equal((await row.locator('dd').innerText()).trim(),value,label)
 }
 async function shot(n,focus){
  if(focus) await focus.scrollIntoViewIfNeeded()
  if(await p.locator('.toast').count())await p.locator('.toast').waitFor({state:'hidden',timeout:6200})
  const viewport=await p.evaluate(()=>[innerWidth,innerHeight,document.documentElement.scrollWidth])
  assert.equal(viewport[0],viewport[2],n)
  report.screens[n]={route:path(),wallet:await p.locator('.wallet-button').innerText(),viewport}
  await p.screenshot({path:join(output,'screens',n+'.jpg'),type:'jpeg',quality:87,animations:'disabled'})
 }
 async function finish(name,phases=1){
  const req=id()
  for(let i=0;i<phases;i++)await c('Approve and continue')
  await p.getByRole('heading',{name:name+' · Success',exact:true}).waitFor()
  const row=(await db()).requests.find(q=>q.id===req)
  assert.equal(row.status,'complete')
  assert.equal(row.receipts.length,phases)
  return {id:req,actor:row.actor,kind:row.kind,results:row.results,split:row.payload.split??null,amount:row.payload.amount??null,receipts:row.receipts.map(r=>({ref:r.ref,amount:r.amount}))}
 }
 async function buy(type,price){
  await c('Buy '+type)
  await meta('Buyer pays',price+' demo USDC',dlg('Review purchase'))
  await c('Prepare purchase request')
  return finish('Buy '+type)
 }
 async function ask(type,price){
  await p.getByLabel('Listing price (demo USDC)',{exact:true}).fill(price)
  await c('Continue to wallet review')
  return finish('List '+type)
 }
 return {p,b,c,seen,link,main,member,id,db,go,wallet,meta,shot,finish,buy,ask,dlg}
}
try {
 const ctx=await launch(1440,1000)
 try{
  const {p,b,c,seen,link,main,member,id,db,go,wallet,meta,shot,finish,buy,ask,dlg}=await flow(ctx)
  const receipt={}
  const readSoul=async()=>(await db()).souls.find(m=>m.id===soul)
  const readRight=async()=>(await db()).collections.find(r=>r.id===right)
  const readItem=async item=>(await db()).items.find(r=>r.id===item)
  const slot='signal', wardrobe='/so/wardrobe/'+soul
  const signal=name=>join(site,'assets/wardrobe-demo',name+'.png')
  const buyerOfMember='OC Owner', seller='Maker Creator', rightBuyer='NFT Holder'
  receipt.rightFirst=await buy('Collection Right','18.00')
  await c('View Collection Right')
  await wallet(seller)
  await member(soul)
  await c('Delist')
  await c('Continue to wallet review')
  receipt.unlist=await finish('Delist Soul')
  await c('View asset')
  await c('Set up wardrobe')
  await c('Use Wayfinder layer example')
  await c('Review wardrobe setup')
  await c('Create Soul equipment')
  receipt.wardrobe=await finish('Set up wardrobe',2)
  assert.equal(receipt.wardrobe.results.soulId,soul)
  await c('Open Wardrobe')
  await c('Publish wardrobe source')
  receipt.source=await finish('Publish exact wardrobe source',2)
  const maker=(await readSoul()).makerId
  assert.equal(receipt.source.results.makerId,maker)
  assert.equal(receipt.source.results.version,1)

  // A separate wallet publishes the Pack for the member's exact registered release.
  await wallet('Market Buyer')
  await go('/ac/packs/'+maker+'/v1')
  await p.getByLabel('Pack name',{exact:true}).fill('Wayfinder Relay Pack')
  await p.getByLabel('Style label',{exact:true}).fill('Relay overlay')
  await p.getByLabel('Upload Pack PNG',{exact:true}).setInputFiles(signal('signal-amber'))
  await seen('Relay overlay')
  await c('Review Pack publication')
  await c('Publish Pack')
  receipt.packPublication=await finish('Publish Expansion Pack',2)
  const pack=receipt.packPublication.results.packId
  await wallet(seller)
  await go('/so/pack/'+pack+'/'+soul)
  await c('Review Paid Pack purchase')
  await meta('Target Soul','TINY Wayfinder · '+soul)
  receipt.packPurchase=await finish('Purchase Paid Pack')
  const pass=receipt.packPurchase.results.passId
  assert.equal(receipt.packPurchase.results.soulId,soul)
  assert.equal(receipt.packPurchase.receipts[0].amount,4)
  await shot('01-paid-pack-for-member')
  await go(wardrobe+'/'+pack)
  await c('Signal overlay slot')
  await c('Relay overlay')
  await p.getByRole('button',{name:/^(Equip|Replace) selected$/}).click()
  await seen('Current · Relay overlay')

  // The source owner issues three Base Items to its wallet, then chooses different custody states.
  await go('/ac/items/'+maker+'/v1')
  await p.getByLabel('Target wardrobe Part',{exact:true}).selectOption(slot)
  await p.getByLabel('Published Maker Item',{exact:true}).selectOption('teal')
  await p.getByLabel('Product name',{exact:true}).fill('Wayfinder Signal Component')
  await c('Review Item Product')
  await c('Prepare storage and publication')
  receipt.product=await finish('Publish Item Product',2)
  const items={}
  for(const name of ['worn','stored','returned']){
   await c('Open Item Product')
   await p.getByLabel('Recipient demo wallet',{exact:true}).selectOption('creator')
   await c('Review issuance')
   await c('Continue to wallet review')
   const issued=await finish('Issue owned Item')
   receipt[name+'Issue']=issued
   items[name]=issued.results.assetId
  }
  async function move(item,direction){
   const store=direction==='store'
   const action=store?'Store in wardrobe':'Return to wallet'
   const region=store?p.locator('.equipment-wallet-item'):p.getByRole('region',{name:'Soul wardrobe inventory'}).locator('.inline-item')
   await region.filter({hasText:item}).getByRole('button',{name:action,exact:true}).click()
   await c('Review inventory move')
   return finish(store?'Store Item in Soul wardrobe':'Return Item to wallet')
  }
  await go(wardrobe+'/'+items.worn)
  await p.locator('.equipment-wallet-item').filter({hasText:items.worn}).getByRole('button',{name:'Select Style',exact:true}).click()
  await c('Transfer & equip')
  await p.getByText(items.worn+' · Worn in signal',{exact:false}).first().waitFor()
  for(const name of ['stored','returned']){
   await go(wardrobe+'/'+items[name])
   receipt[name+'Store']=await move(items[name],'store')
  }
  await go(wardrobe)
  receipt.returnedMove=await move(items.returned,'return')
  await go(wardrobe)
  const prepared=await readSoul()
  assert.equal(prepared.equippedItems.signal,items.worn)
  assert.equal(prepared.packPasses[pack].id,pass)
  assert.equal((await readItem(items.stored)).wardrobeSoulId,soul)
  assert.equal((await readItem(items.returned)).wardrobeSoulId,undefined)

  // Complete a Right-only sale with the equipped member as a negative control.
  await wallet('Market Buyer')
  await go('/so/collection/'+right)
  await c('List Collection Right')
  receipt.rightListing=await ask('Collection Right','25')
  await c('View asset')
  await wallet(rightBuyer)
  await c('Buy Collection Right')
  const rightQuote=dlg('Review purchase')
  await meta('Object ID',right,rightQuote)
  assert(!((await rightQuote.innerText()).includes(pass)))
  await shot('02-right-only-review',b('Prepare purchase request',rightQuote))
  await c('Prepare purchase request')
  receipt.rightSale=await finish('Buy Collection Right')
  assert.equal(receipt.rightSale.results.wardrobeDelivery,undefined)
  await c('View Collection Right')
  await meta('Right holder',rightBuyer)
  await meta('Creator',seller)
  assert.equal(await b('Add member').count(),0)
  assert.deepEqual(await readSoul(),prepared)
  assert.equal((await readItem(items.worn)).owner,'creator')
  assert.equal((await readItem(items.stored)).owner,'creator')
  await c('View royalty activity')
  await meta('Available','0.00 demo USDC')
  await go(wardrobe)
  await seen('Connect the current owner to view or change equipped appearance.')

  // Only the independent member trade has a wardrobe delivery.
  await wallet(seller)
  await go('/so/collection/'+right)
  await b('Add member').waitFor()
  await go('/so/mine')
  const card=main.locator('article').filter({hasText:soul})
  assert.deepEqual(await card.getByRole('button').allTextContents(),['Manage','Sell'])
  await c('Sell',card)
  const listing=dlg('List Soul')
  await p.getByLabel('Listing price (demo USDC)',{exact:true}).fill('12')
  for(const identifier of [items.worn,items.stored,pass]) assert((await listing.innerText()).includes(identifier),identifier)
  assert(!((await listing.innerText()).includes(items.returned)))
  await shot('03-member-seller-manifest',b('Continue to wallet review',listing))
  await c('Continue to wallet review')
  receipt.memberListing=await finish('List Soul')
  assert.equal((await readSoul()).equippedItems.signal,items.worn)
  await c('View asset')
  await wallet(buyerOfMember)
  await c('Buy Soul')
  const memberQuote=dlg('Review purchase')
  for(const identifier of [items.worn,items.stored,pass]) assert((await memberQuote.innerText()).includes(identifier),identifier)
  assert(!((await memberQuote.innerText()).includes(items.returned)))
  await meta('Collection royalty','0.60 demo USDC',memberQuote)
  await shot('04-member-buyer-manifest',b('Prepare purchase request',memberQuote))
  await c('Prepare purchase request')
  receipt.memberSale=await finish('Buy Soul')
  const bought=await readSoul()
  assert.equal(bought.owner,'player')
  assert.equal(bought.collectionId,right)
  assert.equal(bought.packPasses[pack].id,pass)
  assert.equal(bought.equippedItems.signal,items.worn)
  assert.equal((await readItem(items.worn)).owner,'player')
  assert.equal((await readItem(items.stored)).owner,'player')
  assert.equal((await readItem(items.returned)).owner,'creator')
  assert.equal((await readRight()).owner,'nft')
  const state=await db()
  const sellerManifest=state.requests.find(r=>r.id===receipt.memberListing.id).payload.wardrobeDelivery
  assert.deepEqual(receipt.memberSale.results.wardrobeDelivery,sellerManifest)
  const memberPayments=Object.fromEntries(state.earnings.filter(row=>row.sale===receipt.memberSale.id).map(row=>[row.reason,[row.wallet,row.amount]]))
  assert.deepEqual(memberPayments,{
   'Soul creator royalty':['creator',0.6],
   'Collection royalty':['nft',0.6],
   'Sale proceeds':['creator',10.5],
  })
  await go('/so/mine')
  await c('Manage',main.locator('article').filter({hasText:soul}))
  await c('Open Wardrobe')
  await p.setViewportSize({width:390,height:844})
  await p.reload()
  const inventory=p.getByRole('region',{name:'Soul wardrobe inventory'})
  await inventory.getByText(items.worn+' · Worn in signal',{exact:false}).waitFor()
  await inventory.getByText(items.stored+' · Stored',{exact:false}).waitFor()
  await shot('05-member-buyer-inherited',inventory)
  await c('Signal overlay slot')
  await c('Relay overlay')
  await c('Replace selected')
  await seen('Current · Relay overlay')
  await p.reload()
  await seen('Current · Relay overlay')
  await shot('06-buyer-used-existing-pack',p.getByText('Current · Relay overlay',{exact:true}))
  assert.equal((await db()).requests.filter(r=>r.kind==='packAccess'&&r.status==='complete').length,1)
  await wallet(seller)
  await go(wardrobe)
  await seen('Connect the current owner to view or change equipped appearance.')
  await go('/request/'+receipt.packPurchase.id)
  await p.getByRole('heading',{name:'Purchase Paid Pack · Success',exact:true}).waitFor()
  await wallet(rightBuyer)
  await go('/so/mine/activity')
  await meta('Available','0.60 demo USDC')
  await shot('07-right-holder-member-royalty',p.getByText('Collection royalty · 0.60 demo USDC',{exact:true}))
  await c('Withdraw earnings')
  receipt.withdrawal=await finish('Withdraw demo earnings')
  await c('Return to original page',main)
  await meta('Previously withdrawn','0.60 demo USDC')
  const after=await db()
  const royalty=after.earnings.find(r=>r.sale===receipt.memberSale.id&&r.reason==='Collection royalty')
  assert.deepEqual([royalty.wallet,royalty.amount,royalty.right,royalty.withdrawal],['nft',0.6,right,receipt.withdrawal.id])
  report.cases.memberWithPack={maker,pack,pass,items,soul,right,receipt,sellerManifest,memberPayments,royalty,finalBalances:after.balances}
 }catch(error){
  console.error(ctx.pages().at(-1).url(), error)
  console.error((await ctx.pages().at(-1).locator('body').innerText()).slice(0,7200))
  throw error
 }finally{await ctx.close()}
 assert.deepEqual(report.errors,[])
 await writeFile(join(output,'run-fa692e8.json'),JSON.stringify(report,null,2)+'\n')
 console.log(JSON.stringify(report.cases,null,2))
}finally{await browser.close()}
