// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import CreateSuccessPage from '../../web/app/create/success/page'

const m = vi.hoisted(() => ({ reset: vi.fn(), replace: vi.fn(), start: vi.fn(), result: null as any }))
vi.mock('../../web/node_modules/next/navigation.js', () => ({ useRouter: () => ({ replace: m.replace }) }))
vi.mock('../../web/node_modules/next/link.js', () => ({ default: ({ children, ...props }: any) => <a {...props}>{children}</a> }))
vi.mock('../../web/components/providers/create-soul-provider', () => ({ useCreateSoul: () => ({ isHydrated: true, reset: m.reset,
  publishResult: m.result }) }))
vi.mock('../../web/lib/hooks/use-publish', () => ({ usePublish: () => ({ status: 'idle', loadingRecovery: false,
  suiWallet: { address: 'creator' }, error: null, startAnother: m.start }) }))
let root: ReturnType<typeof createRoot>, host: HTMLDivElement
beforeEach(async () => {
  (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true
  m.reset.mockReset(); m.replace.mockReset(); m.start.mockReset()
  m.result = { txDigest: 'mint-digest', soulOnChainId: 'soul-id', ownerAddress: 'creating-wallet',
    listingStatus: 'unlisted', authoringCompletionKey: 'completion-key' }
  host = document.createElement('div'); document.body.append(host); root = createRoot(host)
  await act(async () => root.render(<CreateSuccessPage />))
})
afterEach(async () => { await act(async () => root.unmount()); host.remove() })
it('hands off the exact receipt Soul and original wallet to My Souls', () => {
  expect(host.textContent).toContain('2 of 2 confirmed')
  expect(host.textContent).toContain('mint-digest')
  const manage = [...host.querySelectorAll('a')].find(a => a.textContent?.startsWith('Manage in My Souls'))
  expect(manage?.getAttribute('href')).toBe('/my-souls?soul=soul-id&wallet=creating-wallet')
  expect([...host.querySelectorAll('a')].find(a => a.textContent?.startsWith('View Soul'))?.getAttribute('href')).toBe('/souls/soul-id')
})
it('returns a cold success URL without a receipt to the original recovery page', async () => {
  m.result = null
  await act(async () => root.render(<CreateSuccessPage />))
  expect(host.querySelector('[aria-label="Creation receipt"]')).toBeNull()
  expect(m.replace).toHaveBeenCalledExactlyOnceWith('/create/gas')
  expect(m.reset).not.toHaveBeenCalled()
  expect(m.start).not.toHaveBeenCalled()
})
it.each(['listed', 'unlisted'])('shows listing receipts only for a confirmed %s outcome', async listingStatus => {
  m.result = { ...m.result, listingStatus, listingObjectOnChainId: 'listing-from-original-effects', listedPriceAtomic: '1250000' }
  await act(async () => root.render(<CreateSuccessPage />))
  const receipt = host.querySelector('[aria-label="Creation receipt"]')!
  const rows = [...receipt.querySelectorAll('dl > div')]
  const value = (label: string) => rows.find(row => row.querySelector('dt')?.textContent === label)?.querySelector('dd')?.textContent
  expect(value('Soul ID')).toBe('soul-id')
  expect(value('Creating wallet')).toBe('creating-wallet')
  expect(value('Mint transaction digest')).toBe('mint-digest')
  expect(value('Walrus storage')).toBe('Confirmed')
  expect(value('Soul mint')).toBe('Confirmed')
  if (listingStatus === 'listed') {
    expect(value('Market listing ID')).toBe('listing-from-original-effects')
    expect(value('Listed price')).toContain('1.25')
  } else {
    expect(value('Market listing ID')).toBeUndefined()
    expect(value('Listed price')).toBeUndefined()
    expect(receipt.textContent).not.toContain('listing-from-original-effects')
  }
  expect([...receipt.querySelectorAll('a')].find(a => a.textContent?.startsWith('Manage in My Souls'))?.getAttribute('href'))
    .toBe('/my-souls?soul=soul-id&wallet=creating-wallet')
  expect(m.reset).not.toHaveBeenCalled()
})
it.each(['listed', 'unlisted'])('keeps a Collection-bound %s Soul linked to its own receipt and original wallet', async listingStatus => {
  m.result = { ...m.result, listingStatus, soulOnChainId: 'original-soul-id', ownerAddress: 'original-wallet',
    collectionOnChainId: 'original-collection-id', listingObjectOnChainId: 'original-listing-id', listedPriceAtomic: '2000000' }
  await act(async () => root.render(<CreateSuccessPage />))
  const links = [...host.querySelectorAll('a')]
  expect(links.find(a => a.textContent === 'View Collection')?.getAttribute('href')).toBe('/collections/original-collection-id')
  expect(links.find(a => a.textContent?.startsWith('View Soul'))?.getAttribute('href')).toBe('/souls/original-soul-id')
  expect(links.find(a => a.textContent?.startsWith('Manage in My Souls'))?.getAttribute('href'))
    .toBe('/my-souls?soul=original-soul-id&wallet=original-wallet')
  expect(host.textContent).toContain('mint-digest')
  expect(m.replace).not.toHaveBeenCalled()
})
it.each([false, true])('Create Another only resets the original form after confirmed archival (%s)', async accepted => {
  m.start.mockResolvedValue(accepted)
  const button = [...host.querySelectorAll('button')].find(b => b.textContent === 'Create Another Soul')!
  expect(button).toBeTruthy()
  await act(async () => button.click())
  expect(m.start).toHaveBeenCalledWith('mint-digest', 'completion-key')
  if (accepted) { expect(m.reset).toHaveBeenCalledOnce(); expect(m.replace).toHaveBeenCalledWith('/create') }
  else { expect(m.reset).not.toHaveBeenCalled(); expect(m.replace).not.toHaveBeenCalled() }
})
