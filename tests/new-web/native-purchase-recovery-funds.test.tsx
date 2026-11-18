// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { NativePurchaseRecovery } from '../../web/components/souls/native-purchase-recovery'

let root: Root, host: HTMLDivElement, actions: any
const render = () => act(async () => root.render(<NativePurchaseRecovery actions={actions} />))
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  vi.stubGlobal('React', React)
  actions = { record: { phase: 'SUCCEEDED', digest: 'original' }, history: [], historyResults: {}, fundsByDigest: {},
    busy: false, loading: false, needsRecovery: false, error: null,
    checkFunds: vi.fn(), refresh: vi.fn(), check: vi.fn(), resume: vi.fn(), checkHistory: vi.fn() }
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals() })

it('keeps original funds verification available after current custody recovery is complete', async () => {
  await render()
  const verify = [...host.querySelectorAll('button')].find(row => row.textContent === 'Verify original purchase funds')!
  await act(async () => verify.click())
  expect(actions.checkFunds).toHaveBeenCalledExactlyOnceWith('original')
  expect(actions.check).not.toHaveBeenCalled(); expect(actions.resume).not.toHaveBeenCalled()
})
it('shows unknown and failed results without a settlement claim or export', async () => {
  for (const status of ['MISSING', 'PENDING', 'FAILED', 'LEGACY_EFFECTS']) {
    actions.fundsByDigest.original = { proof: { status } }
    await render()
    expect(host.querySelector('[aria-label="Verified original USDC settlement"]')).toBeNull()
    expect(host.querySelector('a[download]')).toBeNull()
    if (status === 'MISSING') expect(host.textContent).toContain('unknown, not failed')
  }
})
it('keeps earlier verified payout evidence visible when a later query fails', async () => {
  actions.fundsByDigest.original = { error: 'Latest query unavailable', proof: { status: 'VERIFIED', checkpoint: '123',
    buyerDebit: '1000000', buyerChangeCoinId: 'original-change', shares: [{ role: 'seller', amount: '900000', owner: 'seller-address' }],
    payouts: [{ roles: ['seller'], amount: '900000', coinIds: ['original-payout'] }], gas: null } }
  await render()
  expect(host.querySelector('[role="alert"]')?.textContent).toContain('Latest query unavailable')
  const settlement = host.querySelector('[aria-label="Verified original USDC settlement"]')!
  expect(settlement.textContent).toContain('900000 · seller-address')
  expect(settlement.textContent).toContain('original-payout')
  expect(settlement.textContent).toContain('current funds')
  expect(settlement.textContent).toContain('Gas evidence is unavailable')
})
it('does not duplicate the current digest in history and disables funds queries while busy', async () => {
  actions.history = [{ phase: 'RETIRED', digest: 'original' }, { phase: 'RETIRED', digest: 'archived' }]
  actions.busy = true
  await render()
  const checks = [...host.querySelectorAll('button')].filter(row => row.textContent === 'Verify original purchase funds')
  expect(checks).toHaveLength(2)
  await act(async () => checks.forEach(button => button.click()))
  expect(actions.checkFunds).not.toHaveBeenCalled()
})
it.each(['PREPARED', 'CANCELLED'])('does not present funds evidence for a %s request', async phase => {
  actions.record.phase = phase
  await render()
  expect(host.querySelector('[aria-label="Original purchase funds"]')).toBeNull()
})
it('exports the public original transaction without signatures or a nonexistent recovery link', async () => {
  const { marketBuyFixture } = await import('./fixtures/market-buy-operation')
  const { createMarketBuyFundsOriginal } = await import('../../web/lib/animacraft/market-buy-funds-original')
  const fixture = await marketBuyFixture()
  const record = { ...fixture.record, phase: 'SUCCEEDED' as const, signature: 'private-signature-value' }
  actions.record = record
  actions.fundsByDigest[record.digest] = { proof: { status: 'VERIFIED', transactionDigest: record.digest,
    checkpoint: '123', buyerDebit: fixture.snapshot.priceAtomic, buyerChangeCoinId: 'change', shares: [], payouts: [],
    gas: null, portableOriginal: createMarketBuyFundsOriginal(record) } }
  await render()
  const link = host.querySelector('a[download]')!
  const encoded = link.getAttribute('href')!
  expect(encoded.startsWith('data:application/json;charset=utf-8,')).toBe(true)
  const text = decodeURIComponent(encoded.split(',')[1])
  expect(JSON.parse(text).packet).toEqual({ bytes: record.bytes, digest: record.digest, expirationEpoch: record.expirationEpoch })
  expect(text).not.toMatch(/private-signature-value|signature|phase|syncStatus/)
  expect(host.querySelector('a[href^="/"]')).toBeNull()
  expect(host.textContent).toContain('does not move funds or prove a recipient’s current balance')
  expect(actions.resume).not.toHaveBeenCalled()
})
