import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const origin=process.argv[2] || 'http://127.0.0.1:8979/'
const out=process.argv[3] || fileURLToPath(new URL('.',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.SLOT_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const fingerprint=async()=>createHash('sha256').update(Buffer.from(await (await fetch(new URL('app.js',origin))).arrayBuffer())).digest('hex')
async function run(round) {
  const mobile=round===2
  const hash=await fingerprint()
  const ctx=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:940}})
  const page=await ctx.newPage()
  page.setDefaultTimeout(5500)
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  const dir=out+'/round-'+round
  await mkdir(dir,{recursive:true})
  const go=route=>page.goto(origin+'#'+route)
  const field=name=>page.getByLabel(name,{exact:true})
  const button=(name,scope=page)=>scope.getByRole('button',{name,exact:typeof name==='string'}).first()
  const click=(name,scope)=>button(name,scope).click()
  const shot=async(name,focus)=>{if(focus)await focus.scrollIntoViewIfNeeded()
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    await page.screenshot({path:dir+'/'+name+'.jpg',type:'jpeg',quality:87,animations:'disabled'})}
  const db=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const role=async name=>{await page.locator('.wallet-button').click();await click(new RegExp(name),page.getByRole('dialog',{name:'Demo wallet'}))}
  const receipts=[]
  const settle=async(title,count=1)=>{
    await page.waitForURL('**/#/request/**')
    const id=new URL(page.url()).hash.split('/').at(-1)
    for(let i=0;i<count;i++)await click('Approve and continue')
    await page.getByRole('heading',{name:title+' · Success',exact:true}).waitFor()
    const r=(await db()).requests.find(r=>r.id===id)
    assert.equal(r.status,'complete')
    receipts.push({id:r.id,action:r.title,actor:r.actor,paid:r.receipts.map(n=>n.amount),results:r.results})
    return r
  }
  const sid='SOUL-DEMO-TINY', owner='OC Owner', buyer=mobile?'Maker Creator':'Market Buyer'
  const holding=async()=>{await go('/so/mine/souls');return page.locator('.portfolio-row').filter({has:page.getByText(sid,{exact:true})})}
  const wardrobe=async()=>{await click('Manage',await holding());await click(/^(Open|View) Wardrobe$/);await click('Back signal slot')}
  const prep=async()=>{await click('Continue to wallet review',page.getByRole('dialog'))}
  const list=async(price)=>{await click('Sell',await holding());await field('Listing price (demo USDC)').fill(price)}
  let pack='PACK-SIGNAL',gift
  try {
    await go('/so/market/packs')
    if(mobile){
      await role('Maker Creator')
      await go('/ac/packs/MAKER-TINY/v1')
      await field('Pack name').fill('Signal Courier Kit')
      await field('Reserved expansion slot').selectOption('back-signal')
      await field('Portable Item gift').selectOption('PRODUCT-SIGNAL')
      await field('Gift Style').selectOption('teal')
      await click('Use Expedition Pack sample')
      await shot('01-author-fixed-gift',field('Gift Style'))
      await page.locator('[data-tool="economics"]').click()
      await field('Pack access policy').selectOption('FREE')
      await click('Review Pack publication')
      await click('Publish Pack',page.getByRole('dialog'))
      pack=(await settle('Publish Pack',2)).results.packId
    }
    await role(owner)
    await go('/so/market/packs')
    await page.locator('a[href="#/so/pack/'+pack+'"]').first().click()
    await field('Target Soul').selectOption(sid)
    await shot('02-pack-offer',button(mobile?'Claim Pack for this Soul':'Review Paid Pack purchase'))
    await click(mobile?'Claim Pack for this Soul':'Review Paid Pack purchase')
    const claim=await settle(mobile?'Claim wardrobe Pack':'Purchase Paid Pack')
    gift=claim.results.giftItemId
    assert.ok(gift)
    await shot('03-gift-receipt',page.getByText(gift+' · Teal signal',{exact:true}))
    await click('Open Soul wardrobe')
    await click('Back signal slot');await click(/^Wardrobe storage/)
    const row=()=>page.locator('[data-item-id="'+gift+'"]')
    await click('Try on',row());await click('Try on',page.getByRole('dialog'))
    await click('Wear and save');await prep();await settle('Wear and save')
    await list('13')
    await page.getByText(new RegExp(gift+' · Worn')).waitFor()
    await shot('04-list-worn',page.getByText(new RegExp(gift+' · Worn')))
    await prep();const first=await settle('List Soul')
    assert.equal(first.payload.assetSnapshot.packs.find(p=>p.packId===pack).gift.status,'Worn')
    await wardrobe()
    assert(!await button('Return to wallet').count() || await button('Return to wallet').isDisabled())
    await click('Manage listing',await holding());await click('Delist');await prep();await settle('Delist Soul')
    await wardrobe();await click('Return to wallet');await prep();await settle('Return to wallet')
    let current=await db()
    assert.equal(current.items.find(i=>i.id===gift).wardrobeSoulId,undefined)
    assert.equal(current.souls.find(s=>s.id===sid).equippedItems['back-signal'],undefined)
    if(mobile){
      await wardrobe();await click(/^Wallet items/);await click('Move to wardrobe',row())
      await prep();await settle('Move to wardrobe')
    }else{
      await go('/so/mine/components')
      await page.locator('a[href="#/so/item/'+gift+'"]').first().click()
      await click('List Component');await field('Listing price (demo USDC)').fill('2')
      await prep();await settle('List Component')
      await role(buyer);await go('/so/market/components')
      await page.locator('a[href="#/so/item/'+gift+'"]').first().click()
      await click('Buy Component');await click('Prepare purchase request');await settle('Buy Component')
      await role(owner)
    }
    if(mobile){
      await list('13.50')
      await page.getByText(new RegExp(gift+' · In wardrobe')).waitFor()
      await shot('05a-stored-included',page.getByText(new RegExp(gift+' · In wardrobe')))
      await prep();await settle('List Soul')
      await click('Manage listing',await holding());await click('Delist');await prep();await settle('Delist Soul')
      await wardrobe();await click(/^Wardrobe storage/);await click('Return to wallet',row())
      await prep();await settle('Return to wallet')
    }
    const expected='Taken out · excluded'
    const marker=new RegExp(gift+' · '+expected)
    await list('14');await page.getByText(marker).waitFor()
    await shot('05-final-listing',page.getByText(marker));await prep()
    const final=await settle('List Soul')
    await role(buyer);await go('/so/market')
    await page.locator('a[href="#/so/soul/'+sid+'"]').first().click()
    await click('Buy Soul');await page.getByText(marker).waitFor()
    await click('Prepare purchase request')
    const sale=await settle('Buy Soul')
    assert.deepEqual(sale.results.assetSnapshot,final.payload.assetSnapshot)
    await page.reload();await page.getByText(marker).waitFor()
    await shot('06-buyer-delivery',page.getByText(marker))
    await wardrobe()
    if(mobile) await click('Gear slot')
    await click('Styles')
    await page.getByRole('button',{name:mobile?'Try on Expedition Gear C':'Try on Amber signal',exact:true}).filter({hasText:'Pack ·'}).click()
    await click('Wear and save');await prep();await settle('Wear and save')
    await go('/so/pack/'+pack+'/'+sid);await page.getByText(new RegExp(gift+' · '+expected+' · Already claimed')).waitFor()
    await shot('07-buyer-pass',page.getByText(new RegExp(gift+' · '+expected+' · Already claimed')))
    assert.equal(await button('Claim Pack for this Soul').count()+await button('Review Paid Pack purchase').count(),0)
    current=await db()
    const soul=current.souls.find(s=>s.id===sid),item=current.items.find(i=>i.id===gift),product=current.products.find(p=>p.id==='PRODUCT-SIGNAL')
    assert.equal(soul.owner,mobile?'creator':'buyer')
    assert.equal(soul.packPasses[pack].giftItemId,gift)
    assert.equal(product.issued,1)
    assert.equal(item.wardrobeSoulId,undefined)
    assert.equal(item.owner,mobile?'player':soul.owner)
    assert(soul.equipment[mobile?'gear':'back-signal'].startsWith(pack+'/'))
    assert.equal(item.styleId,'teal')
    assert.equal(item.styles.length,1)
    assert.equal(soul.tracks.filter(t=>t.key==='back-signal').length,1)
    await go('/so/soul/'+sid+'/packs')
    await page.getByRole('heading',{name:'Unlocked Packs'}).waitFor()
    assert.equal(await page.getByRole('link',{name:'View original receipt'}).count(),0)
    if(!mobile) {
      await click('Open Pack Maker');await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
      await go('/so/soul/'+sid+'/packs');await click('Open Pack Maker')
      await page.getByRole('heading',{name:'Pack Maker',exact:true}).waitFor()
      assert.deepEqual((await db()).balances,current.balances)
      assert.deepEqual((await db()).items,current.items)
      assert.equal((await db()).requests.length,current.requests.length)
      await role(owner);await go('/ac/player/MAKER-TINY/v1/'+pack+'/'+sid)
      assert.equal(await page.getByRole('heading',{name:'Pack Maker',exact:true}).count(),0)
    } else {
      await click('Open Soul wardrobe');await page.getByText('Pack owned',{exact:true}).waitFor()
    }
    assert.equal(await fingerprint(),hash)
    assert.deepEqual(errors,[])
    await writeFile(dir+'/readback.json',JSON.stringify({appSha256:hash,origin,width:page.viewportSize().width,pack,pass:soul.packPasses[pack],gift,style:item.styleId,issued:product.issued,finalGiftCustody:mobile ? 'seller wallet' : 'buyer wallet (separate Item purchase)',snapshot:sale.results.assetSnapshot.packs,receipts,errors},null,2))
    console.log('Passed Pack',round,pack,gift,expected,hash)
  }catch(e){console.error(page.url(),await page.locator('.item-choice').allTextContents(),(await page.locator('body').innerText()).slice(-2000));throw e}
  finally{await ctx.close()}
}
try {for (const round of (process.env.PACK_ROUND ? [Number(process.env.PACK_ROUND)] : [1,2])) await run(round)} finally {await browser.close()}
