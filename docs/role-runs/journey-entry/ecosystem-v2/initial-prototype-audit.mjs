import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE))
const output = process.argv[2]
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const results = []
const role11 = 'http://127.0.0.1:18823/docs/role-runs/11-oc-import/ecosystem-v2/prototype/index.html'
try {
  for (const width of [1440,390,320]) {
    const page = await browser.newPage({viewport:{width,height:900}})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)
    await page.goto('http://127.0.0.1:8870/index.html#E05')
    await page.getByRole('link',{name:'E05.02',exact:true}).click()
    await page.getByRole('heading',{name:/E05.02/}).waitFor()
    await page.locator('details summary').first().click()
    await page.waitForFunction(() => document.querySelector('details img')?.naturalWidth > 0)
    assert(await fits())
    await page.getByLabel('筛选范围').selectOption('player')
    assert.equal(await page.getByLabel('选择情境').locator('option').count(),144)
    await page.getByLabel('搜索编号、角色或状态').fill('PK06/EQ04')
    assert.equal(await page.getByLabel('选择情境').locator('option').count(),1)
    await page.getByRole('heading',{name:/PK06\/EQ04/}).waitFor()
    await page.goto('http://127.0.0.1:8870/index.html#G09.02')
    await page.getByRole('heading',{name:/G09.02/}).waitFor()
    assert(await fits())
    if (width !== 1440) await page.screenshot({path:join(output,'acceptance-index-'+width+'.png'),fullPage:true})
    results.push({target:'independent-directory',width,errors})
    assert.deepEqual(errors,[])

    const faults = []
    page.on('response', res => { if (res.status() >= 400) faults.push([res.status(),res.url()]) })
    await page.goto(role11 + '#unknown')
    await page.getByRole('link',{name:'查询 · 仍未确定',exact:true}).click()
    assert.equal(new URL(page.url()).hash,'#unknown-no-coverage')
    assert(await fits())
    const inherited = await page.evaluate(async () => {
      const href = [...document.styleSheets].find(style => style.href?.endsWith('/dist/theme.css'))?.href
      return href && (await fetch(href)).status
    })
    assert.equal(inherited,200)
    await page.goto(role11 + '#content')
    await page.getByText('示例文件暂不可读',{exact:true}).first().waitFor({state:'attached',timeout:4000}).catch(() => {})
    const links = await page.locator('main a').evaluateAll(nodes => nodes.filter(node =>
      node.href.includes('/fixtures/')).map(node => [node.textContent,node.href]))
    const downloads = await Promise.all(links.map(async ([label,url]) => ({label,url,status:(await page.request.get(url)).status()})))
    const fixtureReadFailures = await page.getByText('示例文件暂不可读',{exact:true}).count()
    if (width === 390) {
      for (const item of await page.locator('main details summary').all()) await item.click()
      await page.evaluate(() => window.scrollTo(0,0))
      await page.screenshot({path:join(output,'11-content-390.png'),fullPage:true})
    }
    results.push({target:'11-oc-import',width,errors,faults,downloads,fixtureReadFailures,inheritedThemeStatus:inherited,
      productIntegration:'awaiting-frozen-candidate',checkedBranch:'unknown → insufficient coverage; content readback'})
    await page.close()
  }
  await writeFile(join(output,'prototype-readback.json'),JSON.stringify(results,null,2) + '\n')
} finally {
  await browser.close()
}
