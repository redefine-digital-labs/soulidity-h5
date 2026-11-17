import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { combos, equipment, packs, screens, stories } from './prototype/spec.mjs'

const destination = new URL('./',import.meta.url)
const origin = new URL(process.env.PROTOTYPE_URL || 'http://127.0.0.1:8794/docs/role-runs/04-player/ecosystem-v2/prototype/')
const graph = new Map(stories.map(s => [s.id,s]))
assert.equal(graph.size,stories.length)
assert.equal(new Set(stories.map(s=>s.id.split('.')[0])).size,13)
for (const {id,steps,end,guard,setup} of stories) {
  assert.match(id,/^(P(0[1-9]|1[012])|B08)\.[a-z]$/)
  assert(setup && end && guard && steps.length)
  assert(steps.every(([screen,action])=>screens[screen]?.[1] && action))
}
assert.equal(combos.length,144)
assert.equal(new Set(combos.map(cell=>cell.id)).size,144)
const variants = [...packs,...equipment].flatMap(({id,detail})=>detail.map(([key,label,story])=>({id:key,parent:id,label,story})))
assert.equal(new Set(variants.map(v=>v.id)).size,variants.length)
for (const {player,item} of combos) assert(graph.has(player) && graph.has(item))
for (const v of variants) assert(graph.has(v.story))

const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
const failures = []
let checkedStates = 0
const out = new URL('screens/design/',destination)
await mkdir(out,{recursive:true})
try {
  for (const width of [1440,390]) {
    const ctx = await browser.newContext({viewport:{width,height:width===390 ? 844 : 1000},acceptDownloads:true})
    const page = await ctx.newPage()
    page.on('pageerror',error=>failures.push(error.message))
    page.on('response',response=>{if(!response.ok()) failures.push(response.status() + ' ' + response.url())})
    const open = async (hash) => {
      const url = new URL(origin)
      url.hash = hash
      await page.goto(url.href)
      await page.locator('.v4-player-header h1').waitFor()
      await page.waitForFunction(() => [...document.images].every(img=>img.complete && img.naturalWidth))
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth + 1),hash + ' overflows at ' + width)
    }
    const snap = async (hash,label) => {
      await open(hash)
      const surface = width === 390 ? page.locator('.player-inspector') : page
      await surface.screenshot({path:fileURLToPath(new URL(width + '-' + label + '.jpg',out)),quality:84,animations:'disabled'})
    }
    for (const [hash,label] of [
      ['P07.a/2','pack-details'],['PK06/EQ04','owned-unused-and-other-soul-lock'],
      ['PK07/EQ03','combined-selections'],['P08.b/3','combined-fees'],
      ['PK11/EQ10/PK11.c','revoked-and-historical'],['P11.b/2','original-request-recovery'],
      ['P12.c/3','sale-with-pack'],['P05.b/4','old-soul-version-check'],
      ['P07.h/1','paid-pack-no-soul'],['P07.h/10','paid-pack-review'],['P07.i/4','paid-pack-another-soul'],
    ]) await snap(hash,label)
    await open('P07.a/1')
    await page.getByRole('link',{name:'Pack details',exact:true}).first().click()
    assert.equal(new URL(page.url()).hash,'#P07.a/2')
    await page.getByRole('link',{name:'Review Pack purchase',exact:true}).first().click()
    assert.equal(new URL(page.url()).hash,'#P07.a/3')
    await open('PK06/EQ04')
    const grid = page.locator('.player-inspector')
    assert(await grid.getByRole('link',{name:'Show Pack Styles',exact:true}).isVisible())
    assert(await grid.getByRole('link',{name:'View locked Soul',exact:true}).isVisible())
    assert.equal(await grid.getByRole('link',{name:'Equip this Item',exact:true}).count(),0)
    await open('P06.a/2')
    const file = page.waitForEvent('download')
    await page.getByRole('button',{name:'Download PNG',exact:true}).click()
    assert.equal((await file).suggestedFilename(),'design-preview.png')
    await page.waitForURL('**/#P06.a/3')
    if (width === 1440) {
      for (const {id} of combos) {
        await open(id)
        assert.equal(await page.locator('.player-inspector .prose-grid .panel').count(),2)
        checkedStates++
      }
      for (const v of variants) {
        const hash = v.parent.startsWith('PK') ? v.parent + '/EQ00/' + v.id : 'PK00/' + v.parent + '/' + v.id
        await open(hash)
        await page.getByText(v.label,{exact:true}).waitFor()
        checkedStates++
      }
      for (const {id,steps} of stories) {
        for (const [[key],index] of steps.map((step,i)=>[step,i])) {
          await open(id + '/' + (index + 1))
          assert.equal(await page.locator('.v4-player-header h1').textContent(),screens[key][0])
          checkedStates++
        }
      }
    }
    await ctx.close()
  }
  assert.deepEqual(failures,[])
  const coverage = {
    atlas:'0b3cfce9846f7b82834777f15490f33134bb15ab',
    h5Baseline:'05c0cea16454531ff5a633e914e33830e9aaf287',
    status:'First audit of prototype wiring and H5 baseline evidence. Independent frozen candidate not supplied.',
    continuation:{ date:'2026-11-17', h5Commit:'e272e25c77d5982c87e3b03c18e0b6afb172f670',
      evidence:'continuation-2026-11-17.md', acceptance:'acceptance-map.md', handoffs:{C01:'P12.c',C02:'P05.b',C03:'P09.k'} },
    paidPack: { ruleCommit:'6942c3c', implementation:'63e5df630747c734a799c2a0c23fa19b2ec04262',
      evidence:'paid-pack-recheck.md', drive:['R04','R06','J03','J06','C01','C04','U04','U05','U06','U07','A01','A02'],
      stories:['P07.h','P07.i','P07.j','P07.k'] },
    auditedPrototypeStates:checkedStates,
    stories:stories.map(({id,title,level,setup,steps,end,guard})=>({id,title,level,setup,end,guard,
      screens:steps.map(([key,action],i)=>({name:screens[key][0],route:screens[key][1],action,prototype:'prototype/#' + id + '/' + (i+1),
        next:'prototype/#' + id + '/' + (i+1 === steps.length ? 1 : i+2)}))})),
    states:{packs,equipment},
    variants,
    combos,
  }
  await writeFile(new URL('coverage.json',destination),JSON.stringify(coverage,null,2) + '\n')
  console.log(JSON.stringify({stories:stories.length,variants:variants.length,combinations:combos.length,checkedStates}))
} finally {
  await browser.close()
}
