import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:8757/'
const scenes = JSON.parse(await readFile('src/journey-scenes.json','utf8'))
const ledgerKey = 'ac-so-journey-v1'
const evidence = 'qa/screens/integrated'
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const hash = async path => {
  const response = await fetch(new URL(path,origin))
  if (!response.ok) return null
  return createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
}
const fingerprints = { app:await hash('app.js'), theme:await hash('theme.css'), entry:await hash('journeys/index.html'), catalog:await hash('journeys/catalog.json') }
const results = [], faults = []
await mkdir(evidence,{recursive:true})

function controls(page) {
  const button = name => page.getByRole('button',{name,exact:true}).first()
  const click = name => button(name).click()
  const link = path => page.locator('a[href="#' + path + '"]').first().click()
  const field = name => page.getByLabel(name,{exact:true}).first()
  const fill = (name,value) => field(name).fill(value)
  const pick = (name,value) => field(name).selectOption(value)
  const see = name => page.getByText(name,{exact:typeof name === 'string'}).first().waitFor({state:'visible'})
  const title = name => page.getByRole('heading',{name,exact:true}).first().waitFor()
  const db = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)),ledgerKey)
  const go = path => page.goto(origin + '#' + path)
  const request = () => new URL(page.url()).hash.split('/').at(-1)
  const role = async name => {
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
    assert.equal(await page.locator('.wallet-button').textContent(),name)
  }
  async function approve(n = 1) {
    for (let i = 0; i < n; i++) await click('Approve and continue')
  }
  async function settle(name,n = 1) {
    await page.waitForURL('**/#/request/**')
    const id = request()
    await approve(n)
    await title(name + ' · Success')
    const row = (await db()).requests.find(r => r.id === id)
    assert.equal(row.status,'complete')
    return row
  }
  const tab = name => page.getByRole('tab',{name,exact:true}).click()
  const file = (label,path) => field(label).setInputFiles(path)
  const layout = async () => {
    const boxes = await page.evaluate(() => {
      const width = innerWidth
      const wallet = document.querySelector('.wallet-button').getBoundingClientRect()
      const menu = document.querySelector('header button[aria-label="Open menu"]')?.getBoundingClientRect()
      const brand = document.querySelector('.header-inner .brand')?.getBoundingClientRect()
      const brandSwitch = document.querySelector('.header-inner .brand-switch')?.getBoundingClientRect()
      return { width, root:document.documentElement.scrollWidth, wallet:[wallet.left,wallet.right], menu:menu?.width ? [menu.left,menu.right] : null,
        headerGap:brand && brandSwitch && brand.bottom > brandSwitch.top && brand.top < brandSwitch.bottom ? brandSwitch.left - brand.right : null }
    })
    assert(boxes.root <= boxes.width + 1, JSON.stringify(boxes))
    assert(boxes.headerGap === null || boxes.headerGap >= -1,JSON.stringify(boxes))
    for (const pair of [boxes.wallet,boxes.menu].filter(Boolean)) assert(pair[0] >= -1 && pair[1] <= boxes.width + 1,JSON.stringify(boxes))
  }
  return { page, button, click, link, field, fill, pick, see, title, db, go, request, role, approve, settle, tab, file, layout }
}
const wayfinder = '/so/soul/SOUL-WAYFINDER'
const tiny = '/so/soul/SOUL-DEMO-TINY'
const wardrobe = '/so/wardrobe/SOUL-DEMO-TINY'
const player = '/ac/player/MAKER-TINY/v1'
const itemStudio = '/ac/items/MAKER-TINY/v1'
const gear = 'dist/assets/layers/gear-c.png'
const itemPath = '/so/item/ITEM-BODY-B'

