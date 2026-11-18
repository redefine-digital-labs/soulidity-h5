// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useNativeMarketScope } from '../../web/lib/hooks/use-native-market-scope'

const m = vi.hoisted(() => ({ resolve: vi.fn(), createFallback: vi.fn() }))
vi.mock('../../web/lib/animacraft/browser-native-market-scope', () => ({ resolveBrowserNativeMarketConfig: m.resolve }))
vi.mock('../../web/lib/animacraft/browser-native-market-read', () => ({ getBrowserNativeMarketConfig: m.createFallback }))
const id = (n: number) => `0x${n.toString(16).padStart(64, '0')}`
const a = { soulId: id(12), stateId: id(14) }, b = { soulId: id(22), stateId: id(24) }
const configA = { target: { protocolConfigId: id(1) }, buyTarget: { marketConfigV2Id: id(2) } }
const configB = { target: { protocolConfigId: id(3) }, buyTarget: { marketConfigV2Id: id(4) } }
let root: Root, host: HTMLDivElement, client: QueryClient
let state: ReturnType<typeof useNativeMarketScope>
function Probe({ scope }: { scope: typeof a | null }) {
  state = useNativeMarketScope(scope)
  return <span>{state.config ? state.config.target.protocolConfigId : 'unavailable'}</span>
}
const render = (scope: typeof a | null) => act(async () => root.render(<QueryClientProvider client={client}><Probe scope={scope} /></QueryClientProvider>))
const settle = async (work: () => void) => act(async () => { work(); await new Promise(resolve => setTimeout(resolve, 10)) })
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  vi.clearAllMocks()
  m.resolve.mockReset()
  client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => root.unmount()); host.remove(); client.clear() })
it('supplies null while the exact SoulState release is pending, then exposes its resolved config', async () => {
  let finish!: (value: unknown) => void
  m.resolve.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
  await render(a)
  expect(state.config).toBeNull(); expect(state.isPending).toBe(true)
  expect(m.resolve).toHaveBeenCalledWith({ ...a, signal: expect.any(AbortSignal) })
  expect(m.createFallback).not.toHaveBeenCalled()
  await settle(() => finish(configA))
  expect(state.config).toEqual(configA); expect(state.isPending).toBe(false)
})
it('keeps an unavailable release null after a resolver error without selecting the Create tuple', async () => {
  m.resolve.mockRejectedValueOnce(new Error('No admitted market release for this Soul'))
  await render(a); await settle(() => {})
  expect(state.config).toBeNull(); expect(state.error?.message).toContain('No admitted market release')
  expect(state.isPending).toBe(false); expect(m.resolve).toHaveBeenCalledOnce(); expect(m.createFallback).not.toHaveBeenCalled()
})
it('clears an old config immediately when moving to another Soul and ignores the old late result', async () => {
  let finishA!: (value: unknown) => void, finishB!: (value: unknown) => void, signalA!: AbortSignal
  m.resolve.mockImplementationOnce((request: { signal: AbortSignal }) => {
    signalA = request.signal
    return new Promise(resolve => { finishA = resolve })
  }).mockImplementationOnce(() => new Promise(resolve => { finishB = resolve }))
  await render(a); await render(b)
  expect(signalA.aborted).toBe(true); expect(state.config).toBeNull(); expect(state.isPending).toBe(true)
  await settle(() => finishA(configA))
  expect(state.config).toBeNull(); expect(host.textContent).toBe('unavailable')
  await settle(() => finishB(configB))
  expect(state.config).toEqual(configB); expect(host.textContent).toBe(configB.target.protocolConfigId)
})
it('does not carry a previously resolved Soul config into a different State or disabled scope', async () => {
  m.resolve.mockResolvedValueOnce(configA).mockImplementationOnce(() => new Promise(() => {}))
  await render(a); await settle(() => {})
  expect(state.config).toEqual(configA)
  await render({ ...a, stateId: id(99) })
  expect(state.config).toBeNull(); expect(state.isPending).toBe(true)
  await render(null)
  expect(state.config).toBeNull(); expect(state.isPending).toBe(false)
  expect(m.resolve).toHaveBeenCalledTimes(2); expect(m.createFallback).not.toHaveBeenCalled()
})
