import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const origin = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:8929/')
const output = process.env.JOURNEY_QA_OUTPUT || 'qa/screens/ecosystem'
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless:true,
})
const page = await browser.newPage({ viewport:{width:1440,height:960} })
page.setDefaultTimeout(6000)
const entry = new URL('journeys/ecosystem/index.html',origin)
const faults = []
page.on('pageerror',error => faults.push(error.message))
page.on('response',response => { if (response.status() >= 400) faults.push(response.url()) })
await mkdir(output,{recursive:true})

try {
  await page.goto(new URL('journeys/index.html',origin).href)
  await page.getByRole('link',{name:'查找生态与跨角色旅程'}).click()
  await page.locator('#directory').waitFor()
  const cases = await page.locator('#results a').evaluateAll(links => links.map(link => link.hash))
  assert(cases.length > 27)
  const search = page.getByRole('searchbox')
  await search.fill('Product 撤销')
  assert((await page.locator('#results a').count()) > 0)
  await search.fill('无此路径')
  assert.equal(await page.locator('#results a').count(),0)
  assert.equal(await page.locator('#detail').isVisible(),false)
  await search.fill('C03')
  await page.getByRole('link',{name:/^C03\.01/}).click()
  await page.getByRole('link',{name:'同一 Soul 成交'}).click()
  await page.waitForURL(url => url.hash === '#C03.01/2')
  await page.reload()
  await page.locator('#step-title').getByText('2 / 4 · 同一 Soul 成交').waitFor()
  await page.waitForFunction(() => document.querySelector('#screenshot').naturalWidth > 0)
  assert.equal(await page.locator('#state dt').count(),8)
  const viewports = []
  for (const width of [1440,390,320]) {
    await page.setViewportSize({width,height:900})
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    assert.equal(scrollWidth,width)
    viewports.push(width)
    await page.screenshot({path:output + '/directory-' + width + '.png',animations:'disabled'})
  }
  await page.goto(new URL('#X01.01/1',entry).href)
  await page.locator('#kicker').getByText(/源码或候选/).waitFor()
  const action = page.getByRole('button',{name:'Approve and continue',exact:true})
  await page.goto(new URL('/?journey=16-content-reader#/so/soul/SOUL-WAYFINDER/character',origin).href)
  await page.getByRole('button',{name:'Bookmark',exact:true}).click()
  await action.click()
  await page.getByRole('heading',{name:'Save private bookmark · Success'}).waitFor()
  await page.goto(new URL('/#/so/mine/bookmarks',origin).href)
  const unlock = page.getByRole('button',{name:'Unlock private bookmarks',exact:true})
  await unlock.click()
  await page.getByRole('heading',{name:'TINY Wayfinder'}).waitFor()
  await page.reload()
  await unlock.click()
  await page.getByRole('heading',{name:'TINY Wayfinder'}).waitFor()
  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/OC Owner/}).click()
  await unlock.click()
  await page.getByText('No bookmarks saved for this wallet.',{exact:true}).waitFor()
  await page.locator('.wallet-button').click()
  await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/Market Buyer/}).click()
  await page.goto(new URL('/#/so/soul/SOUL-WAYFINDER/character',origin).href)
  await page.getByRole('button',{name:'Bookmarked',exact:true}).click()
  await action.click()
  await page.getByRole('heading',{name:'Remove private bookmark · Success'}).waitFor()
  await page.goto(new URL('/#/so/mine/bookmarks',origin).href)
  await unlock.click()
  await page.getByText('No bookmarks saved for this wallet.',{exact:true}).waitFor()
  assert.deepEqual(faults,[])
  const results = { origin:origin.href, cases:cases.length, viewports, Q17:'bookmark, refresh, wallet isolation and removal', faults }
  await writeFile(output + '/results.json',JSON.stringify(results,null,2) + '\n')
  console.log(JSON.stringify(results))
} finally {
  await browser.close()
}