async function selectWallet(c,name) {
  await c.role(name)
  await c.page.reload()
  assert.equal(await c.page.locator('.wallet-button').textContent(),name)
}
async function direct(c,name) {
  await c.click('Use Starfarer sample')
  await c.field('Soul Name').fill(name)
  await c.click('Continue')
  await c.click('Load sample content')
  await c.page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Core Truths'))
}
async function createSoul(c,name) {
  await c.click('Continue')
  await c.click('Review fees & continue')
  return (await c.settle(name,2)).results.soulId
}
async function uploadLayers(c,partName) {
  await c.file('Upload base PNG','dist/assets/oc/oc-wayfinder.png')
  await c.click('Add layer Part')
  await c.fill('Layer Part name',partName)
  for (const [name,file] of [['Teal signal','signal-teal.png'],['Amber signal','signal-amber.png']]) {
    await c.fill('New layer name',name)
    await c.file('Upload aligned Part PNG','dist/assets/wardrobe-demo/' + file)
    await c.see(name)
  }
  await c.page.getByRole('switch',{name:'Enable Soul wardrobe'}).click()
  await c.page.getByRole('group',{name:'Behavior for ' + partName}).getByRole('button',{name:'Wardrobe Slot'}).click()
}
async function currentItem(c,id,slot) {
  const actual = (await c.db()).souls.find(soul => soul.id === 'SOUL-DEMO-TINY')
  assert.equal(actual.equippedItems[slot],id)
}
async function buy(c,name) {
  await c.click('Buy ' + name)
  await c.click('Prepare purchase request')
  return c.settle('Buy ' + name)
}
async function list(c,button,title,price) {
  await c.click(button)
  await c.fill('Listing price (demo USDC)',price)
  await c.click('Continue to wallet review')
  return c.settle(title)
}

