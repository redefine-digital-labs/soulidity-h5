import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { initialState, STORAGE_KEY } from '../../../../src/model.js'

const root = new URL('./', import.meta.url)
const output = new URL('before/', root)
await mkdir(output, { recursive:true })
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:52905/'
const browser = await chromium.launch({ executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true })
const observations = []
const scenarios = [
  { id:'market-packs', role:'player', route:'/so/market/packs' },
  { id:'pack-no-soul', role:'buyer', route:'/so/pack/PACK-ARCHIVE' },
  { id:'pack-disconnected', role:'buyer', connected:false, route:'/so/pack/PACK-ARCHIVE' },
  { id:'wardrobe', role:'player', route:'/so/wardrobe/SOUL-DEMO-TINY' },
  { id:'seller-review', role:'player', route:'/so/soul/SOUL-DEMO-TINY/sell', dialog:'List Soul' },
  { id:'buyer-review', role:'buyer', route:'/so/soul/SOUL-WAYFINDER', click:'Buy Soul', dialog:'Review purchase' },
]
try {
  for (const width of [1440,390]) {
    for (const scenario of scenarios) {
      const state = initialState()
      state.role = scenario.role
      state.connected = scenario.connected !== false
      const context = await browser.newContext({ viewport:{width,height:960} })
      await context.addInitScript(({ key,state }) => localStorage.setItem(key,JSON.stringify(state)), { key:STORAGE_KEY,state })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror',error => errors.push(error.message))
      const response = await page.goto(base + '#' + scenario.route)
      if (response.status() !== 200) throw new Error('HTTP ' + response.status())
      await page.locator('main').first().waitFor()
      if (scenario.click) await page.getByRole('button',{name:scenario.click,exact:true}).first().click()
      if (scenario.dialog) await page.getByRole('dialog',{name:scenario.dialog,exact:true}).waitFor()
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(img => img.complete ? null : new Promise(resolve => { img.onload = resolve; img.onerror = resolve })))
      })
      const name = scenario.id + '-' + width + '.png'
      await page.screenshot({ path:fileURLToPath(new URL(name,output)), fullPage:!scenario.dialog })
      observations.push({ ...scenario,width,httpStatus:response.status(),screenshot:'before/' + name,errors,
        horizontalOverflow:await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1),
        buttonLabels:await page.getByRole('button').allTextContents(),
      })
      await context.close()
    }
  }
} finally { await browser.close() }
const appBytes = Buffer.from(await (await fetch(base + 'app.js')).arrayBuffer())
await writeFile(new URL('before.json',root),JSON.stringify({
  scope:'Before screenshots on the unchanged 0d5e420 product source; seeded original demo roles and direct routes for UI comparison, not first-entry acceptance.',
  baselineCommit:'0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69',
  appSha256:createHash('sha256').update(appBytes).digest('hex'),
  capturedAt:new Date().toISOString(),base,observations,
},null,2)+'\n')
console.log('Captured',observations.length,'baseline screenshots')
