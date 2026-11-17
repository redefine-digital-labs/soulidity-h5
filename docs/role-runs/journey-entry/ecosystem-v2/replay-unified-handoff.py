"""Run the frozen handoff checks in Chrome and retain the original demo receipts."""

import argparse
import os
from pathlib import Path
import subprocess
import tempfile


def insert_before(source, anchor, addition):
    if source.count(anchor) != 1:
        raise ValueError(f"Expected one frozen runner anchor: {anchor}")
    return source.replace(anchor, addition + anchor)


RECEIPTS = """
async function recordReceipts(c, name, details) {
  const state = await c.db()
  const ids = new Set(Object.values(details).filter(value => typeof value === 'string'))
  const included = state.requests.filter(request =>
    ids.has(request.id) || ids.has(request.payload?.id) || ids.has(request.payload?.soulId))
  const requests = included.map(({id, kind, actor, status, error, payload, results, receipts}) => ({
    id, kind, actor, status, error, quotePrice:payload?.price ?? payload?.split?.price,
    quoteSplit:payload?.split, itemId:payload?.itemId, results, receipts,
  }))
  await writeFile(evidence + '/' + name + '-receipts.json', JSON.stringify({
    origin, denomination:'demo USDC', details, requests,
  }, null, 2) + '\\n')
}

"""

BEFORE_LIST = """
    await c.go(tiny + '/wardrobe')
    await c.click('Open Showcase')
    await c.see('Showcase open')
    assert.equal((await getSoul()).showcaseOpen,true)
"""

PUBLIC_PREVIEW = """
    assert.equal((await getSoul()).packPasses[packId].id,pass.results.passId)
    const beforePublicTryOn = await c.db()
    await c.click('Try on styles')
    await c.pick('Preview slot','gear')
    await c.page.getByLabel('Preview style').selectOption({label:'Phantom Scope B'})
    await c.see('Try-on · Phantom Scope B')
    assert.equal(await c.page.getByLabel('Preview style').locator('option').filter({hasText:'Archive Expedition Pack'}).count(),0)
    await c.page.setViewportSize({width:390,height:844})
    await c.layout()
    await capture(c,'combined-public-preview-with-pass')
    await c.page.reload()
    await c.see('Preview · Maker default')
    assert.deepEqual(await c.db(),beforePublicTryOn)
    await c.go(tiny)
"""

AFTER_SALE = """
    await c.go(tiny)
    await c.see('Showcase closed')
    assert.equal((await getSoul()).showcaseOpen,false)
    assert.equal((await getSoul()).packPasses[packId].id,pass.results.passId)
    await capture(c,'combined-buyer-showcase-closed')
    await c.go(target)
    await c.see('Available for this Soul')
    await c.page.setViewportSize({width:390,height:844})
    await c.layout()
    await c.page.locator('.toast').waitFor({state:'hidden'})
    await c.page.screenshot({path:evidence + '/combined-buyer-original-pass.jpg',fullPage:true,quality:90})
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--origin", required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    runner = args.source / "qa" / "journey-integrated.mjs"
    source = runner.read_text()
    start = source.index("  async '18-soul-seller'(c) {")
    stop = source.index("async function runLegacyRevocation()", start)
    trade = source[start:stop]
    trade = insert_before(trade, """    const first = await listHeldSoul(c,soulId,'13')""", BEFORE_LIST)
    trade = insert_before(trade, """    await c.click('Buy Soul')
    await c.click('Prepare purchase request')
    await c.page.waitForURL('**/#/request/**')
""", PUBLIC_PREVIEW)
    trade = insert_before(trade, """    await manage(c,soulId)
    await c.click('Open Wardrobe')
""", AFTER_SALE)
    trade = trade.replace("    return { soul:soulId,second,packId,",
                          "    return { joined:{ publicTryOnReadOnly:true, closedOnSale:true,"
                          " purchaserCopy:'Available for this Soul' }, soul:soulId,second,packId,")
    source = source[:start] + trade + source[stop:]
    source = insert_before(source, "async function runLegacyRevocation()", RECEIPTS)
    source = insert_before(source, "    console.log('PASS C03',readback)",
                           "    await recordReceipts(c,'C03',readback)\n")
    source = insert_before(source, "    await c.layout()\n    await page.screenshot({path:evidence + '/' + scene.id + '-outcome.png'})",
                           "    await recordReceipts(c,scene.id,readback)\n")
    with tempfile.NamedTemporaryFile(suffix=".mjs", dir=runner.parent, mode="w") as temp:
        temp.write(source)
        temp.flush()
        subprocess.run(["node", temp.name, "01-visitor", "18-soul-seller", "C03"],
                       cwd=args.source, check=True, env={**os.environ,
                       "PREVIEW_URL": args.origin, "JOURNEY_QA_OUTPUT": str(args.output.resolve())})


if __name__ == "__main__":
    main()
