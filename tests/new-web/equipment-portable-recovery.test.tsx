// @vitest-environment jsdom
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { EquipmentPortableRecovery } from '../../web/components/souls/equipment-portable-recovery'
import { exportEquipmentRecovery, parseEquipmentRecovery } from '../../web/lib/animacraft/portable-equipment-recovery'
import { equipmentOperationFixture, eid, signer } from './fixtures/equipment-operation'

const mock = vi.hoisted(() => ({ account: null as { address: string } | null, wallet: null as object | null,
  query: vi.fn(), client: { ledgerService: {} } }))
vi.mock('@mysten/dapp-kit', () => ({ useCurrentAccount: () => mock.account, useCurrentWallet: () => ({ currentWallet: mock.wallet }) }))
vi.mock('../../web/lib/animacraft/native-receive', () => ({ createNativeReceiveClient: () => mock.client }))
vi.mock('../../web/lib/animacraft/equipment-operation-query', () => ({ queryOriginalEquipmentOperation: mock.query }))

let host: HTMLDivElement
let root: Root
const { record, bytes } = await equipmentOperationFixture()
const scope = { soulId: record.soulId, stateId: record.stateId }
beforeEach(() => {
  vi.stubGlobal('React', React); vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  mock.account = null; mock.wallet = null; mock.query.mockReset()
  host = document.createElement('div'); document.body.append(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); vi.restoreAllMocks() })

const render = () => act(async () => root.render(<EquipmentPortableRecovery {...scope} />))
const input = () => host.querySelector('input')!
const button = () => [...host.querySelectorAll('button')].find(el => el.textContent === 'Check imported equipment transaction')
async function load(text: string, fileSize = text.length) {
  await act(async () => {
    Object.defineProperty(input(), 'files', { configurable: true, value: [{ size: fileSize, text: async () => text }] })
    input().dispatchEvent(new Event('change', { bubbles: true }))
  })
}
async function check() { await act(async () => button()!.click()) }

it('round-trips exact original bytes without exporting a wallet signature or a local success claim', async () => {
  const { signature } = await signer.signTransaction(bytes)
  const file = exportEquipmentRecovery({ ...record, phase: 'SUCCEEDED', signature })
  const result = parseEquipmentRecovery(file, scope)
  expect(file).not.toContain(signature)
  expect(result).toMatchObject({ digest: record.digest, bytes: record.bytes, signature: null, phase: 'PREPARED', release: { writesEnabled: false } })
  expect(() => parseEquipmentRecovery(file, { ...scope, stateId: eid(500) })).toThrow('another Soul')
  const modified = JSON.parse(file); modified.record.digest = 'invalid'
  expect(() => parseEquipmentRecovery(JSON.stringify(modified), scope)).toThrow()
  const signed = JSON.parse(file); signed.record.phase = 'SIGNED'; signed.record.signature = signature
  expect(() => parseEquipmentRecovery(JSON.stringify(signed), scope)).toThrow('cannot include a signature')
})

it('imports on another device without a wallet and queries the exact digest only on explicit action', async () => {
  const localWrite = vi.spyOn(Storage.prototype, 'setItem')
  await render(); await load(exportEquipmentRecovery(record))
  expect(host.textContent).toContain(record.digest)
  expect(mock.query).not.toHaveBeenCalled()
  mock.query.mockResolvedValueOnce('MISSING')
  await check()
  expect(mock.query).toHaveBeenCalledExactlyOnceWith(mock.client,
    expect.objectContaining({ digest: record.digest, bytes: record.bytes, signature: null }), expect.any(AbortSignal))
  expect(host.textContent).toContain('Original digest unavailable')
  expect(host.textContent).not.toContain('failed on chain')
  mock.query.mockResolvedValueOnce('SUCCEEDED')
  await check()
  expect(host.textContent).toContain('The original transaction succeeded')
  expect(localWrite).not.toHaveBeenCalled()
})

it('rejects an oversized file without reading or querying it', async () => {
  await render(); await load('{}', 1024 * 1024 + 1)
  expect(host.textContent).toContain('Equipment recovery file is too large')
  expect(button()).toBeUndefined()
  expect(mock.query).not.toHaveBeenCalled()
})

it('drops an in-flight recovery and its result when the wallet changes', async () => {
  let finish!: (value: string) => void
  mock.query.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
  await render(); await load(exportEquipmentRecovery(record)); await check()
  const signal = mock.query.mock.calls[0][2] as AbortSignal
  mock.account = { address: eid(500) }; mock.wallet = {}
  await render()
  expect(signal.aborted).toBe(true)
  await act(async () => finish('SUCCEEDED'))
  expect(host.textContent).not.toContain(record.digest)
  expect(host.textContent).not.toContain('The original transaction succeeded')
})
