import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:8879/')
const output = process.env.JOURNEY_QA_OUTPUT || 'qa/screens/player-paid-pack'
const freeze = process.env.JOURNEY_QA_FREEZE ? JSON.parse(await readFile(process.env.JOURNEY_QA_FREEZE,'utf8')) : null
const artifacts = {
  app:'app.js', theme:'theme.css', entry:'journeys/index.html', catalog:'journeys/catalog.json', manifest:'journeys/manifest.json',
}
const fingerprints = Object.fromEntries(await Promise.all(Object.values(artifacts).map(async path => {
  const response = await fetch(new URL(path,origin))
  assert(response.ok,path)
  return [path,createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')]
})))
if (freeze) {
  assert.match(freeze.commit,/^[a-f0-9]{40}$/)
  assert.match(freeze.archiveSha256,/^[a-f0-9]{64}$/)
  for (const [kind,path] of Object.entries(artifacts)) {
    assert.equal(fingerprints[path],freeze.fingerprints[kind],path + ' differs from freeze ' + freeze.commit)
  }
}
await mkdir(output,{recursive:true})
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
const readbacks = []
const errors = []
const pack = 'PACK-ARCHIVE'
const offer = '/so/pack/' + pack
const v1 = '/ac/player/MAKER-TINY/v1'
const v2 = '/ac/player/MAKER-TINY/v2'
const noSoul = /This wallet has no compatible Soul|Acquire or complete a compatible Soul/
const unavailableSoul = /The (requested|selected) Soul is unavailable/
const wrongRelease = /This Soul does not match this exact release|The requested Soul is unavailable/
const createTarget = /^(Create a compatible Soul(?: in Player)?|Open compatible Player)$/
const reviewPack = /^Review (Paid )?Pack purchase$/i
const paidReceipt = /^(Purchase Pack access|Purchase Paid Pack) · Success$/i
const openSoulWardrobe = /^Open (Soul Wardrobe|Wardrobe · Pack Target A)$/i

async function replay(width) {
  const context = await browser.newContext({viewport:{width,height:width === 1440 ? 1000 : 844}})
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(10000)
    page.on('pageerror',error=>errors.push(error.message))
    const button = name => page.getByRole('button',{name,exact:true}).first()
    const click = name => button(name).click()
    const see = name => page.getByText(name,{exact:typeof name === 'string'}).first().waitFor()
    const go = route => page.goto(new URL('#' + route,origin).href)
    const pick = (label,value) => page.getByLabel(label,{exact:true}).first().selectOption(value)
    const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const snap = async (name,target) => {
      if (target) await target.scrollIntoViewIfNeeded()
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
      await page.screenshot({path:output + '/' + width + '-' + name + '.jpg',quality:84,animations:'disabled'})
    }
    const role = async name => {
      await page.locator('.wallet-button').click()
      await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    }
    const receipt = async name => {
      await page.getByRole('heading',{name:typeof name === 'string' ? name + ' · Success' : name,exact:true}).waitFor()
      const id = new URL(page.url()).hash.split('/').at(-1)
      return (await db()).requests.find(row => row.id === id)
    }
    const settle = async (name,phases=1) => {
      await page.waitForURL('**/#/request/*')
      for (let i=0;i<phases;i++) await click('Approve and continue')
      return receipt(name)
    }
    const complete = async name => {
      await click('Identity')
      await page.getByLabel('OC Name',{exact:true}).fill(name)
      await click('Export & Complete')
      assert.equal(await page.getByText('Pack completion fees',{exact:true}).count(),0)
      await click('Player Complete')
      const r = await settle('Player Complete',2)
      assert.deepEqual(r.payload.attachedPacks,[])
      return r
    }
    const catalogue = page.locator('.tiles article').filter({hasText:'Archive Expedition Pack'})
    await go('/so/market/packs')
    await role('Market Buyer')
    await catalogue.locator('a[href="#' + offer + '"]').click()
    await see(noSoul)
    assert.equal(await button(reviewPack).count(),0)
    await snap('01-no-soul',button(createTarget))
    await click(createTarget)
    const sourcePath = new URL(page.url()).hash
    assert(['#' + v1,'#' + v1 + '/' + pack].includes(sourcePath))
    await click('Start making')
    if (sourcePath.endsWith('/v1')) {
      await click('Expansion Packs')
      await click('Pack details')
    }
    await page.getByRole('img',{name:'Archive Expedition Pack',exact:true}).waitFor()
    assert.equal(await button('Show Pack Styles').count(),0)
    assert.equal(await button(reviewPack).count(),0)
    await snap('02-player-preview',button(/View paid Pack offer/i))
    const first = await complete('Pack Target A')
    const firstId = first.results.soulId
    assert.deepEqual(first.receipts.map(row=>row.amount),[.04,.06])
    const created = await db()
    const baseEquipment = created.souls.find(row=>row.id === firstId).equipment
    const playerDraft = created.players['buyer/MAKER-TINY']
    const resumePack = await button('Continue to Pack offer').count() > 0
    if (resumePack) {
      await snap('02b-continue-to-pack',button('Continue to Pack offer'))
      await click('Continue to Pack offer')
    }
    else {
      if (await button('Browse Packs for this Soul').count()) await click('Browse Packs for this Soul')
      else {
        await click('Open in Soulidity')
        await click('Open Wardrobe')
      }
      await click('Browse Pack access')
      await pick('Choose Expansion Pack',pack)
      await click('Open Pack offer')
    }
    assert.equal(new URL(page.url()).hash,'#' + offer + '/' + firstId)
    assert.equal(await page.getByLabel('Target Soul',{exact:true}).inputValue(),firstId)
    await click(reviewPack)
    await see('Pack Target A · ' + firstId)
    await snap('03-soul-purchase-review')
    await click('Cancel review')
    assert.equal((await db()).balances.buyer,99.9)
    await role('OC Owner')
    await button('Switch to the preparing demo wallet').waitFor()
    assert.equal(await button('Approve and continue').count(),0)
    await snap('04-wrong-wallet')
    await role('Market Buyer')
    await click('Resume original request')
    await pick('Simulated wallet response','unknown')
    await click('Approve and continue')
    await see('Result unknown')
    const pending = await db()
    assert.equal(pending.balances.buyer,99.9)
    assert.equal(pending.souls.find(row=>row.id === firstId).packPasses?.[pack],undefined)
    await page.reload()
    await click('Query original transaction')
    const purchase = await receipt(paidReceipt)
    assert.equal(purchase.payload.soulId,firstId)
    assert.deepEqual(purchase.receipts.map(row=>row.amount),[4])
    assert.equal((await db()).balances.buyer,95.9)
    await snap('05-pack-receipt')
    await click(openSoulWardrobe)
    const purchased = (await db()).souls.find(row=>row.id === firstId)
    assert.deepEqual(purchased.equipment,baseEquipment)
    if (!purchased.attachedPacks.includes(pack)) {
      await click('Attach Pack definition')
      await settle('Attach Pack definition')
      await click('Return to original page')
    }
    await click('Choose slot for this Style')
    await click('Archive Expedition Pack')
    await click('Replace selected')
    await page.reload()
    await click('Gear slot')
    await see('Current · Archive Expedition Pack')
    const applied = await db()
    const appliedEquipment = applied.souls.find(row=>row.id === firstId).equipment
    assert.deepEqual(appliedEquipment,{...baseEquipment,gear:pack})
    assert.deepEqual(applied.players['buyer/MAKER-TINY'],playerDraft)
    await snap('06-paid-style-equipped',page.getByText('Current · Archive Expedition Pack',{exact:true}))
    await go(v1)
    await click('Export & Complete')
    await click('Start another OC')
    const second = await complete('Pack Target B')
    const secondId = second.results.soulId
    assert.notEqual(firstId,secondId)
    await go(offer)
    await pick('Target Soul',secondId)
    assert(await button(reviewPack).isVisible())
    assert.equal(await button(openSoulWardrobe).count(),0)
    assert.equal((await db()).souls.find(row=>row.id === secondId).packPasses?.[pack],undefined)
    await snap('07-second-soul-requires-access',button(reviewPack))
    await pick('Target Soul',firstId)
    assert(await button(openSoulWardrobe).isVisible())
    assert.equal(await button(reviewPack).count(),0)

    await role('Maker Creator')
    await go('/ac/maker/MAKER-TINY')
    await page.getByRole('tab',{name:'Commerce'}).click()
    await page.getByLabel('Access fee',{exact:true}).fill('2.35')
    await page.getByLabel('Player Complete fee',{exact:true}).fill('0.25')
    await click('Publish')
    await click('Continue to publish')
    const makerRelease = await settle('Publish Maker',2)
    assert.equal(makerRelease.results.version,2)
    await role('Market Buyer')
    await go(v2)
    const license = page.getByRole('dialog',{name:'TINY man'})
    await license.getByText('2.35 demo USDC',{exact:true}).waitFor()
    assert.equal(await button('Start making').count(),0)
    await click('Get Maker access')
    const makerAccess = await settle('Maker access')
    assert.equal(makerAccess.payload.version,2)
    assert.equal(makerAccess.receipts[0].amount,2.35)
    await click('Return to original page')
    assert.equal(new URL(page.url()).hash,'#' + v2)
    await click('Start making')
    const third = await complete('Incompatible V2 Soul')
    assert.deepEqual(third.receipts.map(row=>row.amount),[.04,.31])

    await go(offer + '/' + third.results.soulId)
    await see(wrongRelease)
    const options = await page.getByLabel('Target Soul',{exact:true}).first().locator('option').evaluateAll(nodes=>nodes.map(node=>node.value).filter(Boolean))
    assert.deepEqual(new Set(options),new Set([firstId,secondId]))
    assert.equal(await button(reviewPack).count(),0)
    await snap('08-wrong-release',page.getByLabel('Target Soul',{exact:true}).first())
    await role('OC Owner')
    await see(unavailableSoul)
    await go(offer + '/' + firstId)
    await see(unavailableSoul)
    assert.equal(await button(openSoulWardrobe).count(),0)
    const state = await db()
    const exact = state.souls.find(row=>row.id === firstId)
    assert.equal(exact.packPasses[pack].id,purchase.results.passId)
    assert.equal(state.entitlements['buyer/' + pack],undefined)
    assert.equal(state.packUsage[pack],undefined)
    readbacks.push({width,offer,firstId,secondId,v2Soul:third.results.soulId,options,firstComplete:first.id,packRequest:purchase.id,pass:purchase.results.passId,
      paid:{complete:first.receipts.map(row=>row.amount),pack:purchase.receipts[0].amount,makerAccess:makerAccess.receipts[0].amount,v2Complete:third.receipts.map(row=>row.amount)},
      wardrobe:{beforePurchase:baseEquipment,afterPurchase:purchased.equipment,afterEquip:appliedEquipment,playerDraftPreserved:true},
      resumePack,wrongWalletBlocked:true})
  } finally {
    await context.close()
  }
}
try {
  for (const width of [1440,390]) await replay(width)
  assert.deepEqual(errors,[])
  await writeFile(output + '/results.json',JSON.stringify({origin:origin.href,browser:browser.version(),fingerprints,
    ...(freeze ? { freeze:{commit:freeze.commit,archiveSha256:freeze.archiveSha256} } : {}),readbacks},null,2) + '\n')
  console.log(JSON.stringify(readbacks,null,2))
} finally {
  await browser.close()
}
