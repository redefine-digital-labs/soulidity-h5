import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { readFile, unlink, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const source = resolve(process.argv[2])
const qa = join(source, 'qa')
const origin = new URL(process.env.PREVIEW_URL)
assert.equal(origin.protocol, 'http:')
assert.equal(origin.hostname, '127.0.0.1')
assert(process.env.JOURNEY_QA_OUTPUT)

let runner = await readFile(join(qa, 'journey-integrated.mjs'), 'utf8')
function insertBefore(anchor, extra) {
  assert.equal(runner.split(anchor).length, 2, anchor)
  runner = runner.replace(anchor, extra + '\n' + anchor)
}

insertBefore("    const first = await listHeldSoul(c,soulId,'13')", `
    await c.go(tiny + '/wardrobe')
    assert.equal((await getSoul()).showcaseOpen,false)
    await c.click('Open Showcase')
    await c.see('Showcase open')
    assert.equal((await getSoul()).showcaseOpen,true)`)

insertBefore("    await c.role('OC Owner')\n    await c.go(wardrobe)\n    assert(await c.page.getByRole('button',{name:'Return to wallet',exact:true}).first().isDisabled())", `
    const ledgerBeforeTryOn = await c.db()
    await c.go(tiny)
    await c.click('Try on styles')
    await c.pick('Preview slot','gear')
    await c.field('Preview style').selectOption({label:'Phantom Scope B'})
    await c.see('Try-on · Phantom Scope B')
    assert.equal(await c.button('Close Showcase').count(),0)
    assert.equal(await c.button('Open Wardrobe').count(),0)
    await c.page.waitForFunction(() => document.querySelector('canvas[aria-label="Public Showcase try-on"]')?.width === 800)
    for (const width of [320,390]) {
      await c.page.setViewportSize({width,height:844})
      await c.layout()
      await c.field('Preview style').scrollIntoViewIfNeeded()
      await capture(c,'joined-read-only-try-on-' + width)
    }
    await c.page.reload()
    await c.see('Preview · Maker default')
    assert.deepEqual(await c.db(),ledgerBeforeTryOn)
    await c.page.setViewportSize({width:1440,height:900})
    assert(ledgerBeforeTryOn.requests.some(row => row.id === stale))`)

insertBefore("    await capture(c,'C01-buyer-delivery')", `
    await c.see(/The Showcase closes on sale/)`)

insertBefore("    await manage(c,soulId)\n    await c.click('Open Wardrobe')\n    await c.page.reload()", `
    assert.equal(sale.payload.split.price,14)
    assert.equal(sale.receipts.length,1)
    assert.equal(sale.receipts[0].amount,14)
    assert.equal((await getSoul()).showcaseOpen,false)
    await c.go(tiny + '/wardrobe')
    await c.see('Showcase closed')
    assert.equal(await c.button('Try on styles').count(),0)
    assert.equal(await c.field('Preview style').count(),0)
    await c.button('Open Wardrobe').waitFor()
    await c.page.setViewportSize({width:390,height:844})
    await c.layout()
    await c.page.getByRole('region',{name:'Public Showcase'}).scrollIntoViewIfNeeded()
    await capture(c,'joined-buyer-showcase-closed-390')
    await c.page.setViewportSize({width:1440,height:900})`)

const originalReadback = 'worn:bodyItem,stored:gearItem,returned:returnedId,walletOnly,proceeds:db.revenue.player }'
assert.equal(runner.split(originalReadback).length, 2)
runner = runner.replace(originalReadback, `
      worn:bodyItem,stored:gearItem,returned:returnedId,walletOnly,proceeds:db.revenue.player,
      joined:{ showOpenedBeforeListing:true, publicTryOnReadOnly:true, showClosedAfterSale:!(await getSoul()).showcaseOpen,
        buyer: (await getSoul()).owner, purchaseReceipt:pass.receipts[0], saleReceipt:sale.receipts[0],
        firstPrice:first.payload.price, finalPrice:sale.payload.split.price, saleSplit:sale.payload.split,
        finalGear:(await getSoul()).equipment.gear, browser:browser.version(), currency:'demo USDC', environment:'browser demo ledger' } }`)

const derived = join(qa, 'joined-sale-' + randomUUID() + '.mjs')
await writeFile(derived, runner, { flag:'wx' })
try {
  const result = spawnSync(process.execPath, [derived, '18-soul-seller'], { cwd:source, stdio:'inherit' })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
} finally {
  await unlink(derived)
}
