// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { NativeShowcase } from '../../web/components/souls/native-showcase'
const ports = vi.hoisted(() => ({ read: vi.fn(), render: vi.fn(), create: vi.fn(), revoke: vi.fn() }))
vi.mock('../../web/lib/animacraft/native-showcase', () => ({ readNativeShowcase: ports.read, renderNativeShowcase: ports.render }))
vi.mock('../../web/lib/animacraft/native-receive', () => ({ createNativeReceiveClient: () => ({}) }))
vi.mock('../../web/lib/animacraft/browser-soul-pack', () => ({ browserSoulPackTargets: () => [] }))
const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
const target = { protocolConfigId: id(1) } as any
function view(open = true) {
  return { open, identity: 'owner-epoch-and-inventory', snapshot: {},
    items: [{ id: id(4), kind: 'base', equipped: false }, { id: id(5), kind: 'external', equipped: true }],
    packs: [{ id: id(6), releaseId: id(7) }], nextPackCursor: 'next-packs', nextPackStyleCursor: 'next-styles', nextStyleStart: 50,
    styles: [{ key: 'maker-style', label: 'Maker Style', kind: 'maker' },
      { key: 'base-style', label: 'Stored Base Style', kind: 'base' },
      { key: 'external-style', label: 'Worn External Style', kind: 'external' },
      { key: 'pack-style', label: 'Soul Pack Style', kind: 'pack', temporaryPart: true }] }
}
let host: HTMLDivElement, root: Root, client: QueryClient
async function mount(soulId = id(2)) {
  const node = (soul: string) => <QueryClientProvider client={client}><NativeShowcase soulId={soul} stateId={id(3)} target={target} /></QueryClientProvider>
  await act(async () => root.render(node(soulId)))
  return { client, rerenderSoul: async (soul: string) => { await act(async () => root.render(node(soul))) } }
}
async function waitFor(check: () => void) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try { check(); return } catch (cause) { if (attempt === 29) throw cause }
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 5)) })
  }
}
const image = (alt: string) => host.querySelector<HTMLImageElement>(`img[alt="${alt}"]`)
async function change(index: number, value: string) {
  await act(async () => { const select = host.querySelectorAll('select')[index]; select.value = value; select.dispatchEvent(new Event('change', { bubbles: true })) })
}
async function click(label: string) {
  await waitFor(() => expect([...host.querySelectorAll('button')].some(button => button.textContent === label)).toBe(true))
  await act(async () => [...host.querySelectorAll('button')].find(button => button.textContent === label)!.click())
}
beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  host = document.createElement('div'); document.body.append(host); root = createRoot(host)
  ports.read.mockImplementation(async () => view())
  ports.render.mockImplementation(async () => new Blob(['public'], { type: 'image/png' }))
  ports.create.mockImplementation(() => 'blob:public-preview')
  Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: ports.create })
  Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: ports.revoke })
})
afterEach(async () => { await act(async () => root.unmount()); client.clear(); host.remove(); vi.unstubAllGlobals() })
it('switches among actual wardrobe and Soul Pack sources with local preview labels and exact paging', async () => {
  await mount()
  await waitFor(() => expect(image('Current publicly equipped Soul appearance')).not.toBeNull())
  await change(0, `item:${id(4)}`)
  await waitFor(() => expect(host.textContent).toContain('Stored Base Style'))
  await change(1, 'base-style')
  await waitFor(() => expect(image('Local public try-on preview')).not.toBeNull())
  expect(ports.render).toHaveBeenLastCalledWith(expect.objectContaining({ soulId: id(2), itemId: id(4), styleKey: 'base-style' }))
  await change(0, `pack:${id(6)}`)
  await waitFor(() => expect(host.textContent).toContain('New Part · Soul Pack Style'))
  await click('More Pack Styles')
  await waitFor(() => expect(ports.read).toHaveBeenLastCalledWith(expect.anything(), target,
    expect.objectContaining({ pack: { passId: id(6), styleCursor: 'next-styles' } }), expect.anything()))
  await click('First Pack page')
  await click('More Soul Packs')
  await waitFor(() => expect(ports.read).toHaveBeenLastCalledWith(expect.anything(), target,
    expect.objectContaining({ pack: { cursor: 'next-packs' } }), expect.anything()))
})
it('removes a revoked public preview and exposes closure without rendering again', async () => {
  const f = await mount()
  await waitFor(() => expect(image('Current publicly equipped Soul appearance')).not.toBeNull())
  const renders = ports.render.mock.calls.length
  ports.read.mockImplementation(async () => view(false))
  await act(async () => { await f.client.invalidateQueries({ queryKey: ['native-showcase'] }) })
  await waitFor(() => expect(host.textContent).toContain('The owner has closed public try-on for this Soul.'))
  expect(host.querySelector('img')).toBeNull()
  expect(ports.render).toHaveBeenCalledTimes(renders)
  expect(ports.revoke).toHaveBeenCalledWith('blob:public-preview')
})
it('clears the source and draft when navigating to another Soul', async () => {
  const f = await mount()
  await waitFor(() => expect(image('Current publicly equipped Soul appearance')).not.toBeNull())
  await change(0, `pack:${id(6)}`)
  await waitFor(() => expect(host.textContent).toContain('New Part · Soul Pack Style'))
  await change(1, 'pack-style')
  await waitFor(() => expect(image('Local public try-on preview')).not.toBeNull())
  await f.rerenderSoul(id(20))
  await waitFor(() => expect(host.querySelector('select')?.value).toBe('maker'))
  await waitFor(() => expect(ports.render).toHaveBeenLastCalledWith(expect.objectContaining({ soulId: id(20), styleKey: null, pack: {} })))
})
