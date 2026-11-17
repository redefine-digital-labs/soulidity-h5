import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const dir = dirname(fileURLToPath(import.meta.url))
const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8802/'
const tmp = process.env.ROLE12_TMP ?? '/tmp/soulidity-role12'
const executablePath = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const nft = 'NFT-STARFARER-001'
const address = '0x' + 'b2'.repeat(32)
const persona = 'TINY Starfarer keeps a route journal and asks before sharing it.'
const memory = 'First memory: the original Starfarer NFT stayed in my wallet when I opened this archive.'
const expectedHash = 'd38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e'
const asset = await fetch(new URL('app.js', base))
assert.equal(asset.status, 200)
const sha256 = createHash('sha256').update(Buffer.from(await asset.arrayBuffer())).digest('hex')
assert.equal(sha256, expectedHash)
await Promise.all([mkdir(join(dir,'screens'), { recursive:true }), mkdir(tmp, { recursive:true })])
const browser = await chromium.launch({ executablePath, headless:true })
const errors = []
const report = { build:'v1.4.0 / d92cd1b', appJs:{ url:new URL('app.js',base).href, http:asset.status, sha256 }, originalNft:{ id:nft, fixtureHolder:'NFT Holder', demoAddress:address }, desktop:{}, mobile:{}, recovery:{} }
const exact = (p,name) => p.getByText(name,{exact:true}).first()
const button = (p,name) => p.getByRole('button',{name,exact:true}).first()
const link = (p,name) => p.getByRole('link',{name,exact:true}).first()
const title = (p,name) => p.getByRole('heading',{name,exact:true}).waitFor()
const show = (p,name) => exact(p,name).waitFor()
const field = (p,name) => p.getByLabel(name,{exact:true}).first()
const click = (p,name) => button(p,name).click()
const path = p => new URL(p.url()).hash
const goto = (p,hash) => p.goto(base + '#' + hash)
const state = p => p.evaluate(() => JSON.parse(localStorage.getItem('ac-so-journey-v1')))
const records = (s) => s.requests.filter(r => r.kind === 'join')
const matches = (s) => s.souls.filter(r => r.nftId === nft)
const checkpoint = async (p,id) => {
  const s = await state(p)
  const { status, cursor, signed, receipts, results, actor, payload, attempts, queries } = records(s).find(r => r.id === id)
  return { status,cursor,actor,nftId:payload.nftId,signed:signed ?? null,
    receipts:receipts.map(({ref,amount,action}) => ({ref,amount,action})), results, attempts, queries,
    balance:s.balances.nft, linkedSouls:matches(s).map(a => a.id) }
}
async function page(options={}) {
  const c = await browser.newContext({ viewport:{ width:1240,height:1000 }, ...options })
  const p = await c.newPage()
  p.setDefaultTimeout(7000)
  p.on('pageerror',e => errors.push(e.message))
  p.on('console',m => { if(m.type() === 'error') errors.push(m.text()) })
  return p
}
async function capture(p,file,{ raw=false, height, settle=false }={}) {
  if (settle) await p.locator('.toast').waitFor({state:'hidden'})
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images).map(i => i.decode().catch(() => {}))); scrollTo(0,0) })
  if (process.env.ROLE12_SNAPSHOTS) {
    const html = await p.evaluate(() => {
      const root = document.documentElement.cloneNode(true)
      root.querySelectorAll('script,.toast').forEach(e => e.remove())
      for (const kind of ['textarea','select','input:not([type=file])']) {
        const originals = [...document.querySelectorAll(kind)]
        root.querySelectorAll(kind).forEach((e,i) => {
          if (kind === 'textarea') e.textContent = originals[i].value
          else if (kind === 'select') [...e.options].forEach((opt,j) => opt.toggleAttribute('selected',j === originals[i].selectedIndex))
          else e.setAttribute('value',originals[i].value)
        })
      }
      return '<!doctype html>' + root.outerHTML
    })
    await writeFile(join(tmp,file.replace(/\.png$/,'.html')),html)
  }
  const {width,height:vh} = p.viewportSize()
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),'horizontal overflow')
  await p.screenshot({ path:join(raw?tmp:join(dir,'screens'),file), animations:'disabled',
    ...(height ? { clip:{ x:0,y:0,width,height:Math.min(height,vh) } } : {}) })
}
async function setWallet(p, name, {gate=false}={}) {
  if (gate) await click(p,'Switch demo wallet')
  else await p.locator('.wallet-button').click()
  const dialog = p.getByRole('dialog',{name:'Demo wallet'})
  const b = dialog.getByRole('button',{name:new RegExp(name)})
  if (name === 'NFT Holder') assert.equal(await b.locator('code').getAttribute('title'),address)
  await b.click()
  assert.equal(await p.locator('.wallet-button').innerText(),name)
}
async function fillContent(p,{back=false}={}) {
  await click(p,'Continue')
  await title(p,'Add a Soul layer')
  await field(p,'Soul Character').fill(persona)
  await field(p,'Upload memory.md').setInputFiles({
    name:'memory.md',mimeType:'text/markdown',buffer:Buffer.from(memory)
  })
  await p.waitForFunction(m => document.querySelector('textarea[aria-label="Founding Memory"]')?.value === m,memory)
  if (back) {
    await click(p,'Back')
    await title(p,'Select your NFT')
    assert.match(await p.getByRole('button',{name:/TINY Starfarer Original/}).getAttribute('class'),/active/)
    await click(p,'Continue')
    assert.equal(await field(p,'Soul Character').inputValue(),persona)
    assert.equal(await field(p,'Founding Memory').inputValue(),memory)
  }
}
async function preview(p) {
  await click(p,'Continue')
  await title(p,'Ready to Join')
  await show(p,nft)
}
async function prepare(p) {
  await click(p,'Review fees & continue')
  await title(p,'Personal Join')
  await show(p,'Review storage cost')
  assert.match(path(p),/^#\/request\/REQ-/)
  return path(p).split('/').at(-1)
}
async function walletResponse(p,outcome='confirm') {
  if(outcome !== 'confirm') await field(p,'Simulated wallet response').selectOption(outcome)
  await click(p,'Approve and continue')
}
async function verifyOverview(p,soulId) {
  await title(p,'TINY Starfarer')
  assert.equal(await p.getByTestId('detail-soul').innerText(),soulId)
  assert.equal(await p.locator('dt').filter({hasText:/^Original NFT$/}).locator('..').locator('dd').innerText(),nft)
  assert.equal(await p.locator('dt').filter({hasText:/^Current owner$/}).locator('..').locator('dd').innerText(),'NFT Holder')
  assert.equal(await p.locator('dt').filter({hasText:/^Source$/}).locator('..').locator('dd').innerText(),'Personal Join')
}
try {
  const p = await page()
  await goto(p,'/so/home')
  await click(p,'+ New')
  await capture(p,'entry-desktop.png',{raw:true,height:570})
  await p.getByRole('link',{name:/^🔗?\s*Personal Join/}).first().click()
  await title(p,'Select your NFT')
  assert.equal(path(p),'#/so/create/join')
  assert.equal(await p.locator('.wallet-button').innerText(),'Maker Creator')
  await p.locator('.wallet-button').click()
  await click(p,'Disconnect')
  await p.getByText(/Personal Join uses the demo NFT Holder wallet/).waitFor()
  assert.equal(await p.getByRole('button',{name:/TINY Starfarer Original/}).count(),0)
  await setWallet(p,'OC Owner',{gate:true})
  await p.getByText(/Personal Join uses the demo NFT Holder wallet/).waitFor()
  assert.equal(await p.getByRole('button',{name:/TINY Starfarer Original/}).count(),0)
  assert.equal(await button(p,'Continue').count(),0)
  assert.equal(matches(await state(p)).length,0)
  await capture(p,'02-wrong-wallet.png',{height:550,settle:true})
  await click(p,'Switch demo wallet')
  await p.getByRole('dialog',{name:'Demo wallet'}).waitFor()
  await capture(p,'wallet-picker.png',{raw:true})
  const wallet = p.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/NFT Holder/})
  assert.equal(await wallet.locator('code').getAttribute('title'),address)
  await wallet.click()
  assert.equal(await p.locator('.wallet-button').innerText(),'NFT Holder')
  await click(p,'Continue')
  await show(p,'Select an NFT to continue.')
  await field(p,'Search NFTs').fill('NO-MATCH')
  assert.equal(await p.getByRole('button',{name:/TINY Starfarer Original/}).count(),0)
  await field(p,'Search NFTs').fill(nft)
  await p.getByRole('button',{name:/TINY Starfarer Original/}).click()
  await capture(p,'03-original-nft.png',{height:640,settle:true})
  await fillContent(p,{back:true})
  await capture(p,'content.png',{raw:true})
  await preview(p)
  await click(p,'Back')
  await title(p,'Add a Soul layer')
  assert.equal(await field(p,'Founding Memory').inputValue(),memory)
  await preview(p)
  await capture(p,'preview.png',{raw:true,height:860})
  const id = await prepare(p)
  const prepared = await checkpoint(p,id)
  assert.equal(prepared.balance,100)
  assert.equal(prepared.cursor,0)
  assert.equal(prepared.nftId,nft)
  assert.equal(prepared.actor,'nft')
  assert.deepEqual(prepared.linkedSouls,[])
  await capture(p,'storage.png',{raw:true,height:860})
  await walletResponse(p)
  await show(p,'Issue Soul layer')
  const storageConfirmed = await checkpoint(p,id)
  assert.equal(storageConfirmed.balance,99.96)
  assert.equal(storageConfirmed.cursor,1)
  assert.deepEqual(storageConfirmed.linkedSouls,[])
  await capture(p,'04-issuance-review.png',{height:850})
  await walletResponse(p)
  await title(p,'Personal Join · Success')
  const soul = await p.getByTestId('result-soul').innerText()
  const completed = await checkpoint(p,id)
  assert.equal(completed.balance,99.90)
  assert.deepEqual(completed.linkedSouls,[soul])
  assert.deepEqual(completed.receipts.map(r => r.amount),[.04,.06])
  const record = matches(await state(p))[0]
  assert.equal(record.owner,'nft')
  assert.equal(record.price,null)
  assert.equal(record.origin,'Personal Join')
  assert.equal(record.cover,'./assets/oc/oc-look-a.png')
  assert.equal(record.persona,persona)
  assert.equal(record.memories[0].text,memory)
  await exact(p,'Review phases and receipts').click()
  await capture(p,'receipt.png',{raw:true,height:865})
  await click(p,'View Soul')
  assert.equal(path(p),'#/so/soul/'+soul)
  await verifyOverview(p,soul)
  await p.reload()
  await verifyOverview(p,soul)
  await p.setViewportSize({ width:1240,height:1110 })
  await capture(p,'05-soul-after-refresh.png')
  await p.setViewportSize({ width:1240,height:1000 })
  await p.getByRole('button',{name:'Soul Character',exact:true}).click()
  await show(p,persona)
  await p.getByRole('button',{name:'Memory',exact:true}).click()
  await show(p,memory)
  await p.locator('main').getByRole('link',{name:'My Souls',exact:true}).click()
  await title(p,'My Souls')
  await show(p,'1 owned Souls')
  await click(p,'Manage')
  await verifyOverview(p,soul)
  await goto(p,'/so/create/join')
  await title(p,'Last completed Personal Join')
  assert.equal(await button(p,'Start another Soul').count(),0)
  assert.equal(await p.getByRole('button',{name:/TINY Starfarer Original/}).count(),0)
  await capture(p,'06-duplicate-blocked.png',{height:600})
  await click(p,'Open latest result')
  assert.equal(path(p),'#/request/'+id)
  assert.equal(await p.getByTestId('result-soul').innerText(),soul)
  assert.deepEqual(await checkpoint(p,id),completed)
  report.desktop = { nav:'Soulidity → + New → Personal Join', joinRoute:'#/so/create/join',
    walletGate:{ default:'Maker Creator', disconnected:true, wrongWallet:'OC Owner', wrongWalletSelection:false, correctWallet:'NFT Holder' },
    selection:{ requiredValidation:true, noMatch:true, byId:true, backPreservedSelectionAndContent:true, previewBackPreservedContent:true },
    prepared, storageConfirmed, completed, result:{ soulId:soul, stateId:record.stateId, ocId:record.ocId, owner:record.owner, epoch:record.epoch, cover:record.cover,
      originalNft:record.nftId, price:record.price, route:'#/so/soul/'+soul, reloadVerified:true, persona, memory, foundInMySouls:true },
    duplicate:{ resultLabel:'Last completed Personal Join', opensSameRequest:id, extraRequests:0, extraCharges:0, extraSouls:0 } }
  await p.context().close()

  const m = await page({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true })
  await goto(m,'/so/home')
  await click(m,'Open menu')
  await link(m,'Expand to Soul').waitFor()
  await capture(m,'01-mobile-menu.png',{height:620})
  await link(m,'Expand to Soul').click()
  assert.equal(path(m),'#/so/create/join')
  await setWallet(m,'NFT Holder',{gate:true})
  await m.getByRole('button',{name:/TINY Starfarer Original/}).click()
  await title(m,'Select your NFT')
  assert.equal(await m.evaluate(() => innerWidth),390)
  await capture(m,'mobile-selected.png',{raw:true,height:790,settle:true})
  await click(m,'Continue')
  await title(m,'Add a Soul layer')
  assert.ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  assert.equal(matches(await state(m)).length,0)
  report.mobile = { viewport:'390×844', nav:'Open menu → Expand to Soul', selected:nft, continued:'Add a Soul layer', horizontalOverflow:false }
  await m.context().close()

  const q = await page()
  await goto(q,'/so/create/join')
  await setWallet(q,'NFT Holder',{gate:true})
  await q.getByRole('button',{name:/TINY Starfarer Original/}).click()
  await fillContent(q)
  await preview(q)
  const rid = await prepare(q)
  await click(q,'Cancel review')
  await show(q,'Review cancelled')
  const cancelled = await checkpoint(q,rid)
  assert.equal(cancelled.balance,100)
  assert.equal(cancelled.cursor,0)
  await link(q,'Return to original page').click()
  await title(q,'Ready to Join')
  await click(q,'Resume saved request')
  assert.equal(path(q),'#/request/'+rid)
  await click(q,'Resume original request')
  await show(q,'Review storage cost')
  await walletResponse(q)
  await show(q,'Issue Soul layer')
  await walletResponse(q,'rejected')
  await show(q,'Signature declined')
  const rejected = await checkpoint(q,rid)
  assert.equal(rejected.status,'rejected')
  assert.equal(rejected.balance,99.96)
  assert.equal(rejected.cursor,1)
  assert.deepEqual(rejected.linkedSouls,[])
  await capture(q,'07-signature-declined.png',{height:900})
  await click(q,'Resume original request')
  await show(q,'Issue Soul layer')
  await walletResponse(q,'unknown')
  await show(q,'Result unknown')
  const unknown = await checkpoint(q,rid)
  assert.equal(unknown.status,'unknown')
  assert.equal(unknown.cursor,1)
  assert.equal(unknown.balance,99.96)
  assert.ok(unknown.signed)
  await capture(q,'08-unknown.png',{height:905})
  await click(q,'Retry same request')
  assert.deepEqual(await checkpoint(q,rid),unknown)
  await click(q,'Stop retrying request')
  await q.getByRole('dialog',{name:'Stop retrying this request?'}).waitFor()
  await click(q,'Confirm stop retrying')
  await show(q,'Query the original signed transaction before stopping.')
  assert.deepEqual(await checkpoint(q,rid),unknown)
  await link(q,'Return to original page').click()
  await title(q,'Ready to Join')
  await setWallet(q,'OC Owner')
  await link(q,'Saved requests').click()
  await show(q,'No saved requests for this wallet.')
  await goto(q,'/request/'+rid)
  await click(q,'Switch to the preparing demo wallet')
  await q.getByRole('dialog',{name:'Demo wallet'}).getByRole('button',{name:/NFT Holder/}).click()
  await show(q,'Result unknown')
  await q.reload()
  assert.equal(path(q),'#/request/'+rid)
  await show(q,'Result unknown')
  assert.deepEqual(await checkpoint(q,rid),unknown)
  await link(q,'Saved requests').click()
  await q.getByRole('link',{name:new RegExp(rid)}).click()
  await click(q,'Query original transaction')
  await title(q,'Personal Join · Success')
  const recovered = await checkpoint(q,rid)
  assert.equal(recovered.status,'complete')
  assert.equal(recovered.balance,99.90)
  assert.equal(recovered.receipts[1].ref,unknown.signed)
  assert.equal(recovered.receipts[0].ref,rejected.receipts[0].ref)
  assert.equal(recovered.linkedSouls.length,1)
  const recoveredSoul = await q.getByTestId('result-soul').innerText()
  await click(q,'View Soul')
  await q.reload()
  await verifyOverview(q,recoveredSoul)
  await q.getByRole('button',{name:'Memory',exact:true}).click()
  await show(q,memory)
  await setWallet(q,'OC Owner')
  await show(q,'This content is available to the owner and wallets with a matching access grant.')
  assert.equal(await button(q,'Append memory').count(),0)
  assert.equal(await exact(q,memory).count(),0)
  report.recovery = { context:'Fresh isolated ledger; sample IDs restart independently',
    cancelled, returnedToPreviewAndSameRequest:true, rejected, unknown, retryWhileUnknown:'no-op',
    stopWhileUnknown:'blocked; query original first', wrongWalletSavedRequests:'empty', wrongWalletDirectRequest:'blocked; select preparing wallet',
    originalRequestAfterReload:true, recovered, detailAfterReload:recoveredSoul, wrongWalletMemory:'locked and no append action' }
  report.browserErrors = errors
  assert.deepEqual(errors,[])
  await writeFile(join(dir,'run-result.json'),JSON.stringify(report,null,2)+'\n')
  console.log('Verified: main, mobile, duplicate, cancel, decline, unknown, role isolation, readback.',id,soul)
} finally {
  await browser.close()
}
