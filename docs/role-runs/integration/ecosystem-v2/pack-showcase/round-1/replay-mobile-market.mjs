import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const source = resolve(process.argv[2])
const output = process.env.JOURNEY_QA_OUTPUT
const origin = new URL(process.env.PREVIEW_URL)
assert.equal(origin.protocol, 'http:')
assert.equal(origin.hostname, '127.0.0.1')
const response = await fetch(new URL('app.js', origin))
assert.equal(response.status, 200)
const appSha = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex')
assert.equal(appSha, process.env.EXPECTED_H5_APP_SHA)
const { chromium } = await import(pathToFileURL(join(source, 'node_modules/playwright/index.mjs')))
const browser = await chromium.launch({
  executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
await mkdir(output, { recursive:true })

const tabs = [
  ['Collections','collections'], ['Souls','souls'], ['Components','components'], ['Expansion Packs','packs'],
]
const wallet = 'OC Owner'
const soul = 'SOUL-DEMO-TINY'
const pack = 'PACK-ARCHIVE'
const buy = 'Review Paid Pack purchase'
const authorized = 'Available for this Soul'
const locked = 'Get Pack access to use this style'
const ownerEntry = 'Open Soul wardrobe'
const results = []

try {
  for (const width of [320,390]) {
    const context = await browser.newContext({ viewport:{width,height:844}, isMobile:true, hasTouch:true })
    try {
      const page = await context.newPage()
      page.setDefaultTimeout(9000)
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      const button = name => page.getByRole('button',{name,exact:true})
      const text = name => page.getByText(name,{exact:true})
      const ledger = () => page.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
      const pickWallet = async name => {
        await page.locator('.wallet-button').click()
        await page.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:new RegExp(name)}).click()
        assert.equal(await page.locator('.wallet-button').textContent(),name)
      }
      const shot = name => page.screenshot({path:join(output,width + '-' + name + '.png'),animations:'disabled'})
      await page.goto(new URL('?journey=09-resale#/so/market',origin).href)
      assert.equal(await page.locator('.wallet-button').textContent(),'Market Buyer')
      assert.equal(await page.locator('.demo-caption').textContent(),'Simulated wallet · Browser-local state')
      const boxes = []
      for (const [label,route] of tabs) {
        const tab = button(label)
        await tab.click()
        await page.waitForURL(url => url.hash === '#/so/market/' + route)
        const box = await tab.evaluate(node => {
          const range = document.createRange()
          range.selectNodeContents(node)
          const rects = Array.from(range.getClientRects()).map(rect => ({
            left:rect.left, right:rect.right, top:rect.top, bottom:rect.bottom,
          }))
          const container = node.parentElement.getBoundingClientRect()
          const button = node.getBoundingClientRect()
          return { label:node.textContent, viewport:innerWidth, pageWidth:document.documentElement.scrollWidth, rects,
            row:[container.left,container.right], button:[button.left,button.right,button.top,button.bottom] }
        })
        assert.equal(box.viewport,width)
        assert.equal(box.pageWidth,width)
        assert(box.rects.length > 0)
        for (const rect of box.rects) {
          assert(rect.left >= Math.max(0,box.row[0],box.button[0]) - 1, JSON.stringify(box))
          assert(rect.right <= Math.min(width,box.row[1],box.button[1]) + 1, JSON.stringify(box))
          assert(rect.top >= box.button[2] - 1 && rect.bottom <= box.button[3] + 1, JSON.stringify(box))
        }
        boxes.push(box)
      }
      await shot('market-tabs')
      await page.getByRole('link',{name:/Archive Expedition Pack/}).click()
      await text('Acquire or complete a compatible Soul before purchasing this Pack.').waitFor()
      assert.equal(await button(buy).count(),0)
      await pickWallet(wallet)
      await page.getByLabel('Target Soul').selectOption(soul)
      await button(buy).waitFor()
      await text(locked).first().waitFor()
      assert.equal(await text(authorized).count(),0)
      const before = await ledger()
      await button(buy).click()
      await button('Approve and continue').click()
      await page.getByRole('heading',{name:'Purchase Paid Pack · Success',exact:true}).waitFor()
      const requestId = new URL(page.url()).hash.split('/').at(-1)
      const after = await ledger()
      const purchase = after.requests.find(row => row.id === requestId)
      assert.equal(purchase.payload.soulId,soul)
      assert.equal(purchase.receipts.length,1)
      assert.equal(purchase.receipts[0].amount,4)
      assert.equal(after.balances.player,before.balances.player - 4)
      assert.equal(after.souls.find(row => row.id === soul).packPasses[pack].id,purchase.results.passId)
      const offer = new URL('#/so/pack/' + pack + '/' + soul,origin).href
      await page.goto(offer)
      const authorization = text(authorized).first()
      await authorization.waitFor()
      assert.equal(await text(locked).count(),0)
      assert.equal(await button(buy).count(),0)
      await button(ownerEntry).waitFor()
      await page.locator('.toast').waitFor({state:'hidden'})
      await authorization.scrollIntoViewIfNeeded()
      await shot('pack-authorized')
      await pickWallet('Market Buyer')
      await page.goto(offer)
      await text('The selected Soul is unavailable for this wallet.').waitFor()
      assert.equal(await text(authorized).count(),0)
      assert.equal(await button(ownerEntry).count(),0)
      assert.equal(await button(buy).count(),0)
      assert.deepEqual((await ledger()).balances,after.balances)
      assert.deepEqual(errors,[])
      results.push({width,marketLabels:boxes,wallet,soul,pack,authorizedLabel:authorized,
        receipt:purchase.receipts[0],pass:purchase.results.passId,wrongWalletDenied:true,errors})
    } finally {
      await context.close()
    }
  }
  await writeFile(join(output,'results.json'),JSON.stringify({
    origin:origin.href,appSha,browser:browser.version(),environment:'Simulated wallet · Browser-local state',results,
  },null,2) + '\n')
} finally {
  await browser.close()
}
