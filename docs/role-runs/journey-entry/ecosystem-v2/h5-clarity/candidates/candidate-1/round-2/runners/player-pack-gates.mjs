import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { initialState } from '../src/model.js'

const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:8961/'
const output = process.env.JOURNEY_QA_OUTPUT || 'outputs/player-pack-gates'
const baseline = process.env.QA_BASELINE === '1'
const key = 'ac-so-journey-v1'
const packId = 'PACK-ARCHIVE'
const soulId = 'SOUL-PACK-GATE'
const rows = []
const errors = []
const browser = await chromium.launch({
  executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,
})
await mkdir(output,{recursive:true})

function fixture(kind) {
  const state = initialState()
  state.role = 'buyer'
  if (kind === 'disconnected') state.connected = false
  const soul = structuredClone(state.souls[0])
  Object.assign(soul,{id:soulId,ocId:'OC-PACK-GATE',stateId:'STATE-PACK-GATE',name:'Pack Journey Soul',owner:'buyer'})
  if (kind === 'wrong-maker') soul.makerId = 'MAKER-OTHER'
  if (kind === 'wrong-version') soul.makerVersion = 2
  if (kind === 'no-wardrobe') { soul.original = null; soul.equipment = null }
  if (kind === 'fixed-slot') {
    soul.wardrobeDefinition.explicitEquipment = true
    soul.wardrobeDefinition.parts.find(part => part.key === 'gear').wardrobeMode = 'FIXED'
  }
  if (kind === 'listed') soul.price = 14
  if (kind === 'wrong-holder') { state.role = 'player'; soul.owner = 'player' }
  if (!['disconnected','no-soul','free','included'].includes(kind)) state.souls.push(soul)
  if (kind === 'free') Object.assign(state.packs[0],{accessKind:'FREE',price:0,completion:{mode:'PAID_EVERY_TIME',price:.5}})
  if (kind === 'included') {
    Object.assign(state.packs[0],{accessKind:'INCLUDED_WITH_MAKER',price:0})
    state.makers[0].versions[0].data.accessFee = 2
  }
  if (kind.startsWith('acquire')) {
    Object.assign(soul,{owner:'creator',price:14,name:'Compatible Trail Scout'})
    if (kind === 'acquire-inherited') {
      soul.packPasses[packId] = {id:'PASS-INHERITED-GATE',packId,soulId}
      soul.attachedPacks = [packId]
    }
  }
  return state
}

