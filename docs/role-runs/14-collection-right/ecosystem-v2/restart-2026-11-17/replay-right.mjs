import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const output=process.env.ROLE14_OUTPUT || dirname(fileURLToPath(import.meta.url))
const expectedCommit=process.env.ROLE14_EXPECTED_COMMIT || '7ff640852ada1efd62ec36f37b5b1da9411e75ae'
const origin=new URL(process.env.ROLE14_ORIGIN || 'http://127.0.0.1:8931/').origin
const freezeRoot=process.env.ROLE14_FREEZE
if (!freezeRoot) throw new Error('Set ROLE14_FREEZE to the directory containing freeze.json and preview.tar.gz')
const freeze=JSON.parse(await readFile(join(freezeRoot,'freeze.json'),'utf8'))
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
assert.equal(freeze.commit,expectedCommit)
assert.equal(digest(await readFile(join(freezeRoot,'preview.tar.gz'))),freeze.archiveSha256)
const paths={app:'/app.js',theme:'/theme.css',entry:'/journeys/index.html',catalog:'/journeys/catalog.json',
 manifest:'/journeys/manifest.json',ecosystemEntry:'/journeys/ecosystem/index.html',ecosystemCatalog:'/journeys/ecosystem/catalog.json'}
for(const [key,path] of Object.entries(paths)){
 const res=await fetch(origin+path)
 assert.equal(res.status,200,path)
 assert.equal(digest(Buffer.from(await res.arrayBuffer())),freeze.fingerprints[key],path)
}
const browser=await chromium.launch({channel:'chrome',args:['--disable-background-networking']})
const report={date:'2026-11-17',chrome:browser.version(),origin,entry:'/journeys/index.html#14-collection-right',freeze,errors:[],cases:{},screens:{}}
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
try{
 const desktop=await launch(1440,1000)
 try{
  const {p,b,c,seen,link,main,member,id,db,go,wallet,meta,shot,finish,buy,ask}=await flow(desktop)
  const a=await buy('Collection Right','18.00')
  await c('View Collection Right')
  await wallet('OC Owner')
  await member(soul)
  const first=await buy('Soul','12.00')
  await c('View asset')
  await meta('Current owner','OC Owner')
  await wallet('Market Buyer')
  await go('/so/collection/'+right)
  await c('List Collection Right')
  const list=await ask('Collection Right','25')
  await c('View asset')
  await wallet('NFT Holder')
  const bRight=await buy('Collection Right','25.00')
  await c('View Collection Right')
  await meta('Right holder','NFT Holder')
  await meta('Creator','Maker Creator')
  assert.equal(await b('Add member').count(),0)
  await shot('01-right-second-transfer')
  await c('View royalty activity')
  await meta('Available','0.00 demo USDC')
  await shot('02-new-holder-no-history')
  await wallet('OC Owner')
  await go('/so/mine')
  const card=main.locator('article').filter({hasText:soul})
  await c('Sell',card)
  const listSoul=await ask('Soul','14')
  await c('View asset')
  await wallet('Maker Creator')
  const second=await buy('Soul','14.00')
  await c('View asset')
  await meta('Current owner','Maker Creator')
  await p.reload()
  await meta('Current owner','Maker Creator')
  await shot('03-same-member-returned')
  await go('/so/collection/'+right)
  await b('Add member').waitFor()
  await wallet('NFT Holder')
  await c('View royalty activity')
  await meta('Available','0.70 demo USDC')
  await shot('04-second-holder-royalty')
  await c('Withdraw earnings')
  const payoutNew=await finish('Withdraw demo earnings')
  await c('Return to original page',main)
  await meta('Previously withdrawn','0.70 demo USDC')
  await wallet('Market Buyer')
  await meta('Available','24.975 demo USDC')
  await shot('05-former-holder-royalty-and-sale')
  await c('Withdraw earnings')
  const payoutOld=await finish('Withdraw demo earnings')
  await c('Return to original page',main)
  await p.reload()
  await meta('Previously withdrawn','24.975 demo USDC')
  const royalties=main.locator('.inline-item').filter({hasText:'Collection royalty'})
  assert.equal(await royalties.count(),1)
  await link('Withdrawn',royalties).click()
  assert.equal(id(),payoutOld.id)
  const state=await db()
  const order=state.earnings.filter(r=>r.reason==='Collection royalty' && r.right===right)
  assert.deepEqual(order.map(r=>[r.wallet,r.assetId,r.sale,r.amount,r.withdrawal]),[
    ['nft',soul,second.id,.7,payoutNew.id],['buyer',soul,first.id,.6,payoutOld.id],
  ])
  assert.deepEqual(state.collections.find(c=>c.id===right).members,[soul])
  report.cases.secondTransfer={a,first,list,bRight,listSoul,second,payoutNew,payoutOld,order,balances:state.balances}
 } finally {await desktop.close()}

 const mobile=await launch(390,844)
 try{
  const {p,b,c,seen,link,main,member,id,db,go,wallet,meta,shot,finish,buy,dlg}=await flow(mobile)
  await wallet('OC Owner')
  await go('/so/mine/collections')
  await c('Create Collection')
  await c('Use Collection sample')
  await p.getByLabel('Collection name',{exact:true}).fill('TINY Zero Royalty Archive')
  await p.getByLabel('Collection royalty (%)',{exact:true}).fill('0')
  await p.getByLabel('Collection rights are tradable').uncheck()
  await c('Continue')
  await c('Continue')
  await meta('Collection Right','Permanently bound')
  assert.equal(await p.getByLabel('List Collection Right at launch').count(),0)
  await c('Review fees & continue')
  const created=await finish('Create Collection',2)
  await c('View Collection')
  const bound=id()
  assert.equal(await b('List Collection Right').count(),0)
  await meta('Collection royalty','0%')
  await shot('06-bound-zero')
  await c('Add member')
  await c('Use Wayfinder sample')
  await p.waitForFunction(()=>document.querySelector('input[aria-label="Soul Name"]')?.value==='TINY Wayfinder')
  await c('Continue')
  await c('Continue')
  await p.getByLabel('List this Soul at launch').check()
  await p.getByLabel('Listing price (demo USDC)').fill('12')
  await c('Review fees & continue')
  const issued=await finish('Add Collection member',2)
  await c('View member Soul')
  const memberId=id()
  await wallet('Market Buyer')
  await c('Buy Soul')
  await meta('Collection royalty','0.00 demo USDC',dlg('Review purchase'))
  await meta('Soul creator royalty','0.60 demo USDC',dlg('Review purchase'))
  await meta('Seller proceeds','11.10 demo USDC',dlg('Review purchase'))
  await shot('07-bound-zero-member-quote',b('Prepare purchase request',dlg('Review purchase')))
  await c('Prepare purchase request')
  const sale=await finish('Buy Soul')
  await c('View asset')
  await meta('Current owner','Market Buyer')
  await go('/so/collection/'+bound)
  await seen('Permanently bound right')
  assert.equal(await b('Buy Collection Right').count(),0)
  await meta('Right holder','OC Owner')
  await wallet('OC Owner')
  await c('View royalty activity')
  await meta('Available','11.70 demo USDC')
  assert.equal(await main.locator('.inline-item').filter({hasText:'Collection royalty'}).count(),0)
  await shot('08-bound-zero-payout')
  const s=await db()
  const payments=s.earnings.filter(r=>r.sale===sale.id)
  assert.deepEqual(payments.map(r=>[r.reason,r.wallet,r.amount]),[['Soul creator royalty','player',.6],['Sale proceeds','player',11.1]])
  assert.equal(s.collections.find(c=>c.id===bound).owner,'player')
  assert.equal(s.souls.find(x=>x.id===memberId).owner,'buyer')
  report.cases.boundZero={bound,memberId,created,issued,sale,payments,balances:s.balances}
 } finally {await mobile.close()}
 assert.deepEqual(report.errors,[])
 await writeFile(join(output,'run-'+expectedCommit.slice(0,7)+'.json'),JSON.stringify(report,null,2)+'\n')
 console.log(JSON.stringify(report.cases,null,2))
} finally {await browser.close()}
