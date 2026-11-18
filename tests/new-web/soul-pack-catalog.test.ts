import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createSoulPackCatalog } from '../../web/lib/animacraft/soul-pack-catalog'

const m = vi.hoisted(() => ({ authority: vi.fn(), next: vi.fn(), pack: vi.fn(), discover: vi.fn() }))
vi.mock('../../web/lib/animacraft/native-source-authority', () => ({ readNativeSourceAuthority: m.authority }))
vi.mock('../../web/lib/animacraft/soul-pack-read', () => ({ readSoulPackRelease: m.pack }))
vi.mock('@soulidity/sdk', async original => ({ ...await original<typeof import('@soulidity/sdk')>(),
  createChainObjectDiscovery: m.discover }))
const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
const target = { protocolConfigId: id(1) } as never
function catalog(signal = new AbortController().signal) {
  return createSoulPackCatalog({ client: {} as never, targets: [target], endpoint: 'https://example.invalid/graphql', signal })
}
beforeEach(() => {
  vi.clearAllMocks()
  m.authority.mockReset().mockResolvedValue({ rt: () => `${id(2)}::runtime_v8::PackReleaseV8` })
  m.next.mockReset().mockResolvedValue({ ids: [id(3)], page: { status: 'COMPLETE' } })
  m.discover.mockReset().mockReturnValue({ next: m.next })
  m.pack.mockReset().mockImplementation(async (_client, _target, releaseId) => ({ release: { id: releaseId } }))
})
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers() })
it('retains the exact discovery page after a transient candidate failure', async () => {
  const scan = catalog()
  m.pack.mockRejectedValueOnce(new Error('temporary RPC failure'))
  await expect(scan.next()).rejects.toThrow('temporary RPC failure')
  expect(m.next).toHaveBeenCalledOnce()
  expect(await scan.next()).toMatchObject({ rows: [{ release: { id: id(3) } }], complete: true, hasNext: false })
  expect(m.next).toHaveBeenCalledOnce()
  expect(m.pack.mock.calls.map(call => call[2])).toEqual([id(3), id(3)])
})
it('bounds a noncooperative producer read and permits an explicit retry', async () => {
  vi.useFakeTimers()
  vi.spyOn(AbortSignal, 'timeout').mockImplementation(milliseconds => {
    const controller = new AbortController()
    setTimeout(() => controller.abort(new DOMException('Read timed out', 'TimeoutError')), milliseconds)
    return controller.signal
  })
  const scan = catalog()
  m.authority.mockImplementationOnce(() => new Promise(() => {}))
  const request = scan.next()
  const rejection = expect(request).rejects.toThrow()
  await vi.advanceTimersByTimeAsync(30001)
  await rejection
  expect(m.next).not.toHaveBeenCalled()
  expect(await scan.next()).toMatchObject({ complete: true, rows: [{ release: { id: id(3) } }] })
})
it('keeps discovery incomplete when a bounded producer page reaches its limit', async () => {
  m.next.mockResolvedValueOnce({ ids: [], page: { status: 'LIMIT_REACHED' } })
  expect(await catalog().next()).toEqual({ rows: [], complete: false, hasNext: false, limited: true })
})
it('does not publish a late candidate after the caller aborts', async () => {
  const controller = new AbortController(), scan = catalog(controller.signal)
  let finish!: (value: unknown) => void
  m.pack.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
  const request = scan.next(), rejected = expect(request).rejects.toThrow('closed')
  await vi.waitFor(() => expect(m.pack).toHaveBeenCalledOnce())
  controller.abort(new Error('closed'))
  await rejected
  finish({ release: { id: id(3) } })
  await expect(scan.next()).rejects.toThrow('closed')
})
