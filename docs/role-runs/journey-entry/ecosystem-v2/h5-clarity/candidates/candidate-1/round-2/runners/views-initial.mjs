import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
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
    await click('Open Showcase')
    assert.equal((await db()).souls.find(s=>s.id==='SOUL-DEMO-TINY').showcaseOpen,true)
    await shot('owner-showcase')
    await click('Close Showcase')
    assert.deepEqual(await db(),before)
    checks.push({width,soulId:'SOUL-DEMO-TINY',originalCover:true,currentOutfit:true,
      privateOutfitsEntry:true,ownerShowcaseOpenClose:true,navigationViewsReadOnly:true})
    await context.close()
  }
  assert.deepEqual(errors,[])
  await writeFile(output+'/results.json',JSON.stringify({
    origin:origin.href,browser:browser.version(),checks,errors,
  },null,2)+'\n')
} finally {
  await browser.close()
}
