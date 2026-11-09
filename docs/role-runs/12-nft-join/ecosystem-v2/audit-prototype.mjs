import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { journeys } from './prototype/journeys.mjs'

const directory = dirname(fileURLToPath(import.meta.url))
const origin = process.env.ROLE12_PROTOTYPE_URL ?? 'http://127.0.0.1:8823/prototype/'
const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const shots = join(directory,'screens')
const screens = new Map(journeys.flatMap(journey => Object.entries(journey.steps)
  .map(([step,data]) => [journey.id + '/' + step,data])))
const expectedScreens = journeys.reduce((sum,journey) => sum + Object.keys(journey.steps).length,0)
assert.equal(screens.size,expectedScreens)
const evidence = new Map([
  ['1440:S05.01/05','p-s05-issuance.png'],
  ['1440:S06.05/02','p-s06-conflict.png'],
  ['1440:S07.01/02','p-s07-verify.png'],
  ['1440:S12.05/01','p-s12-withdraw.png'],
  ['1440:S13.04/01','p-s13-rebind.png'],
  ['390:S07.04/01','p-s07-envelope-390.png'],
  ['320:S13.05/01','p-s13-nonempty-320.png']
])
const errors = []
await mkdir(shots,{recursive:true})
const browser = await chromium.launch({executablePath:chrome,headless:true})

try {
  for (const width of [1440,390,320]) {
    const context = await browser.newContext({viewport:{width,height:width > 600 ? 1060 : 844}})
    const page = await context.newPage()
    page.setDefaultTimeout(6000)
    page.on('pageerror',error => errors.push(error.message))
    page.on('response',response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()) })
    const route = async path => {
      await page.goto(origin + '#' + path)
      await page.waitForFunction(([id,step]) => document.querySelector('#app .eyebrow')?.textContent.startsWith(id + ' · ' + step + ' /'),path.split('/'))
    }
    const actions = page.getByRole('navigation',{name:'当前画面动作'})
    for (const [path,data] of screens) {
      await route(path)
      assert.equal(await page.locator('h1').innerText(),data.title,path)
      assert.equal(await page.locator('nav[aria-label="本情境的画面"] [aria-current]').count(),1,path)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),width,path + ' page width')
      for (const action of data.actions) {
        const target = action.to.includes('/') ? action.to : path.split('/')[0] + '/' + action.to
        assert.ok(screens.has(target),path + ' → ' + target)
        const link = actions.getByRole('link',{name:action.label,exact:true})
        assert.equal(await link.getAttribute('href'),'#' + target,path + ' action ' + action.label)
        assert.equal(await link.isVisible(),true,path + ' action visible')
      }
      const file = evidence.get(width + ':' + path)
      if (file) await page.screenshot({path:join(shots,file),fullPage:true,animations:'disabled'})
    }
    await route('S05.01/01')
    await actions.getByRole('link',{name:'Continue',exact:true}).click()
    assert.equal(await page.getByRole('alert').innerText(),'Select an NFT to continue.')
    const nft = page.getByRole('button',{name:/TINY Starfarer Original/})
    const search = page.getByLabel('Search NFTs')
    await search.fill('wrong-object')
    assert.equal(await nft.count(),0)
    await search.fill('NFT-STARFARER-001')
    await nft.click()
    assert.equal(await nft.getAttribute('aria-pressed'),'true')
    assert.equal(await page.getByRole('alert').count(),0)
    await actions.getByRole('link',{name:'Continue',exact:true}).click()
    await page.getByLabel('Soul Character').fill('Starfarer reads a route journal.')
    await page.getByLabel('Upload memory.md').setInputFiles({
      name:'memory.md',mimeType:'text/markdown',buffer:Buffer.from('The same original memory.')
    })
    await page.getByRole('status').getByText('已读入 memory.md',{exact:true}).waitFor()
    await page.reload()
    assert.equal(await page.getByLabel('Founding Memory').inputValue(),'The same original memory.')
    await actions.getByRole('link',{name:'Back',exact:true}).click()
    assert.equal(await nft.getAttribute('aria-pressed'),'true')
    await actions.getByRole('link',{name:'Continue',exact:true}).click()
    await actions.getByRole('link',{name:'Continue',exact:true}).click()
    await actions.getByRole('link',{name:'Review fees & continue',exact:true}).click()
    await actions.getByRole('link',{name:'Approve and continue',exact:true}).click()
    await actions.getByRole('link',{name:'Sign · result unknown',exact:true}).click()
    assert.equal(await actions.getByText('Retry same request',{exact:true}).count(),0)
    await actions.getByRole('link',{name:'Return to original page',exact:true}).click()
    await actions.getByRole('link',{name:'Resume saved request',exact:true}).click()
    await actions.getByRole('link',{name:'Query original transaction',exact:true}).click()
    await actions.getByRole('link',{name:'Open original receipt',exact:true}).click()
    await actions.getByRole('link',{name:'View Soul',exact:true}).click()
    await page.getByText('Founding Memory',{exact:true}).click()
    assert.ok(await page.getByText('The same original memory.',{exact:true}).isVisible())
    await actions.getByRole('link',{name:'Wardrobe · 交接 10',exact:true}).click()
    assert.ok(await page.locator('dd').getByText('SOUL-00102',{exact:true}).isVisible())
    console.log(width + ' px · ' + screens.size + ' screens and action targets · form, recovery and same-Soul handoff passed')
    await context.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
