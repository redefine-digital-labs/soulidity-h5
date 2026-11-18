// @vitest-environment jsdom
import React, { act, StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import CreateGasPage from '../../web/app/create/gas/page'

const h = vi.hoisted(() => ({ context: {} as any, publication: {} as any, router: {} as any,
  setResult: vi.fn(), navigate: vi.fn(), publish: vi.fn(), resume: vi.fn(), sign: vi.fn() }))
vi.mock('../../web/node_modules/next/navigation.js', () => ({ useRouter: () => h.router }))
vi.mock('../../web/node_modules/next/link.js', () => ({ default: ({ children, ...props }: any) => <a {...props}>{children}</a> }))
vi.mock('../../web/components/providers/create-soul-provider', () => ({ useCreateSoul: () => h.context }))
vi.mock('../../web/lib/hooks/use-publish', () => ({ usePublish: () => h.publication }))
vi.mock('../../web/components/providers/auth-provider', () => ({ useAuth: () => ({ user: { primarySuiAddress: 'original-wallet' } }) }))
vi.mock('../../web/lib/hooks/use-login', () => ({ useLogin: () => h.sign }))
vi.mock('@mysten/dapp-kit', () => ({ useCurrentWallet: () => ({ isConnecting: false }), useAutoConnectWallet: () => 'attempted' }))
vi.mock('../../web/lib/hooks/use-wallet-balances', () => ({ MIN_SUI_BALANCE: 1n,
  useWalletBalances: () => ({ sui: 1000000000n, loading: false, refresh: vi.fn() }) }))
vi.mock('../../web/components/upload/upload-cost-review', () => ({ formatWal: (value: bigint) => String(value) }))
vi.mock('../../web/components/souls/authoring-recovery-export', () => ({ AuthoringRecoveryExport: () => null }))
vi.mock('../../web/lib/soulidity/soul-authoring-cost-review', () => ({ soulAuthoringCostReview: vi.fn() }))

let root: Root, host: HTMLDivElement
const render = () => act(async () => root.render(<StrictMode><CreateGasPage /></StrictMode>))
const receipt = (digest: string) => ({ txDigest: digest, soulOnChainId: `soul-for-${digest}`, ownerAddress: 'original-wallet', listingStatus: 'unlisted' })
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  vi.clearAllMocks()
  sessionStorage.clear()
  h.context = { name: 'Soul', description: 'Character', tags: '', royalty: 500, collectionBindTarget: null,
    coverImageFile: new File(['cover'], 'cover.png'), charFile: new File(['character'], 'soul.md'),
    memoryFile: new File(['memory'], 'memory.md'), skillsFile: null, setPublishResult: h.setResult }
  h.publication = { status: 'done', error: null, txDigest: 'first-digest', publishData: receipt('first-digest'),
    publish: h.publish, resume: h.resume, suiWallet: { address: 'original-wallet' }, recovery: null,
    loadingRecovery: false, exportingRecovery: false, storageConfirmed: true }
  h.router = { replace: h.navigate }
  host = document.createElement('div'); document.body.append(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => root.unmount()); host.remove(); sessionStorage.clear() })

it('writes and navigates once for the same digest across StrictMode and changing provider/router callbacks', async () => {
  await render()
  expect(h.setResult).toHaveBeenCalledExactlyOnceWith(receipt('first-digest'))
  expect(h.navigate).toHaveBeenCalledExactlyOnceWith('/create/success')
  for (let attempt = 0; attempt < 3; attempt++) {
    h.context = { ...h.context, name: `Provider rerender ${attempt}`, setPublishResult: (value: unknown) => h.setResult(value) }
    h.router = { replace: (value: string) => h.navigate(value) }
    h.publication = { ...h.publication, publishData: { ...receipt('first-digest') } }
    await render()
  }
  expect(h.setResult).toHaveBeenCalledOnce()
  expect(h.navigate).toHaveBeenCalledOnce()
  expect(h.publish).not.toHaveBeenCalled()
  expect(h.resume).not.toHaveBeenCalled()
  expect(h.sign).not.toHaveBeenCalled()
})

it('processes the next confirmed digest once while refusing stale success data during an unfinished operation', async () => {
  await render()
  h.publication = { ...h.publication, status: 'syncing', publishData: receipt('second-digest') }
  await render()
  expect(h.setResult).toHaveBeenCalledOnce()
  expect(h.navigate).toHaveBeenCalledOnce()
  h.publication = { ...h.publication, status: 'done' }
  await render()
  h.context = { ...h.context, setPublishResult: (value: unknown) => h.setResult(value) }
  h.publication = { ...h.publication, publishData: { ...receipt('second-digest') } }
  await render()
  expect(h.setResult).toHaveBeenCalledTimes(2)
  expect(h.setResult).toHaveBeenLastCalledWith(receipt('second-digest'))
  expect(h.navigate).toHaveBeenCalledTimes(2)
  expect(h.navigate).toHaveBeenLastCalledWith('/create/success')
})

it.each(['idle', 'building', 'signing', 'syncing', 'error'])('does not publish completion or navigate for %s despite retained receipt data', async status => {
  h.publication = { ...h.publication, status }
  await render()
  expect(h.setResult).not.toHaveBeenCalled()
  expect(h.navigate).not.toHaveBeenCalled()
  expect(h.publish).not.toHaveBeenCalled()
  expect(h.resume).not.toHaveBeenCalled()
})

it('requires a receipt before treating done as a completed Soul', async () => {
  h.publication = { ...h.publication, publishData: null }
  await render()
  expect(h.setResult).not.toHaveBeenCalled()
  expect(h.navigate).not.toHaveBeenCalled()
})
