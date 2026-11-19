import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'
const base=process.argv[2] || 'http://127.0.0.1:8987/'
const out=process.argv[3] || '/tmp/player-pack-maker-manage'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try {
for(const mobile of [false,true]){
  const ctx=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:980}})
  let page=await ctx.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(5500)
  const go=p=>page.goto(base+'#'+p)
  const btn=(text,scope=page)=>scope.getByRole('button',{name:text,exact:typeof text==='string'}).first()
  const hit=(text,scope)=>btn(text,scope).click()
  const role=async who=>{await page.locator('.wallet-button').click();await hit(new RegExp(who),page.getByRole('dialog'))}
  const store=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const snap=async name=>{assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.screenshot({path:out+'/'+(mobile?'mobile':'desktop')+'-'+name+'.jpg',type:'jpeg',quality:85})}
  const settle=async title=>{await page.waitForURL('**/#/request/**');await hit('Approve and continue');await page.getByRole('heading',{name:title+' · Success',exact:true}).waitFor()}
  const soul='SOUL-DEMO-TINY', pack=mobile?'PACK-ARCHIVE':'PACK-SIGNAL', name=mobile?'Archive Expedition Pack':'Signal Back Pack'
  const offer='/ac/player/MAKER-TINY/v1/'+pack
  await go('/ac/studio');await role('OC Owner');await go('/ac/player/MAKER-TINY/v1')
  await hit('Browse Packs')
  const card=()=>page.locator('section.panel').filter({has:page.getByText(name,{exact:true})}).last()
  const before=await store()
  await hit('Free trial',card());await btn('Restore character').waitFor();await snap('trial')
  assert.equal((await store()).balances.player,before.balances.player)
  assert.deepEqual((await store()).souls,before.souls)
  await hit('Restore character');await hit(/Buy Pack/,card())
  assert.equal(await page.getByLabel('Target Soul').inputValue(),soul)
  assert.equal(await page.getByRole('heading',{name:'Pack Maker',exact:true}).count(),0)
  await hit('Review Paid Pack purchase');await settle('Purchase Paid Pack');await hit('Open Pack Maker')
  await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  assert.equal(await btn('Review Paid Pack purchase').count(),0)
  await hit(/^Try on /,page.locator('section').filter({has:page.getByRole('heading',{name:'Pack Maker',exact:true})}).last())
  await btn('Restore character').waitFor()
  await snap('pack-maker')
  const purchased=await store()
  await page.close()
  page=await ctx.newPage()
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(5500)
  await go('/so/mine/souls')
  await hit('Manage',page.locator('.portfolio-row').filter({hasText:soul}))
  await hit('Packs');await page.getByRole('link',{name:'View original receipt'}).waitFor()
  await snap('soul-packs')
  await hit('Open Pack Maker');await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  assert.deepEqual((await store()).balances,purchased.balances)
  assert.deepEqual((await store()).items,purchased.items)
  assert.equal((await store()).requests.length,purchased.requests.length)
  await go('/so/pack/'+pack+'/'+soul);await page.getByText('Pack owned by this Soul',{exact:true}).waitFor()
  await go(offer);await page.reload();await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  await hit('All Packs');await hit('Load Pack',card());await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  await role('Market Buyer');await go(offer+'/'+soul)
  assert.equal(await btn('Review Paid Pack purchase').count(),0);assert.equal(await page.getByRole('heading',{name:'Pack Maker',exact:true}).count(),0)
  await go('/ac/studio');await role('Maker Creator');await hit('New Maker');await page.getByLabel('OC Maker Name').fill('Disposable design');await hit('Create OC Maker')
  await hit('Manage');await hit('Delete local draft');await snap('draft-delete');await hit('Cancel');await hit('Delete local draft');await hit('Permanently delete')
  await page.waitForURL('**/#/ac/studio');assert(!(await store()).makers.some(m=>m.draft.name==='Disposable design'))
  const manage=()=>go('/ac/maker/MAKER-TINY/manage')
  const lifecycle=async action=>{await hit(action+' Maker');await hit('Continue to wallet review');await settle(action+' Maker');await hit('Manage Maker')}
  await manage();await btn('Pause Maker').waitFor();await snap('active');await lifecycle('Pause');await btn('Resume Maker').waitFor();await snap('paused')
  await lifecycle('Resume');await hit('Archive Maker');await hit('Cancel');await btn('Pause Maker').waitFor()
  await lifecycle('Archive');await btn('Create next version draft').waitFor();await snap('archive')
  assert.equal(await btn('Resume Maker').count(),0);assert.equal(await btn('Delete local draft').count(),0)
  const state=await store()
  assert.equal(state.makers.find(m=>m.id==='MAKER-TINY').versions[0].lifecycle,'Archived')
  assert(state.souls.find(s=>s.id===soul).packPasses[pack])
  await hit('Create next version draft');assert.equal((await store()).makers.find(m=>m.id==='MAKER-TINY').successorOf,1)
  await manage();await hit('Delete local working copy');await hit('Permanently delete');await manage();await btn('Create next version draft').waitFor()
  assert.equal((await store()).makers.find(m=>m.id==='MAKER-TINY').versions[0].lifecycle,'Archived')
  await go('/so/mine/souls');await role('OC Owner');await go('/so/soul/'+soul+'/packs');await hit('Open Pack Maker')
  await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  await hit('All Packs');await hit('Load Pack',card());await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
  assert.deepEqual(errors,[])
  console.log(mobile?'Mobile archive and Pack passed':'Desktop archive and Pack passed')
  await ctx.close()
}
}finally{await browser.close()}