async function run(kind,width) {
  const state = fixture(kind)
  const context = await browser.newContext({viewport:{width,height:width === 1440 ? 1000 : 844}})
  await context.addInitScript(({key,state}) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(state))
  },{key,state})
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror',error => errors.push(error.message))
  const button = name => page.getByRole('button',{name,exact:typeof name === 'string'}).first()
  const click = name => button(name).click()
  const see = name => page.getByText(name,{exact:typeof name === 'string'}).first().waitFor()
  const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),key)
  const shot = async name => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.screenshot({path:output + '/' + width + '-' + kind + '-' + name + '.jpg',quality:86,animations:'disabled'})
  }
  const settle = async title => {
    await page.waitForURL('**/#/request/**')
    await click('Approve and continue')
    await page.getByRole('heading',{name:title + ' · Success',exact:true}).waitFor()
    return (await db()).requests.find(row => row.id === new URL(page.url()).hash.split('/').at(-1))
  }
  try {
    await page.goto(origin + '#/so/market')
    await click('Packs')
    await page.locator('.tiles article').filter({hasText:'Archive Expedition Pack'}).locator('a').first().click()
    const field = page.getByLabel('Target Soul',{exact:true})
    if (await field.count() && !['disconnected','no-soul','free','included'].includes(kind)) {
      const options = await field.locator('option').evaluateAll(nodes => nodes.map(node => node.value))
      if (options.includes(soulId)) await field.selectOption(soulId)
    }
    if (kind === 'wrong-holder' && !baseline) {
      await page.locator('.wallet-button').click()
      await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
      await see('This Soul is held by OC Owner. Connect its current holder to buy a Pack for it.')
    }
    if (baseline) {
      await shot('before')
      rows.push({kind,width,route:new URL(page.url()).hash,fixture:true})
      return
    }
    const expected = {
      disconnected:'Connect your wallet to choose a Soul for this Pack.',
      'no-soul':'You have no Souls in this wallet. Create or buy a compatible Soul before purchasing this Pack.',
      'wrong-maker':'This Soul comes from a different Maker.',
      'wrong-version':'This Soul uses V2. This Pack requires V1.',
      'no-wardrobe':'This Soul has no enabled wardrobe.',
      'fixed-slot':'This wardrobe has no compatible gear slot.',
      listed:'This Soul is listed for sale. Delist it before buying or wearing Pack styles.',
    }[kind]
    if (expected) await see(expected)
    await shot('after')
    if (!kind.startsWith('acquire') && !['free','included'].includes(kind)) {
      assert.equal(await button('Review Paid Pack purchase').count(),0)
      assert.equal((await db()).requests.length,0)
      assert.equal((await db()).balances.buyer,100)
    }
    if (kind === 'listed') {
      await click('Manage listing')
      await click('Delist')
      await click('Continue to wallet review')
      const delisted = await settle('Delist Soul')
      await click('Continue to Pack offer')
      assert.equal(await field.inputValue(),soulId)
      assert(await button('Review Paid Pack purchase').isVisible())
      rows.push({kind,width,delisted:delisted.id,soul:soulId,returnedToPack:true})
    } else if (kind === 'free' || kind === 'included') {
      assert.equal(await button('Review Paid Pack purchase').count(),0)
      await click(kind === 'free' ? 'Claim free Pack' : 'Get Maker access')
      const receipt = await settle(kind === 'free' ? 'Claim Pack access' : 'Maker access')
      assert.equal(receipt.payload.soulId,undefined)
      assert.equal(receipt.receipts[0].amount,kind === 'free' ? 0 : 2)
      rows.push({kind,width,request:receipt.id,amount:receipt.receipts[0].amount,walletAccess:true})
    } else if (kind.startsWith('acquire')) {
      await click('Find a compatible Soul')
      const card = page.locator('.tiles article').filter({hasText:'Compatible Trail Scout'})
      await card.locator('a').first().click()
      await click('Buy Soul')
      await click('Prepare purchase request')
      const sale = await settle('Buy Soul')
      assert.equal(sale.results.assetId,soulId)
      await shot('soul-receipt')
      await click('Continue to Pack offer')
      assert.equal(await field.inputValue(),soulId)
      if (kind === 'acquire-inherited') {
        assert.equal(await button('Review Paid Pack purchase').count(),0)
      } else {
        await click('Review Paid Pack purchase')
        const purchase = await settle('Purchase Paid Pack')
        assert.equal(purchase.payload.soulId,soulId)
        await click('View Paid Pack offer')
      }
      await click('Open Soul wardrobe')
      assert.equal(new URL(page.url()).hash,'#/so/wardrobe/' + soulId + '/' + packId)
      const held = await db()
      assert(held.souls.find(soul => soul.id === soulId).packPasses[packId])
      const purchaseCount = held.requests.filter(row => row.kind === 'packAccess').length
      assert.equal(purchaseCount,kind === 'acquire-inherited' ? 0 : 1)
      const previous = held.souls.find(soul => soul.id === soulId).equipment
      await click('Gear slot')
      await click('Try on Archive Expedition Pack')
      assert.deepEqual((await db()).souls.find(soul => soul.id === soulId).equipment,previous)
      await click('Wear and save')
      await page.getByRole('dialog',{name:'Wear and save',exact:true}).getByRole('button',{name:'Continue to wallet review',exact:true}).click()
      await click('Approve and continue')
      await click('Return to original page')
      await page.reload()
      await click('Gear slot')
      await page.getByRole('region',{name:'Wearing in selected slot'}).getByText('Archive Expedition Pack',{exact:true}).waitFor()
      const saved = await db()
      assert.deepEqual(saved.souls.find(soul => soul.id === soulId).equipment,{...previous,gear:packId})
      assert.equal(saved.balances.buyer,kind === 'acquire-inherited' ? 85.98 : 81.98)
      await shot('same-soul-wardrobe')
      rows.push({kind,width,soul:soulId,sale:sale.id,packPurchaseCount:purchaseCount,pass:held.souls.find(soul => soul.id === soulId).packPasses[packId].id,
        worn:packId,balance:saved.balances.buyer,saveFee:.02})
    } else {
      rows.push({kind,width,message:expected,route:new URL(page.url()).hash,next:await page.getByRole('button').allTextContents(),noRequests:true})
    }
  } finally { await context.close() }
}

try {
  for (const width of [1440,390,320]) {
    for (const kind of ['disconnected','no-soul','wrong-maker','wrong-version','no-wardrobe','fixed-slot','listed','wrong-holder','free','included','acquire','acquire-inherited']) {
      await run(kind,width)
    }
  }
  assert.deepEqual(errors,[])
  const response = await fetch(origin + 'app.js')
  const appSha256 = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
  await writeFile(output + '/readback.json',JSON.stringify({origin,appSha256,baseline,browser:browser.version(),fixtureSource:'initialState with explicit gate and acquisition variations',rows},null,2) + '\n')
  console.log(JSON.stringify({cases:rows.length,appSha256,baseline}))
} finally { await browser.close() }