const flows = {
  async '01-visitor'(c) {
    await c.link(wayfinder)
    await c.click('Try Wardrobe')
    await c.click('Amber signal')
    const before = (await c.db()).souls[1]
    await c.click('Equip')
    assert.deepEqual((await c.db()).souls[1],before)
    await c.click('Soul Character')
    await c.see(/owner and wallets with a matching access grant/)
    assert.equal(await c.button('Delist').count(),0)
    const wallet = c.page.locator('.wallet-button')
    await wallet.focus()
    await c.page.keyboard.press('Enter')
    await c.page.getByRole('dialog',{name:'Demo wallet'}).waitFor()
    await c.page.keyboard.press('Tab')
    await c.page.keyboard.press('Escape')
    assert(await wallet.evaluate(el => document.activeElement === el))
    await c.go(wayfinder)
    await buy(c,'Soul')
    await c.click('View asset')
    assert.equal(await c.page.getByTestId('detail-soul').textContent(),'SOUL-WAYFINDER')
    await c.click('Set up wardrobe')
    await c.click('Use Wayfinder layer example')
    await c.click('Review wardrobe setup')
    await c.click('Create Soul equipment')
    await c.settle('Set up wardrobe',2)
    await c.click('Open Wardrobe')
    await c.click('Amber signal')
    await c.click('Replace selected')
    await c.page.reload()
    await c.see('Current · Amber signal')
    return { soul:'SOUL-WAYFINDER', owner:'buyer' }
  },
  async '02-uploader'(c) {
    await c.fill('Soul Name','Aligned layer OC')
    await c.page.locator('input[type="file"]').first().setInputFiles('dist/assets/oc/oc-wayfinder.png')
    const crop = c.page.getByRole('dialog',{name:'Crop cover image'})
    await crop.waitFor()
    assert(await crop.evaluate(el => el.contains(document.activeElement)))
    await crop.getByRole('button',{name:'Use this crop'}).click()
    await crop.waitFor({state:'hidden'})
    await c.click('Continue')
    await c.click('Load sample content')
    await c.page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Core Truths'))
    await c.click('Continue')
    await c.see('Aligned layer OC')
    await c.click('Review fees & continue')
    const r = await c.settle('Create Soul',2)
    await c.click('View Soul')
    await c.click('Set up wardrobe')
    await uploadLayers(c,'Trail signal')
    await c.click('Review wardrobe setup')
    await c.click('Create Soul equipment')
    await c.settle('Set up wardrobe',2)
    await c.click('Open Wardrobe')
    await c.click('Amber signal')
    await c.click('Replace selected')
    await c.page.reload()
    await c.see('Current · Amber signal')
    const soul = (await c.db()).souls.find(s => s.id === r.results.soulId)
    assert(soul.cover.startsWith('local:'))
    assert.equal(soul.wardrobeSource,'Uploaded layers')
    return { soul:soul.id, source:soul.makerId }
  },
  async '03-maker'(c) {
    await c.click('New OC Maker')
    await c.fill('OC Maker Name','Entry Canvas QA')
    await c.click('Create OC Maker')
    await c.click('Publish')
    await c.click('Continue to publish')
    const r = await c.settle('Publish Maker',2)
    await c.click('Open in Player')
    await c.click('Start making')
    assert((await c.db()).makers.find(m => m.id === r.results.makerId).versions[0].data.composable)
    return r.results
  },
  async '04-player'(c) {
    await c.click('Switch demo wallet')
    await c.page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
    assert.equal(new URL(c.page.url()).hash,'#' + player)
    await c.click('Switch demo wallet')
    await c.page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/OC Owner/}).click()
    await c.click('Start making')
    await c.click('Expansion Packs')
    await c.click('Get access · 4.00 demo USDC')
    const pass = await c.settle('Purchase Pack access')
    await c.click('Return to original page')
    await c.click('Show Pack Styles')
    await c.click('Archive Expedition Pack')
    await c.click('Export & Complete')
    await c.click('Player Complete')
    const r = await c.settle('Player Complete',2)
    await c.click('Open in Soulidity')
    await c.click('Open Wardrobe')
    const row = (await c.db()).souls.find(s => s.id === r.results.soulId)
    assert.equal(row.makerVersion,1)
    assert.equal(row.original.gear,'PACK-ARCHIVE')
    return { soul:row.id,pass:pass.results.passId }
  },
  async '05-item-author'(c) {
    await c.pick('Target wardrobe Part','gear')
    await c.fill('New Product style label','Weather Signal')
    await c.file('Upload Component PNG',gear)
    await c.see('Weather Signal')
    await c.fill('Product name','Weather Signal Product')
    await c.click('Review Item Product')
    await c.click('Prepare storage and publication')
    const r = await c.settle('Publish Item Product',3)
    await c.click('Open Item Product')
    assert(await c.button('Review issuance').isDisabled())
    const target = scenes.find(scene => scene.id === '06-reviewer')
    await c.page.goto(new URL('/?journey=' + target.id + '#' + target.route,origin).href)
    await c.link('/ac/product/' + r.results.productId)
    await c.click('Review open admission')
    await c.click('Continue to wallet review')
    const reviewed = await c.settle('Approve open admission')
    assert.equal(reviewed.results.productId,r.results.productId)
    return { product:r.results.productId, next:'06-reviewer', handoff:reviewed.id }
  },
  async '06-reviewer'(c) {
    await c.link('/ac/product/PRODUCT-DEMO-SIGNAL')
    await c.click('Review open admission')
    await c.click('Continue to wallet review')
    await c.see('PRODUCT-DEMO-SIGNAL')
    await c.see('MAKER-TINY · V1')
    await c.settle('Approve open admission')
    await c.click('Open Item Product')
    await c.role('OC Owner')
    await c.click('Review issuance')
    await c.click('Continue to wallet review')
    const r = await c.settle('Issue owned Item')
    await c.click('Open issued Item')
    await c.click('TINY Starfarer · Wardrobe')
    await c.click('Select Style')
    await c.click('Equip component')
    await currentItem(c,r.results.assetId,'gear')
    await c.role('Maker Creator')
    await c.go('/ac/product/PRODUCT-DEMO-SIGNAL')
    await c.click('Review revocation')
    await c.click('Continue to wallet review')
    await c.see(/Revocation is permanent/)
    await c.settle('Revoke Product admission')
    await c.role('OC Owner')
    await c.go(wardrobe)
    await c.click('Gear slot')
    await currentItem(c,r.results.assetId,'gear')
    await c.click('Unequip Gear')
    await currentItem(c,undefined,'gear')
    assert(await c.button('Select Style').isDisabled())
    return r.results
  },
  async '07-wearer'(c) {
    await c.click('Gear slot')
    await c.click('Archive Visor A')
    assert(await c.button('Review & apply look').isDisabled())
    await c.click('Phantom Scope B')
    await c.click('Review & apply look')
    await c.click('Review equipment request')
    const r = await c.settle('Apply equipment')
    await c.click('Return to original page')
    await c.page.reload()
    await c.click('Gear slot')
    await c.see('Current · Phantom Scope B')
    assert.equal((await c.db()).souls[0].equipment.gear,'b')
    return r.results
  },
  async '08-pack-author'(c) {
    await c.link('/ac/maker/MAKER-TINY')
    await c.tab('Expansion Pack')
    await c.click('Open Expansion Pack Studio')
    await c.click('Use Expedition Pack sample')
    await c.click('Review Pack publication')
    const other = controls(await c.page.context().newPage())
    await other.go('/ac/packs/MAKER-TINY')
    await other.fill('Pack name','Weather Expedition QA')
    await c.see(/Pack draft changed in another tab/)
    assert(await c.button('Publish Pack').isDisabled())
    await other.page.close()
    await c.click('Close')
    await c.click('Review Pack publication')
    await c.click('Publish Pack')
    const r = await c.settle('Publish Expansion Pack',2)
    await c.click('Open Pack release')
    await c.role('Maker Creator')
    await c.click('Review Pack admission')
    await c.settle('Admit Pack to Maker')
    await c.click('Open Pack release')
    await c.role('Market Buyer')
    await c.click('Review Pack purchase')
    const pass = await c.settle('Purchase Pack access')
    await c.click('Open Pack release')
    await c.click('Open compatible Player')
    await c.click('Start making')
    await c.click('Expansion Packs')
    const card = c.page.locator('.player-inspector .panel').filter({hasText:'Weather Expedition QA'})
    await card.getByRole('button',{name:'Show Pack Styles'}).click()
    await c.click('Expedition Gear C · Weather Expedition QA')
    await c.click('Export & Complete')
    await c.click('Player Complete')
    const oc = await c.settle('Player Complete',2)
    assert.equal(oc.payload.makerVersion,1)
    assert(oc.payload.look.gear.startsWith(r.results.packId + '/'))
    return { ...r.results,pass:pass.results.passId,soul:oc.results.soulId }
  },
  async '09-resale'(c) {
    await c.click('Review Pack purchase')
    const pass = await c.settle('Purchase Pack access')
    await c.click('Open Pack release')
    await c.click('Open menu')
    await c.page.getByRole('link',{name:'Market',exact:true}).filter({visible:true}).click()
    await c.link(wayfinder)
    await c.click('Buy Soul')
    await c.click('Prepare purchase request')
    const stale = c.request()
    const seller = controls(await c.page.context().newPage())
    await seller.go(wayfinder)
    await seller.role('Maker Creator')
    await list(seller,'Change price','Update price Soul','13.75')
    await seller.role('Market Buyer')
    await seller.page.close()
    await c.see(/Current price: 13.75/)
    await c.approve()
    await c.click('Review updated quote')
    await c.click('Buy Soul')
    await c.click('Prepare purchase request')
    const current = c.request()
    assert.notEqual(stale,current)
    await c.pick('Simulated wallet response','unknown')
    await c.approve()
    await c.page.reload()
    await c.click('Query original transaction')
    await c.title('Buy Soul · Success')
    const r = (await c.db()).requests.find(row => row.id === current)
    assert.equal(r.receipts.length,1)
    assert.equal(r.results.assetId,'SOUL-WAYFINDER')
    await c.click('View asset')
    await c.click('Set up wardrobe')
    await c.click('Use Wayfinder layer example')
    await c.click('Review wardrobe setup')
    await c.click('Create Soul equipment')
    await c.settle('Set up wardrobe',2)
    await c.click('Open Wardrobe')
    assert.equal((await c.db()).souls.find(s => s.id === 'SOUL-WAYFINDER').owner,'buyer')
    return { stale,current,pass:pass.results.passId,soul:r.results.assetId }
  },
  async '10-oc-grow'(c) {
    await direct(c,'Personal Log OC')
    const soul = await createSoul(c,'Create Soul')
    await c.click('View Soul')
    await c.click('Memory')
    await c.fill('New memory','A second dispatch from the Archive.')
    await c.click('Append memory')
    await c.settle('Append memory')
    await c.click('Open Memory')
    await c.page.getByText('Memory 1',{exact:true}).click()
    await c.see('A second dispatch from the Archive.')
    await c.click('Sprite')
    await c.click('Use TINY Sprite sample')
    await c.click('Append version')
    await c.settle('Append Sprite version')
    await c.click('Return to original page')
    await c.click('Set active')
    await c.settle('Set active Sprite')
    await c.click('Return to original page')
    await c.page.reload()
    await c.see('Active binding')
    assert.equal(await c.page.getByTestId('detail-soul').textContent(),soul)
    await c.click('Open')
    const sprite = c.page.getByRole('dialog',{name:'tiny-starfarer-static.png'})
    await sprite.waitFor()
    const other = controls(await c.page.context().newPage())
    await other.go('/so/home')
    await other.role('Market Buyer')
    await sprite.waitFor({state:'hidden'})
    assert.equal(await c.button('Download PNG').count(),0)
    await other.page.close()
    await c.role('OC Owner')
    await c.click('Set up wardrobe')
    await uploadLayers(c,'Signal overlay')
    await c.click('Review wardrobe setup')
    await c.click('Create Soul equipment')
    await c.settle('Set up wardrobe',2)
    await c.click('Open Wardrobe')
    await c.click('Amber signal')
    await c.click('Replace selected')
    await c.click('Unlock private loadouts')
    await c.fill('Loadout name','Private Archive')
    await c.click('Save current loadout')
    await c.settle('Save current loadout',2)
    await c.click('Return to original page')
    await c.page.reload()
    await c.click('Unlock private loadouts')
    await c.see('Private Archive')
    const bound = (await c.db()).souls.find(row => row.id === soul)
    await c.role('Market Buyer')
    await c.go('/ac/maker/' + bound.makerId + '/composable')
    await c.see('Maker unavailable to this wallet.')
    await c.go('/so/wardrobe/' + soul)
    assert.equal(await c.button('Unlock private loadouts').count(),0)
    await c.role('OC Owner')
    await c.click('Unlock private loadouts')
    await c.see('Private Archive')
    return { soul,source:bound.makerId,loadout:bound.loadouts[0].id }
  },
  async '11-oc-import'(c) {
    await c.click('Continue')
    await c.click('Use Starfarer JSON sample')
    await c.see('Parsed 6 fields from starfarer-import.json.')
    await c.file('Source file',{ name:'replacement.json',mimeType:'application/json',buffer:Buffer.from('{broken') })
    await c.see(/Could not parse replacement.json/)
    await c.click('Continue')
    await c.see('Select and parse a valid source file.')
    await c.file('Source file',{ name:'oc-migration.json',mimeType:'application/json',buffer:Buffer.from('{"name":"Migrated Courier","description":"Existing OC from the Archive.","unmapped":"Old sheet"}') })
    await c.see('Parsed 3 fields from oc-migration.json.')
    await c.click('Continue')
    await c.click('Load sample content')
    await c.page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Core Truths') || [...document.querySelectorAll('textarea')].some(el => el.value.includes('Core Truths')))
    const soul = await createSoul(c,'Import Soul')
    await c.click('View Soul')
    await c.page.getByText('Imported field mapping',{exact:true}).click()
    await c.see('Skipped')
    await c.see('oc-migration.json')
    assert.equal(await c.page.getByTestId('detail-soul').textContent(),soul)
    return { soul }
  },
  async '12-nft-join'(c) {
    await c.page.getByRole('button',{name:/TINY Starfarer Original/}).click()
    await c.click('Continue')
    await c.click('Load sample content')
    await c.page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Core Truths'))
    const soul = await createSoul(c,'Personal Join')
    await c.click('View Soul')
    await c.see('NFT-STARFARER-001')
    await c.click('Soul Character')
    await c.button('Download soul.md').waitFor()
    await c.go('/so/create/join')
    await c.click('Open latest result')
    assert.equal((await c.db()).souls.filter(s => s.nftId).length,1)
    return { soul,nft:'NFT-STARFARER-001' }
  },
  async '13-collection-author'(c) {
    await c.click('Use Collection sample')
    await c.click('Continue')
    await c.pick('Add members','bulk')
    await c.click('Load Starfarer and Wayfinder batch')
    await c.see('2. TINY Wayfinder')
    await c.click('Continue')
    await c.click('Review fees & continue')
    await c.approve(3)
    const id = c.request()
    await c.pick('Simulated wallet response','unknown')
    await c.approve()
    await c.page.reload()
    await c.click('Query original transaction')
    await c.title('Create Collection · Success')
    await c.click('View Collection')
    await c.see('2 issued members')
    const row = (await c.db()).requests.find(r => r.id === id)
    assert.equal(row.receipts.length,4)
    assert.equal(new Set(row.results.members).size,2)
    return row.results
  },
  async '14-collection-right'(c) {
    const right = await buy(c,'Collection Right')
    await c.click('View Collection Right')
    assert.equal(await c.button('Add member').count(),0)
    await c.role('OC Owner')
    await c.link(wayfinder)
    await buy(c,'Soul')
    await c.role('Market Buyer')
    await c.go('/so/mine/activity')
    await c.see('Collection royalty · 0.60 demo USDC')
    await c.click('Withdraw earnings')
    await c.settle('Withdraw demo earnings')
    await c.click('Return to original page')
    assert.equal((await c.db()).withdrawals.buyer,.6)
    return { right:right.results.assetId,withdrawn:.6 }
  },
  async '15-memory-collaborator'(c) {
    await c.click('Use Market Buyer address')
    await c.page.getByRole('checkbox',{name:'Append Memory',exact:true}).check()
    await c.click('Authorize')
    await c.see('append-memory')
    await c.settle('Authorize scoped content access')
    await c.click('Open Memory')
    await selectWallet(c,'Market Buyer')
    await c.see(/can append a new memory/)
    await c.fill('New memory','Dispatch 15 · east relay restored.')
    await c.click('Append memory')
    await c.see('Dispatch 15 · east relay restored.')
    await c.settle('Append memory')
    await c.click('Open Memory')
    assert.equal(await c.page.getByText('Memory 1',{exact:true}).count(),0)
    await c.role('Maker Creator')
    await c.page.getByText('Memory 1',{exact:true}).click()
    await c.see('Dispatch 15 · east relay restored.')
    await c.click('Access')
    await c.click('Revoke all')
    await c.settle('Revoke all access')
    await c.role('Market Buyer')
    await c.go(wayfinder + '/memory')
    assert.equal(await c.button('Append memory').count(),0)
    return { soul:'SOUL-WAYFINDER', memories:(await c.db()).souls[1].memories.length }
  },
  async '16-content-reader'(c) {
    await c.click('Buy reading access · 2.00 demo USDC')
    await c.see('24 hours')
    await c.click('Prepare access request')
    await c.pick('Simulated wallet response','unknown')
    await c.approve()
    const id = c.request()
    await c.page.reload()
    await c.click('Query original transaction')
    await c.title('Purchase content access · Success')
    await c.click('Read unlocked content')
    const saved = c.page.waitForEvent('download')
    await c.click('Download soul.md')
    assert.equal((await saved).suggestedFilename(),'soul.md')
    await c.click('Memory')
    await c.see(/matching access grant/)
    await c.role('NFT Holder')
    await c.click('Soul Character')
    assert.equal(await c.button('Download soul.md').count(),0)
    assert.equal((await c.db()).requests.find(r => r.id === id).receipts.length,1)
    return { request:id,soul:'SOUL-WAYFINDER' }
  },
  async '17-component-trader'(c) {
    await c.link(itemPath)
    await c.see('MAKER-TINY · V1')
    await buy(c,'Component')
    await c.click('View asset')
    await c.click('TINY Starfarer · Wardrobe')
    await c.click('Select Style')
    await c.click('Equip component')
    await currentItem(c,'ITEM-BODY-B','body')
    await c.click('Item details')
    await list(c,'Review unequip and list','List Component','9.50')
    await c.role('Market Buyer')
    await c.go(itemPath)
    await buy(c,'Component')
    await c.click('View asset')
    await c.see('ITEM-BODY-B')
    await currentItem(c,undefined,'body')
    assert.equal((await c.db()).items.find(i => i.id === 'ITEM-BODY-B').owner,'buyer')
    return { item:'ITEM-BODY-B',soul:'SOUL-DEMO-TINY' }
  },
  async '18-soul-seller'(c) {
    await c.go('/so/pack/PACK-ARCHIVE')
    await c.click('Review Pack purchase')
    const pass = await c.settle('Purchase Pack access')
    await c.click('Open Pack release')
    await c.click('Open Wardrobe · TINY Starfarer')
    await c.click('Attach Pack definition')
    await c.settle('Attach Pack definition')
    await c.click('Return to original page')
    await c.click('Choose slot for this Style')
    await c.click('Archive Expedition Pack')
    await c.click('Replace selected')
    await c.go(itemPath)
    await buy(c,'Component')
    await c.click('View asset')
    await c.click('TINY Starfarer · Wardrobe')
    await c.click('Select Style')
    await c.click('Equip component')
    await currentItem(c,'ITEM-BODY-B','body')
    await c.click('Unlock private loadouts')
    await c.fill('Loadout name','Before the sale')
    await c.click('Save current loadout')
    const savedLook = await c.settle('Save current loadout',2)
    await c.go(tiny)
    const listed = await list(c,'List Soul','List Soul','14')
    await c.click('View asset')
    await c.role('Market Buyer')
    await buy(c,'Soul')
    await c.click('View asset')
    await c.click('Open Wardrobe')
    await c.see(/Equipment slots are empty/)
    await c.role('OC Owner')
    await c.go('/so/mine/packs')
    await c.see(pass.results.passId)
    await c.go('/so/mine/components')
    await c.see('ITEM-BODY-B')
    await c.go('/so/mine/activity')
    await c.click('Withdraw earnings')
    await c.settle('Withdraw demo earnings')
    const db = await c.db()
    const row = db.souls.find(s => s.id === listed.results.assetId)
    assert.equal(row.owner,'buyer')
    assert.equal(row.makerVersion,1)
    assert.deepEqual(row.attachedPacks,[])
    assert.deepEqual(row.loadouts,[])
    await c.go('/request/' + savedLook.id)
    await c.title('Save current loadout · Success')
    assert(db.withdrawals.player > 0)
    return { soul:row.id, item:'ITEM-BODY-B', pass:pass.results.passId, proceeds:db.withdrawals.player }
  },
}

