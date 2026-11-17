import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const [previousRef, candidateRef] = process.argv.slice(2)
assert(previousRef && candidateRef, 'Usage: node replay-pack-rollback.mjs <previous-commit> <candidate-commit>')

const temp = mkdtempSync(join(tmpdir(), 'soul-pack-rollback-'))
const git = (...args) => execFileSync('git', args)
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const sourceFiles = ['model.js', 'equipment.js', 'samples.js']
const soulId = 'SOUL-DEMO-TINY'
const wornId = 'ITEM-BODY-B'
const storedId = 'ITEM-GEAR-C'

async function loadModel(ref, name) {
  const commit = git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').toString().trim()
  const dir = join(temp, name)
  mkdirSync(dir)
  writeFileSync(join(dir, 'package.json'), '{"type":"module"}')
  const sources = {}
  for (const file of sourceFiles) {
    const bytes = git('show', commit + ':src/' + file)
    sources[file] = hash(bytes)
    writeFileSync(join(dir, file), bytes)
  }
  const model = await import(pathToFileURL(join(dir, 'model.js')).href)
  const equipment = await import(pathToFileURL(join(dir, 'equipment.js')).href)
  return { commit, sources, model, equipment }
}

function request(api, state, kind, payload, amount) {
  return api.makeRequest(state, {
    key: kind + '/' + (payload.id ?? payload.packId), kind, title: kind, payload,
    phases: [api.phase(kind, amount, kind)], returnTo: '/',
  })
}

function confirm(api, state, kind, payload, amount) {
  const result = api.advance(state, request(api, state, kind, payload, amount).id, 'confirm')
  assert.equal(result.status, 'complete', result.error)
  return result
}

function read(state, packId) {
  const soul = state.souls.find(row => row.id === soulId)
  return {
    soulId, owner: soul.owner, listingPrice: soul.price, marketRevision: soul.marketRev,
    pass: soul.packPasses?.[packId] ?? null, attached: soul.attachedPacks.includes(packId),
    worn: soul.equippedItems.body ?? null, bodySelection: soul.equipment.body,
    items: state.items.filter(row => [wornId, storedId].includes(row.id))
      .map(row => ({ id: row.id, owner: row.owner, wardrobe: row.wardrobeSoulId ?? null })),
    balances: { player: state.balances.player, buyer: state.balances.buyer },
  }
}

function accounts(state, payer, recipients) {
  return {
    payer: state.balances[payer],
    recipients: Object.fromEntries(recipients.map(role => [role, state.revenue[role] ?? 0])),
  }
}

function reconcile(before, after, amount, expectedCredits) {
  const units = value => Math.round(value * 10000)
  const debit = units(before.payer) - units(after.payer)
  const credits = Object.fromEntries(Object.keys(before.recipients)
    .map(role => [role, units(after.recipients[role]) - units(before.recipients[role])]))
  assert.equal(debit, units(amount))
  assert.deepEqual(credits, Object.fromEntries(Object.entries(expectedCredits).map(([role, value]) => [role, units(value)])))
  assert.equal(Object.values(credits).reduce((sum, value) => sum + value, 0), debit)
  return { currency: 'demo USDC', unitsPerDemoUsdc: 10000, debit, credits, before, after }
}

