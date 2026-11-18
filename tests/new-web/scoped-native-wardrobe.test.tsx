// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { expect, it, vi } from 'vitest'
import { ScopedNativeWardrobe } from '../../web/components/souls/scoped-native-wardrobe'
import type { ChainSoulDetail } from '../../web/lib/soulidity/soul-detail-model'

const ports = vi.hoisted(() => ({ config: vi.fn(), read: vi.fn(), panel: vi.fn() }))
vi.mock('../../web/lib/soulidity/browser-wardrobe-release', () => ({ getBrowserWardrobeRelease: ports.config }))
vi.mock('../../web/lib/animacraft/browser-native-equipment', () => ({ readBrowserNativeEquipment: ports.read }))
vi.mock('../../web/components/souls/native-wardrobe', () => ({
  NativeWardrobePanel: (props: unknown) => { ports.panel(props); return <section aria-label="Soul wardrobe" /> },
}))

const id = (value: string) => '0x' + value.repeat(64)
it('mounts only for the exact Maker and holder, then checks again after a cold remount', async () => {
  const soul = { onChainId: id('1'), stateOnChainId: id('2'), viewerAddress: id('3'),
    currentOwnershipEpoch: '4', isOwner: true, originalPackageId: id('5'), provenanceKind: 'animacraft' } as ChainSoulDetail
  const native = { soulidityOriginalPackageId: soul.originalPackageId, equipmentWritesEnabled: false }
  const release = { native, makerRootId: id('6'), privateLoadouts: null }
  ports.config.mockReturnValue(release)
  const snapshot = { soulId: soul.onChainId, stateId: soul.stateOnChainId, owner: soul.viewerAddress,
    ownershipEpoch: soul.currentOwnershipEpoch, rootId: release.makerRootId }
  ports.read.mockResolvedValueOnce({ ...snapshot, rootId: id('7') }).mockResolvedValueOnce(snapshot)
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const host = document.createElement('div')
  const root = createRoot(host)
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const render = async (key: string, props = soul) => {
    await act(async () => root.render(<QueryClientProvider client={client}><ScopedNativeWardrobe key={key} soul={props} /></QueryClientProvider>))
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 12)) })
  }
  try {
    await render('other')
    expect(ports.panel).not.toHaveBeenCalled()
    await render('same')
    expect(ports.panel).toHaveBeenLastCalledWith({ soulObjectId: soul.onChainId, stateObjectId: soul.stateOnChainId,
      expectedMakerRootId: release.makerRootId, initialSnapshot: snapshot, target: native, privateLoadouts: null })
    expect(ports.read.mock.calls.every(([, deps]) => deps.target() === native)).toBe(true)
    await render('foreign', { ...soul, isOwner: false, viewerAddress: id('8') })
    expect(host.querySelector('[aria-label="Soul wardrobe"]')).toBeNull()
    expect(ports.read).toHaveBeenCalledTimes(2)
  } finally {
    await act(async () => root.unmount())
    client.clear()
    vi.unstubAllGlobals()
  }
})