async function run(scene) {
  const context = await browser.newContext({viewport:{width:1440,height:960},acceptDownloads:true})
  let page = await context.newPage()
  const entry = '/?journey=' + scene.id + '#' + scene.route
  try {
    if (fingerprints.catalog) {
      await page.goto(new URL('journeys/index.html#' + scene.id,origin).href)
      const roleLink = page.locator('#role-route')
      await roleLink.waitFor()
      const href = await roleLink.getAttribute('href')
      assert(new URL(href,page.url()).href === new URL(entry,origin).href, href)
      const opened = page.waitForEvent('popup')
      await roleLink.click()
      const catalog = page
      page = await opened
      await catalog.close()
    } else await page.goto(new URL(entry,origin).href)
    page.setDefaultTimeout(6500)
    page.on('pageerror',error => faults.push({ scene:scene.id,error:error.message }))
    const c = controls(page)
    await page.locator('.wallet-button').waitFor()
    assert.equal(await page.locator('.wallet-button').textContent(),scene.walletName)
    assert.equal(new URL(page.url()).hash,'#' + scene.route)
    assert(!new URL(page.url()).searchParams.has('journey'))
    for (const width of [1440,390,320]) {
      await page.setViewportSize({width,height:width === 1440 ? 960 : 844})
      await c.layout()
      await page.screenshot({path:evidence + '/' + scene.id + '-entry-' + width + '.png'})
    }
    await page.setViewportSize({width:['02-uploader','07-wearer','09-resale','15-memory-collaborator','16-content-reader'].includes(scene.id) ? 390 : 1440,height:900})
    const readback = await flows[scene.id](c)
    await c.layout()
    await page.screenshot({path:evidence + '/' + scene.id + '-outcome.png'})
    console.log('PASS',scene.id,readback)
    return { id:scene.id, passed:true, entry, readback }
  } catch (error) {
    console.error('FAIL',scene.id,error.message, page.url())
    await page.screenshot({path:evidence + '/' + scene.id + '-failed.png'}).catch(() => {})
    await writeFile(evidence + '/' + scene.id + '-failed.txt',await page.locator('body').innerText().catch(() => ''))
    return { id:scene.id, passed:false, entry, error:error.message, at:page.url() }
  } finally {
    await context.close()
  }
}

try {
  const requested = process.argv.slice(2)
  const selected = scenes.filter(scene => !requested.length || requested.includes(scene.id))
  for (let i = 0; i < selected.length; i += 3) results.push(...await Promise.all(selected.slice(i,i + 3).map(run)))
  await writeFile(evidence + '/results.json', JSON.stringify({ origin,fingerprints,results,faults },null,2) + '\n')
  if (results.some(result => !result.passed) || faults.length) process.exitCode = 1
} finally {
  await browser.close()
}
