import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const { upgradeState } = await import(pathToFileURL(process.env.CLARITY_SOURCE + '/src/model.js'))
const origin = new URL(process.env.CLARITY_ORIGIN)
assert(['127.0.0.1','localhost'].includes(origin.hostname))
const output = process.env.CLARITY_OUTPUT
await mkdir(output,{recursive:true})
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const checks = []
const errors = []
try {
  for (const width of [1440,390,320]) {
    const context = await browser.newContext({viewport:{width,height:width===1440?1000:844}})
    const page = await context.newPage()
    page.setDefaultTimeout(9000)
    page.on('pageerror',error=>errors.push(error.message))
    const click = name => page.getByRole('button',{name,exact:true}).first().click()
    const db = () => page.evaluate(()=>JSON.parse(localStorage.getItem('ac-so-journey-v1')))
    const shot = async name => {
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      assert.doesNotMatch(await page.locator('main').innerText(),/v3 visual reference extension|prototype extension|\bDLC\b/i)
      await page.locator('.toast').waitFor({state:'hidden'})
      await page.screenshot({path:output+'/'+width+'-'+name+'.png',fullPage:true,animations:'disabled'})
    }
    await page.goto(origin.href)
    await page.locator('a[href="#/so/home"]').first().click()
    await page.locator('.wallet-button').click()
    await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/OC Owner/}).click()
    const mine = page.locator('a[href="#/so/mine"]:visible')
    if (!await mine.count()) await click('Open menu')
    await mine.first().click()
    const row = page.locator('.portfolio-row').filter({has:page.getByText('SOUL-DEMO-TINY',{exact:true})})
    assert.deepEqual(await row.locator('button,a').allTextContents(),['Manage','Sell'])
    await row.getByRole('button',{name:'Manage',exact:true}).click()
    await click('Open Wardrobe')
    const before = await db()
    await click('Original cover')
    await page.getByRole('img',{name:'Original Soul cover',exact:true}).waitFor()
    await shot('original-cover')
    await click('Current outfit')
    await page.getByRole('img',{name:'Current outfit',exact:true}).waitFor()
    await page.getByText('Private saved outfits',{exact:true}).click()
    await page.getByText('Save named outfits to try on later. Public Showcase is managed from Soul details.',{exact:true}).waitFor()
    await shot('private-outfits')
    await click('Public Showcase')
    await page.getByRole('region',{name:'Public Showcase'}).waitFor()
    assert.deepEqual(await db(),before)
    const upgradedBefore = upgradeState(structuredClone(before))
    await click('Open Showcase')
    assert.equal((await db()).souls.find(s=>s.id==='SOUL-DEMO-TINY').showcaseOpen,true)
    await shot('owner-showcase')
    await click('Close Showcase')
    assert.deepEqual(await db(),upgradedBefore)
    await click('Open Wardrobe')
    await page.getByText('Private saved outfits',{exact:true}).click()
    await click('Unlock private loadouts')
    await page.getByLabel('Loadout name',{exact:true}).fill('Private outfit ' + width)
    await click('Save current loadout')
    await page.waitForURL('**/#/request/**')
    const saveId = new URL(page.url()).hash.split('/').at(-1)
    await click('Approve and continue')
    await click('Approve and continue')
    await page.getByRole('heading',{name:'Save current loadout · Success',exact:true}).waitFor()
    const saved = await db()
    const savedSoul = saved.souls.find(s=>s.id==='SOUL-DEMO-TINY')
    const originalSoul = upgradedBefore.souls.find(s=>s.id==='SOUL-DEMO-TINY')
    for (const key of ['equipment','equippedItems','equippedStyles','equippedTints','revision','cover','owner','showcaseOpen']) {
      assert.deepEqual(savedSoul[key],originalSoul[key],key)
    }
    assert.equal(savedSoul.loadouts.length,1)
    assert.deepEqual(savedSoul.loadouts[0].look,originalSoul.equipment)
    assert.deepEqual(saved.items,upgradedBefore.items)
    const savedRequest = saved.requests.find(row=>row.id===saveId)
    assert.deepEqual(savedRequest.receipts.map(row=>row.amount),[.02,.02])
    await click('Return to original page')
    await page.getByText('Private saved outfits',{exact:true}).click()
    await click('Unlock private loadouts')
    await page.getByText('Private outfit ' + width,{exact:true}).waitFor()
    await shot('private-saved-reference')
    await click('View')
    await page.getByText('Apply all slots in one wallet transaction. Current access and component availability are checked before signing; an empty loadout removes all equipment selections.',{exact:true}).waitFor()
    await shot('misleading-saved-outfit-action')
    const beforeApply = await db()
    await click('Apply to Soul')
    await page.getByRole('img',{name:'Try-on preview',exact:true}).waitFor()
    await page.getByRole('button',{name:'Wear and save',exact:true}).waitFor()
    assert.deepEqual(await db(),beforeApply)
    await shot('apply-only-enters-unsaved-preview')
    checks.push({width,soulId:'SOUL-DEMO-TINY',originalCover:true,currentOutfit:true,
      privateOutfitsEntry:true,ownerShowcaseOpenClose:true,navigationViewsReadOnly:true,
      savedOutfitMismatch:{button:'Apply to Soul',promise:'Apply all slots in one wallet transaction',actual:'unsaved try-on preview',ledgerUnchanged:true},
      baselineMigration:{earnings:upgradedBefore.earnings,soulWardrobeCustody:upgradedBefore.soulWardrobeCustody},
      privateSave:{request:saveId,fees:savedRequest.receipts.map(row=>row.amount),outfitUnchanged:true,itemsUnchanged:true}})
    await context.close()
  }
  assert.deepEqual(errors,[])
  await writeFile(output+'/results.json',JSON.stringify({
    origin:origin.href,browser:browser.version(),checks,errors,
  },null,2)+'\n')
} finally {
  await browser.close()
}