try {
  const previous = await loadModel(previousRef, 'previous')
  const candidate = await loadModel(candidateRef, 'candidate')
  const old = previous.model
  const current = candidate.model
  assert.equal(old.STORAGE_KEY, current.STORAGE_KEY)
  const state = current.initialState()
  const pack = state.packs[0]
  const soul = () => current.ownerAsset(state, 'soul', soulId)
  const packQuote = { packId: pack.id, offerRev: pack.offerRev || 0, makerId: pack.makerId,
    makerVersion: pack.makerVersion, soulId, ownershipEpoch: soul().epoch, split: { price: pack.price } }
  state.role = 'player'

  const pendingId = request(current, state, 'packAccess', packQuote, pack.price).id
  const pending = current.advance(state, pendingId, 'unknown')
  assert.equal(pending.status, 'unknown')
  const onOldRecovery = old.upgradeState(structuredClone(state))
  const oldSettled = old.advance(onOldRecovery, pendingId, 'query')
  assert.equal(oldSettled.status, 'complete')
  assert.equal(oldSettled.receipts[0].ref, pending.signed)
  assert.equal(oldSettled.receipts[0].amount, pack.price)
  assert.equal(read(onOldRecovery, pack.id).pass, null)
  assert.equal(onOldRecovery.entitlements['player/' + pack.id].id, oldSettled.results.passId)
  const beforePurchase = accounts(state, 'player', ['creator', 'protocol'])
  const purchase = current.advance(state, pendingId, 'query')
  assert.equal(purchase.status, 'complete')
  assert.equal(purchase.receipts[0].ref, pending.signed)
  assert.equal(current.advance(state, pendingId, 'query').receipts.length, 1)
  const purchaseSettlement = reconcile(beforePurchase, accounts(state, 'player', ['creator', 'protocol']),
    pack.price, { creator: 3.90, protocol: .10 })

  for (const id of [wornId, storedId]) {
    const item = current.ownerAsset(state, 'item', id)
    confirm(current, state, 'buy', { type: 'item', id, seller: item.owner, price: item.price, marketRev: item.marketRev }, item.price)
  }
  confirm(current, state, 'moveWardrobeItem', { id: soulId, epoch: soul().epoch, revision: soul().revision,
    itemId: storedId, itemRevision: current.ownerAsset(state, 'item', storedId).marketRev, direction: 'store' }, .02)
  confirm(current, state, 'equip', { id: soulId, epoch: soul().epoch, revision: soul().revision,
    look: { ...soul().equipment, body: 'b' }, itemRefs: { body: wornId }, wardrobePolicy: 1 }, .02)
  const beforeList = read(state, pack.id)
  assert.equal(beforeList.worn, wornId)
  assert.equal(beforeList.pass.id, purchase.results.passId)
  assert(beforeList.items.every(row => row.owner === 'player' && row.wardrobe === soulId))

  const listing = { type: 'soul', id: soulId, price: 14, marketRev: soul().marketRev }
  const onOldListing = old.upgradeState(structuredClone(state))
  confirm(old, onOldListing, 'list', { ...listing, equipmentRevision: soul().revision, ownershipEpoch: soul().epoch }, .02)
  const oldListed = read(onOldListing, pack.id)
  assert.equal(oldListed.worn, null)

  confirm(current, state, 'list', { ...listing, wardrobeDelivery: current.wardrobeDelivery(state, soul()) }, .02)
  assert.equal(read(state, pack.id).worn, wornId)
  state.role = 'buyer'
  const quote = { ...listing, seller: 'player', marketRev: soul().marketRev, wardrobeDelivery: current.wardrobeDelivery(state, soul()) }
  const onOldSale = old.upgradeState(structuredClone(state))
  const oldSale = confirm(old, onOldSale, 'buy', quote, quote.price)
  const oldSold = read(onOldSale, pack.id)
  assert.equal(oldSold.owner, 'buyer')
  assert.equal(oldSold.worn, null)
  assert.equal(oldSold.attached, false)
  assert(oldSold.items.every(row => row.owner === 'player' && row.wardrobe === soulId))

  const beforeSale = accounts(state, 'buyer', ['player', 'creator', 'protocol'])
  const sale = confirm(current, state, 'buy', quote, quote.price)
  const saleSettlement = reconcile(beforeSale, accounts(state, 'buyer', ['player', 'creator', 'protocol']),
    quote.price, { player: 13.37, creator: .28, protocol: .35 })
  assert.deepEqual(state.earnings.filter(row => row.sale === sale.id).map(({ wallet, reason, amount }) =>
    ({ wallet, reason, amount })), [
    { wallet: 'creator', reason: 'Maker royalty', amount: .28 },
    { wallet: 'player', reason: 'Soul creator royalty', amount: .70 },
    { wallet: 'player', reason: 'Sale proceeds', amount: 12.67 },
  ])
  const delivered = read(state, pack.id)
  assert.equal(delivered.owner, 'buyer')
  assert.equal(delivered.worn, wornId)
  assert.deepEqual(delivered.pass, beforeList.pass)
  assert.equal(delivered.attached, true)
  assert(delivered.items.every(row => row.owner === 'buyer' && row.wardrobe === soulId))
  assert(candidate.equipment.packUsableOnSoul(state, 'buyer', pack, soul()))

  const onOldAfterDelivery = old.upgradeState(structuredClone(state))
  assert.equal(previous.equipment.packOwned(onOldAfterDelivery, 'buyer', pack), false)
  const duplicate = confirm(old, onOldAfterDelivery, 'packAccess', { packId: pack.id }, pack.price)
  assert.equal(duplicate.receipts[0].amount, pack.price)
  assert.equal(onOldAfterDelivery.balances.buyer, delivered.balances.buyer - pack.price)
  assert.equal(read(onOldAfterDelivery, pack.id).pass.id, purchase.results.passId)
  assert.notEqual(duplicate.results.passId, purchase.results.passId)

  const pin = ({ commit, sources }) => ({ commit, sources })
  process.stdout.write(JSON.stringify({
    scope: 'local H5 model replay with synthetic accounts and demo USDC',
    previous: pin(previous), candidate: pin(candidate), sharedStorageKey: old.STORAGE_KEY,
    current: { purchase: purchase.receipts[0], purchaseSettlement, sale: sale.receipts[0], saleSettlement, beforeList, delivered },
    previousList: oldListed,
    previousSale: { receipt: oldSale.receipts[0], readback: oldSold },
    previousPurchaseAfterDelivery: { receipt: duplicate.receipts[0], walletPass: duplicate.results.passId,
      readback: read(onOldAfterDelivery, pack.id) },
    previousPendingRecovery: { receipt: oldSettled.receipts[0], walletPass: oldSettled.results.passId,
      soulPass: read(onOldRecovery, pack.id).pass },
    writableRollback: 'blocked',
  }, null, 2) + '\n')
} finally {
  rmSync(temp, { recursive: true, force: true })
}
