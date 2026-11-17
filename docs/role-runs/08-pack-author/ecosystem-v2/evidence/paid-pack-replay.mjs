import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(resolve('node_modules/playwright/index.mjs')))
const base = process.env.PACK_H5_URL || 'http://127.0.0.1:8987/'
const out = resolve(process.env.PACK_SCREEN_OUT || resolve(dirname(fileURLToPath(import.meta.url)), '../screens'))
const hashes = {}
for (const file of ['index.html','app.js','theme.css']) {
  const res = await fetch(base + file)
  assert.equal(res.status,200,file)
  hashes[file] = createHash('sha256').update(Buffer.from(await res.arrayBuffer())).digest('hex')
}
if (process.env.PACK_APP_SHA256) assert.equal(hashes['app.js'],process.env.PACK_APP_SHA256,'served app.js')
await mkdir(out,{recursive:true})
const browser = await chromium.launch({
  ...(process.env.PACK_CHROME ? { executablePath:process.env.PACK_CHROME } : {}),
  headless:true,
})
try {
  const results = []
  for (const width of [1440,390]) results.push(await replay(width))
  console.log(JSON.stringify({ hashes, browser:browser.version(), base, results },null,2))
} finally {
  await browser.close()
}

async function replay(width) {
  const mobile = width === 390
  const context = await browser.newContext({viewport:{width,height:mobile ? 844 : 1000},isMobile:mobile,hasTouch:mobile})
  const page = await context.newPage()
  page.setDefaultTimeout(6500)
  const errors = []
  page.on('pageerror',error => errors.push(error.message))
  const button = (name, root=page) => root.getByRole('button',{name,exact:true}).first()
  const click = (name,root=page) => button(name,root).click()
  const link = name => page.getByRole('link',{name,exact:true}).first()
  const dialog = name => page.getByRole('dialog',{name,exact:true})
  const field = name => page.getByLabel(name,{exact:true}).first()
  const see = value => page.getByText(value,{exact:typeof value === 'string'}).first().waitFor()
  const title = name => page.getByRole('heading',{name,exact:true}).first().waitFor()
  const go = route => page.goto(base+'#'+route)
  const state = () => page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
  const requestId = () => new URL(page.url()).hash.split('/').at(-1)
  const receipt = async id => (await state()).requests.find(r => r.id === id)
  const soul = async id => (await state()).souls.find(s => s.id === id)
  const approve = async (name,phases=1) => {
    await page.waitForURL('**/#/request/**')
    const id = requestId()
    for(let phase=0;phase<phases;phase++) await click('Approve and continue')
    await title(name+' · Success')
    return receipt(id)
  }
  const role = async name => {
    await page.locator('.wallet-button').click()
    await dialog('Demo wallet').getByRole('button',{name:new RegExp(name)}).click()
    assert.equal((await page.locator('.wallet-button').textContent()).trim(),name)
  }
  const nav = async name => {
    if(mobile) await click('Open menu')
    await link(name).click()
  }
  const shot = async name => {
    await page.evaluate(()=>window.scrollTo(0,0))
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name)
    await page.screenshot({path:resolve(out,'paid-'+width+'-'+name+'.jpg'),type:'jpeg',quality:86,fullPage:true})
  }
  const complete = async label => {
    await click('Identity')
    await field('OC Name').fill(label)
    await click('Export & Complete')
    assert.equal(await dialog('Final OC preview').getByText('Pack completion fees',{exact:true}).count(),0)
    await click('Player Complete')
    return approve('Player Complete',2)
  }
  try {
    await go('/ac/packs/MAKER-TINY/v1')
    await title('Expansion Pack Studio')
    await click('New Pack draft')
    await field('Pack name').fill('Atlas Signal Pack')
    await field('Style label').fill('Atlas Visor')
    await field('Upload Pack PNG').setInputFiles('dist/assets/layers/gear-c.png')
    await button('Atlas Visor').waitFor()
    await page.getByRole('tab',{name:'Access & completion',exact:true}).click()
    await field('Price per Soul (demo USDC)').fill('6')
    assert.equal(await field('Pack completion policy').count(),0)
    await click('Review Pack publication')
    await see('Current holders of a compatible Soul with an enabled Wardrobe')
    await shot('terms')
    await click('Publish Pack')
    const publish = await approve('Publish Expansion Pack',2)
    const pack = publish.results.packId
    await see('MAKER-TINY · V1')
    await shot('publish')
    await click('Open buyer page')
    const offer = '/so/pack/'+pack
    assert(page.url().endsWith('#'+offer))

    await go('/ac/maker/MAKER-TINY')
    await click('Publish')
    await click('Continue to publish')
    const makerV2 = await approve('Publish Maker',2)
    assert.equal(makerV2.results.version,2)
    await go(offer)

    // The buyer cannot act as the publisher, and has no Soul yet.
    await role('Market Buyer')
    await see(/This wallet has no compatible Soul/)
    assert.equal(await button('Review Pack purchase').count(),0)
    assert.equal(await button('Pause new purchases').count(),0)
    await shot('no-soul')
    await click('Create a compatible Soul')
    assert(page.url().endsWith('#/ac/player/MAKER-TINY/v1'))
    await click('Start making')
    await click('Expansion Packs')
    await page.locator('section.panel').filter({hasText:'Atlas Signal Pack'}).filter({has:button('Pack details')})
      .getByRole('button',{name:'Pack details',exact:true}).click()
    await see(/Complete your OC to receive a Soul/)
    assert.equal(await button('Review Pack purchase').count(),0)
    assert.equal(await button('Show Pack Styles').count(),0)
    await shot('player')
    const minted = await complete('Atlas Buyer Soul')
    const ownBuyerSoul = minted.results.soulId
    await click('Open Wardrobe')
    assert(page.url().endsWith('#/so/wardrobe/'+ownBuyerSoul))
    await click('Browse Pack access')
    await field('Choose Expansion Pack').selectOption(pack)
    await click('Open Pack offer')
    assert.equal(await field('Compatible Soul').inputValue(),ownBuyerSoul)
    assert(await button('Review Pack purchase').isEnabled())

    // Seller has a seeded V1 Soul and creates a second one through Player.
    await role('OC Owner')
    await go('/ac/player/MAKER-TINY/v1')
    await click('Start making')
    const mintedSecond = await complete('Atlas Seller Second')
    await go('/ac/player/MAKER-TINY/v2')
    await click('Start making')
    const wrongVersion = await complete('Atlas Seller V2')
    assert.equal((await soul(wrongVersion.results.soulId)).makerVersion,2)
    const target = 'SOUL-DEMO-TINY'
    await go(offer+'/'+wrongVersion.results.soulId)
    await see('Choose a Soul from this exact Maker release.')
    assert.equal(await button('Review Pack purchase').count(),0)
    await shot('wrong-version')
    await go(offer)
    const select = field('Compatible Soul')
    assert.deepEqual((await select.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value))).sort(),
      ['',target,mintedSecond.results.soulId].sort())
    await select.selectOption(target)
    await click('Review Pack purchase')
    await see(new RegExp(target))
    await shot('purchase')
    const purchaseId = requestId()
    const balanceBeforePurchase = (await state()).balances.player
    await click('Cancel review')
    await see('Review cancelled')
    assert.equal((await state()).balances.player,balanceBeforePurchase)
    assert.equal((await soul(target)).packPasses?.[pack],undefined)
    assert.equal((await receipt(purchaseId)).receipts.length,0)
    await shot('cancelled')
    await page.reload()
    await click('Resume original request')
    assert.equal(requestId(),purchaseId)
    await field('Simulated wallet response').selectOption('unknown')
    await click('Approve and continue')
    await see('Result unknown')
    await role('Market Buyer')
    await title('Saved request')
    assert.equal(await button('Query original transaction').count(),0)
    await role('OC Owner')
    await page.reload()
    await click('Query original transaction')
    await title('Purchase Pack for Soul · Success')
    const purchase = await receipt(purchaseId)
    assert.equal(purchase.receipts.length,1)
    assert.equal((await state()).balances.player,balanceBeforePurchase-6)
    const pass = (await soul(target)).packPasses[pack]
    assert.deepEqual([pass.id,pass.soulId,pass.paid],[purchase.results.passId,target,6])
    assert.equal((await soul(mintedSecond.results.soulId)).packPasses?.[pack],undefined)
    await click('View Pack for this Soul')
    assert.equal(await select.inputValue(),target)
    assert.equal(await button('Review Pack purchase').count(),0)
    await select.selectOption(mintedSecond.results.soulId)
    assert(await button('Review Pack purchase').isEnabled())
    await shot('other-soul')
    await select.selectOption(target)
    await click('Open Soul Wardrobe')
    await click('Attach Pack definition')
    const attached = await approve('Attach Pack definition')
    await link('Return to original page').click()
    await click('Choose slot for this Style')
    await click('Atlas Visor')
    await click('Review & apply look')
    await click('Review equipment request')
    const equipped = await approve('Apply equipment')
    await link('Return to original page').click()
    await page.reload()
    await click('Choose slot for this Style')
    await see('Current · Atlas Visor')
    const worn = (await soul(target)).equipment.gear
    assert(worn.startsWith(pack+'/'))

    await nav('My Souls')
    const card = page.locator('article.portfolio-row').filter({hasText:target})
    assert.deepEqual(await card.getByRole('button').allTextContents(),['Manage','Sell'])
    await click('Sell',card)
    await see(new RegExp(pack+' · Currently worn'))
    await see(/Worn paid Pack styles stay in place/)
    await shot('listing')
    await click('Continue to wallet review',dialog('List Soul'))
    const listing = await approve('List Soul')
    assert.equal((await soul(target)).equipment.gear,worn)
    await role('Market Buyer')
    await nav('Market')
    await field('Search market').fill(target)
    await link('View').click()
    await click('Buy Soul')
    await see(new RegExp(pack+' · Currently worn'))
    await see(/Use the included Pack styles/)
    await shot('buyer-confirm')
    await click('Prepare purchase request',dialog('Review purchase'))
    const sale = await approve('Buy Soul')
    assert.equal(sale.results.assetId,target)
    const delivered = await soul(target)
    assert.deepEqual([delivered.owner,delivered.epoch,delivered.makerVersion,delivered.equipment.gear],['buyer',1,1,worn])
    assert.deepEqual(delivered.packPasses[pack],pass)
    assert(delivered.attachedPacks.includes(pack))
    await click('View asset')
    await click('Open Wardrobe')
    await click('Browse Pack access')
    await field('Choose Expansion Pack').selectOption(pack)
    await click('Choose slot for this Style')
    await see('Current · Atlas Visor')
    await shot('received')

    // Confirm the new owner can modify the inherited selection with the same Pass.
    const buyerBalanceAfterSale = (await state()).balances.buyer
    await click('Unequip Gear')
    const cleared = await soul(target)
    assert.equal(cleared.equipment.gear,'none')
    assert.equal(cleared.revision,delivered.revision+1)
    const unequipped = (await state()).requests.find(r =>
      r.kind === 'equip' && r.actor === 'buyer' && r.payload.id === target && r.payload.look.gear === 'none')
    assert.equal(unequipped.receipts[0].amount,.02)
    await click('Atlas Visor')
    await click('Review & apply look')
    await click('Review equipment request')
    const reapplied = await approve('Apply equipment')
    assert.equal(reapplied.receipts[0].amount,.02)
    await link('Return to original page').click()
    await page.reload()
    await click('Browse Pack access')
    await field('Choose Expansion Pack').selectOption(pack)
    await click('Choose slot for this Style')
    await see('Current · Atlas Visor')
    const restored = await soul(target)
    assert.equal(restored.equipment.gear,worn)
    assert.equal(restored.revision,delivered.revision+2)
    assert.deepEqual(restored.packPasses[pack],pass)
    assert.equal((await state()).balances.buyer,Math.round((buyerBalanceAfterSale-.04)*100)/100)
    assert.equal((await state()).requests.filter(r=>r.kind==='packAccess' && r.payload.soulId===target).length,1)
    await shot('reapplied')

    await go(offer+'/'+target)
    await see(pass.id)
    assert.equal(await button('Review Pack purchase').count(),0)
    assert.equal((await soul(ownBuyerSoul)).packPasses?.[pack],undefined)
    assert.equal((await state()).packUsage[pack],undefined)
    await role('OC Owner')
    await go('/request/'+purchase.id)
    await see(pass.id)
    await click('Open Soul Wardrobe')
    await see(/Connect the current owner/)
    assert.deepEqual(errors,[])
    return {width,pack,pass:pass.id,target,ownBuyerSoul,otherSellerSoul:mintedSecond.results.soulId,wrongVersion:wrongVersion.results.soulId,
      requests:{ makerV2:makerV2.id,publish:publish.id,minted:minted.id,purchase:purchase.id,attached:attached.id,equipped:equipped.id,listing:listing.id,sale:sale.id,unequipped:unequipped.id,reapplied:reapplied.id },
      worn,receivedRevision:delivered.revision,finalRevision:restored.revision,buyerBalanceAfterSale,purchasePrice:purchase.receipts[0].amount,salePrice:sale.receipts[0].amount,balances:(await state()).balances}
  } catch(error) {
    console.error(width,page.url(),(await page.locator('body').innerText()).slice(0,4500))
    throw error
  } finally { await context.close() }
}
