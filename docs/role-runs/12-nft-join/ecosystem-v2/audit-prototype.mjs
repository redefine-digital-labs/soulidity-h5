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
  ['320:S13.05/01','p-s13-nonempty-320.png'],
  ['1440:S05.09/01','../pack-owner-2026-11-17/screens/design-incompatible.png'],
  ['390:S05.09/03','../pack-owner-2026-11-17/screens/design-select-s1-390.png'],
  ['390:S12.08/03','../pack-owner-2026-11-17/screens/design-buyer-390.png'],
  ['320:S12.08/04','../pack-owner-2026-11-17/screens/design-seller-320.png']
])
const errors = []
for (const name of evidence.values()) await mkdir(dirname(join(shots,name)),{recursive:true})
const browser = await chromium.launch({executablePath:chrome,headless:true})

try {
  for (const width of [1440,390,320]) {
    const context = await browser.newContext({viewport:{width,height:width > 600 ? 1060 : 844}})
    const page = await context.newPage()
    page.setDefaultTimeout(6000)
    page.on('pageerror',error => errors.push(error.message))
    page.on('response',response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()) })
    await page.goto(origin)
    const route = async path => {
      await page.evaluate(path => { location.hash = path },path)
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
      if (file && (file.startsWith('../') || process.env.ROLE12_REFRESH_BASELINE_SCREENS === '1')) await page.screenshot({path:join(shots,file),fullPage:true,animations:'disabled'})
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
    await actions.getByRole('link',{name:'Overview',exact:true}).click()
    await actions.getByRole('link',{name:'查看 Pack 兼容性',exact:true}).click()
    await page.getByRole('heading',{name:'关联 Soul 的衣柜尚未开启',exact:true}).waitFor()
    await route('S05.08/09')
    await actions.getByRole('link',{name:'查看 Pack 兼容性',exact:true}).click()
    await page.getByRole('heading',{name:'此 Soul 不符合 Pack 条件',exact:true}).waitFor()
    await actions.getByRole('link',{name:'查看可用 Soul',exact:true}).click()
    await actions.getByRole('link',{name:'暂无可用 Soul',exact:true}).click()
    await actions.getByRole('link',{name:'查看取得方式',exact:true}).click()
    await actions.getByRole('link',{name:'返回 Pack 选择',exact:true}).click()
    await actions.getByRole('link',{name:'选择 S1',exact:true}).click()
    await actions.getByRole('link',{name:'持有人已变更',exact:true}).click()
    await page.getByRole('heading',{name:'当前 Soul 持有人待核验',exact:true}).waitFor()
    await actions.getByRole('link',{name:'读回同一 Soul',exact:true}).click()
    await actions.getByRole('link',{name:'查看购入前检查',exact:true}).click()
    await actions.getByRole('link',{name:'选择 S1',exact:true}).click()
    await actions.getByRole('link',{name:'查看购买成功读回',exact:true}).click()
    await actions.getByRole('link',{name:'核对 S2',exact:true}).click()
    await page.getByRole('heading',{name:'S2 单独核价',exact:true}).waitFor()
    await actions.getByRole('link',{name:'Back',exact:true}).click()
    await actions.getByRole('link',{name:'查看 S1 成交后的权益',exact:true}).click()
    await page.getByText('已对 S1 生效，无需再次购买',{exact:true}).waitFor()
    await actions.getByRole('link',{name:'查看切回卖家 A 的结果',exact:true}).click()
    await page.getByRole('heading',{name:'卖家 A · 付款历史',exact:true}).waitFor()
    await context.close()
    console.log(width + ' px · ' + screens.size + ' screens and action targets · forms, recovery, Pack eligibility and custody handoff passed')
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
