import { afterEach, expect, it, vi } from 'vitest'
import { bcs, TypeTagSerializer } from '@mysten/sui/bcs'
import { Inputs, Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { fromBase64, toBase64 } from '@mysten/sui/utils'
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519'
import { authoringZeroFileVerifierFixture, authoringPaidCoverVerifierFixture } from './fixtures/soul-authoring-verifier'
import { soulAuthoringHistoryFixture } from './fixtures/soul-authoring-history'
import { batchHistoryFixture } from './fixtures/walrus-batch-history'
import { activityHash } from './fixtures/activity-transaction-evidence'
import { contentAppendFixtureId as id } from './fixtures/content-append-preparation'
import { createSoulAuthoringWallet } from '../../web/lib/soulidity/soul-authoring-wallet'
import { createSoulAuthoringPacketParser, type SoulAuthoringPacketRecord } from '../../web/lib/soulidity/soul-authoring-packet'
import { createWalrusBatchRecord, walrusBatchRecordHash, type WalrusBatchStore } from '../../web/lib/upload/walrus-batch-store'
import type { SoulAuthoringPacketJournal } from '../../web/lib/soulidity/soul-authoring-journal'
import { marketCancelCheckpointFixture } from './fixtures/market-cancel-operation'
import { MAINNET_GENESIS_DIGEST } from '../../web/lib/animacraft/mainnet-chain'

afterEach(() => vi.restoreAllMocks())
// Real composer, full history verifier and Ed25519 signatures. Only RPC/SDK
// resolution, wallet UI and disk are controlled; not Move/network acceptance.
async function fixture(paid = false, kind: 'ORDINARY' | 'IMPORTED' | 'JOINED' | null = null, addressGas = false) {
  const cover = paid ? await authoringPaidCoverVerifierFixture() : null
  if (cover) cover.w.base.systemSpy.mockResolvedValue({ id: cover.w.base.systemId, version: '2',
    package_id: cover.w.base.certifyPackage, new_package_id: null })
  const direct = kind ? await (async () => {
    const fixture = await soulAuthoringHistoryFixture({ kind, register: 'none', newKiosk: true }), built = fixture.build()
    return { ...fixture, ...built, p: built.preparation }
  })() : null
  const f = direct ?? (cover ? { ...cover, record: cover.consume, client: cover.w.transport,
    signer: Ed25519Keypair.fromSecretKey(new Uint8Array(32).fill(8)) } : await authoringZeroFileVerifierFixture())
  const paidRegistration = direct ? await batchHistoryFixture(0, 'address', f.p.manifest.request.author) : null
  const original = Transaction.from(f.record.packet.bytes).getData()
  const parser = createSoulAuthoringPacketParser(f.p)
  let head: SoulAuthoringPacketRecord | null = cover ? structuredClone(f.record) : null, locked = false, executed = false
  let upload = cover ? structuredClone(cover.upload) : createWalrusBatchRecord(f.p.preparation)
  const events: string[] = [], resolveFullGas = vi.fn()
  const journal: SoulAuthoringPacketJournal = {
    exclusive: async (_key, work) => { if (locked) throw Error('BUSY'); locked = true; try { return await work() } finally { locked = false } },
    history: async () => cover ? [{ ...structuredClone(cover.register), packet: { ...cover.register.packet, phase: 'SUCCEEDED' } }] : [], read: async () => structuredClone(head),
    write: async (_key, next) => { if (!locked) throw Error('LOCK_REQUIRED'); head = parser.parse(next); events.push(`saved:${next.packet.phase}`) },
  }
  const uploads: WalrusBatchStore = {
    exclusive: async (_key, work) => work(), read: async () => structuredClone(upload),
    create: async () => { throw Error('Unexpected new upload') },
    compareAndSwap: vi.fn(async (_key, expected, next) => {
      if (walrusBatchRecordHash(upload) !== expected) throw Error('CAS changed')
      upload = structuredClone(next); events.push('accepted')
    }),
    archive: async () => { throw Error('Unexpected archive') }, readArchive: async () => null,
  }
  const sign = vi.fn(async (tx: Transaction) => { events.push('sign'); return f.signer.signTransaction(await tx.build()) })
  const approve = vi.fn(async () => { events.push('approve'); return true })
  const execute = vi.fn(async ({ transaction }: { transaction: Uint8Array }) => {
    if (toBase64(transaction) !== f.record.packet.bytes) throw Error('Fixture transaction differs')
    events.push('broadcast'); executed = true; return {} as any
  })
  const simulate = vi.fn(async (input: any) => ({ response: { transaction: {
    transaction: { bcs: { value: input.transaction.bcs.value } }, effects: { status: { success: true } },
  } } }))
  const transport = f.client as any
  if (direct) {
    const { author, mints } = direct.p.manifest.request, source = mints[0].source
    const moveType = source && TypeTagSerializer.parseFromStr(source.objectType)
    const contents = source && bcs.Address.serialize(source.objectId).toBytes()
    const raw = moveType && 'struct' in moveType && contents ? bcs.Object.serialize({
      data: { Move: { type: { Other: moveType.struct }, hasPublicTransfer: true, version: '11', contents } },
      owner: { AddressOwner: author }, previousTransaction: original.gasData.payment![0].digest, storageRebate: '0',
    }).toBytes() : null
    Object.assign(transport.ledgerService, {
      getServiceInfo: vi.fn(async () => ({ response: { chainId: MAINNET_GENESIS_DIGEST } })),
      getTransaction: vi.fn(async ({ digest }: { digest: string }) => {
        if (digest !== head?.packet.digest) throw Error('Unexpected alternate digest')
        throw Object.assign(Error('Not found'), { code: 'NOT_FOUND' })
      }),
      batchGetObjects: vi.fn(async ({ requests }: { requests: Array<{ objectId: string }> }) => {
        if (!source || !raw || requests.length !== 1 || requests[0].objectId !== source.objectId) throw Error('Unexpected source lookup')
        return { response: { objects: [{ result: { oneofKind: 'object', object: { objectId: source.objectId, version: 11n,
          digest: activityHash('Object', raw), bcs: { value: raw } } } }] } }
      }),
    })
  }
  const get = transport.ledgerService.getTransaction.getMockImplementation()
  transport.ledgerService.getTransaction.mockImplementation(async (input: any) => {
    if (!executed && input.digest === f.record.packet.digest) throw Object.assign(Error('Not found'), { code: 'NOT_FOUND' })
    return get(input)
  })
  transport.ledgerService.getEpoch = vi.fn(async () => ({ response: { epoch: { epoch: BigInt(f.record.packet.expirationEpoch) - 1n } } }))
  transport.transactionExecutionService = { simulateTransaction: simulate }
  transport.core = {
    ...paidRegistration?.base.client.core,
    executeTransaction: execute,
    getChainIdentifier: async () => ({ chainIdentifier: MAINNET_GENESIS_DIGEST }),
    getProtocolConfig: vi.fn(async () => ({ protocolConfig: { attributes: {
      max_tx_size_bytes: '131072', max_programmable_tx_commands: '1024', max_pure_argument_size: '16384',
    } } })),
    resolveTransactionPlugin: () => async (data: any, options: any, next: () => Promise<void>) => {
      data.inputs = data.inputs.map((input: any) => {
        if (!input.UnresolvedObject) return input
        const objectId = input.UnresolvedObject.objectId
        if (objectId === paidRegistration?.base.systemId) return Inputs.SharedObjectRef({ objectId, initialSharedVersion: '1', mutable: true })
        const found = original.inputs.find(i => i.Object?.SharedObject?.objectId === objectId || i.Object?.ImmOrOwnedObject?.objectId === objectId)
        if (!found) throw Error('Unexpected fixture object'); return structuredClone(found)
      })
      data.gasData = structuredClone(original.gasData)
      if (!options.onlyTransactionKind) resolveFullGas()
      if (addressGas) data.gasData.payment = []
      await next()
    },
  }
  const lifetime = { signal: f.controller.signal, getAddress: vi.fn(() => f.p.manifest.request.author), isCurrent: vi.fn(() => true) }
  const walrus = paidRegistration?.base.walrus ?? cover?.w.base.walrus ?? { reset: vi.fn() } as any
  if (paidRegistration) {
    const { base } = paidRegistration, cache = base.client.cache.scope('@mysten/walrus'), reset = walrus.reset.bind(walrus)
    vi.spyOn(walrus, 'reset').mockImplementation(() => {
      reset()
      cache.readSync(['getSystemPackageId'], () => base.registerPackage)
      cache.readSync(['walType'], () => `${id(6)}::wal::WAL`)
    })
  }
  const wallet = createSoulAuthoringWallet({ client: transport, walrus, preparation: f.p, lifetime,
    getTarget: () => f.p.manifest.request.target, authoring: { read: async () => structuredClone(f.p) }, uploads, journal, sign, approve })
  return { ...f, wallet, journal, uploads, lifetime, events, sign, approve, execute, simulate, transport,
    resolveFullGas, head: () => head, setHead: (r: SoulAuthoringPacketRecord) => { head = r }, stored: () => upload,
    run: () => wallet.run(f.record.plan.step), setExecuted: (value: boolean) => { executed = value } }
}
it('constructs, persists, approves, signs exact bytes and accepts real historical registration without a second payment', async () => {
  const f = await fixture(), result = await f.run()
  expect(result.status).toBe('SUCCEEDED'); expect(f.head()?.packet.phase).toBe('SUCCEEDED')
  expect(f.stored().registration?.packet.digest).toBe(f.record.packet.digest)
  expect(f.events.indexOf('approve')).toBeLessThan(f.events.indexOf('saved:SIGNING'))
  expect(f.events.indexOf('saved:SIGNED')).toBeLessThan(f.events.indexOf('broadcast'))
  expect(f.events.indexOf('broadcast')).toBeLessThan(f.events.indexOf('accepted'))
  await f.run(); expect(f.sign).toHaveBeenCalledTimes(1); expect(f.execute).toHaveBeenCalledTimes(1)
})
it('declined exact-packet approval never invokes a wallet or broadcaster', async () => {
  const f = await fixture(); f.approve.mockResolvedValue(false)
  await expect(f.run()).rejects.toThrow('USER_DECLINED_PACKET')
  expect(f.sign).not.toHaveBeenCalled(); expect(f.execute).not.toHaveBeenCalled()
  expect(f.head()?.packet).toEqual({ ...f.record.packet, phase: 'PREPARED', signature: null })
  expect(f.events).toEqual(['saved:PREPARED'])
  expect(f.approve).toHaveBeenCalledExactlyOnceWith(f.head())
})
it.each((['ORDINARY', 'IMPORTED', 'JOINED'] as const).flatMap(kind => (['SIGNING', 'SIGNED'] as const).map(phase => ({ kind, phase }))))(
  '$kind leaves a declined REGISTER unsigned and only queries an unconfirmed $phase original', async ({ kind, phase }) => {
  const f = await fixture(false, kind)
  f.approve.mockResolvedValueOnce(false)
  await expect(f.run()).rejects.toThrow('USER_DECLINED_PACKET')
  const prepared = f.head()!
  expect(prepared.packet).toMatchObject({ phase: 'PREPARED', signature: null })
  expect(f.events).toEqual(['saved:PREPARED'])
  expect(f.approve).toHaveBeenCalledExactlyOnceWith(prepared)
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
  const packet = { ...prepared.packet, phase,
    signature: phase === 'SIGNED' ? (await f.signer.signTransaction(fromBase64(prepared.packet.bytes))).signature : null }
  const original = { ...prepared, packet }
  f.setHead(original)
  const lookup = f.transport.ledgerService.getTransaction
  lookup.mockClear()
  f.transport.ledgerService.batchGetObjects.mockClear()
  f.approve.mockClear()
  f.simulate.mockClear()
  f.events.length = 0
  const outcome = await f.run()
  expect(outcome.status).toBe('MISSING')
  expect(lookup).toHaveBeenCalledOnce()
  expect(lookup.mock.calls[0][0].digest).toBe(packet.digest)
  expect(outcome.record).toEqual(original)
  expect(f.head()).toEqual(original)
  expect(f.approve).not.toHaveBeenCalled()
  expect(f.simulate).not.toHaveBeenCalled()
  expect(f.transport.ledgerService.batchGetObjects).not.toHaveBeenCalled()
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
  expect(f.events).toEqual([])
})
it('explicitly cancels the exact unsigned Collection packet after declining review', async () => {
  const f = await fixture()
  f.approve.mockResolvedValueOnce(false)
  await expect(f.run()).rejects.toThrow('USER_DECLINED_PACKET')
  const { plan, packet } = f.head()!
  const outcome = await f.wallet.run(plan.step, { cancelUnsigned: true, expectedPacket: packet })
  expect(outcome).toMatchObject({ status: 'MISSING', record: { packet: { ...packet, phase: 'CANCELLED', signature: null } } })
  expect(f.approve).toHaveBeenCalledTimes(1)
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
  expect(f.events).toEqual(['saved:PREPARED', 'saved:CANCELLED'])
})
it('rechecks the actual Personal Join source after approval and leaves the original REGISTER unsigned if the source changed', async () => {
  const f = await fixture(false, 'JOINED')
  f.approve.mockImplementation(async () => {
    f.transport.ledgerService.batchGetObjects.mockResolvedValue({ response: { objects: [{ result: { oneofKind: 'error', error: { code: 5 } } }] } })
    return true
  })
  await expect(f.run()).rejects.toThrow('The selected source asset is unavailable')
  expect(f.head()?.packet).toMatchObject({ phase: 'PREPARED', signature: null })
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
})
it.each(['SIGNING', 'SIGNED'] as const)('paid Collection retains an unconfirmed %s MINT and the accepted original registration', async phase => {
  const f = await fixture(true), before = f.stored()
  const packet = { ...f.record.packet, phase,
    signature: phase === 'SIGNED' ? (await f.signer.signTransaction(fromBase64(f.record.packet.bytes))).signature : null }
  const original = { ...f.record, packet }
  f.setHead(original)
  const lookup = f.transport.ledgerService.getTransaction
  lookup.mockClear()
  const result = await f.run()
  expect(result).toMatchObject({ status: 'MISSING', record: original })
  expect(lookup.mock.calls.map(([request]: [{ digest: string }]) => request.digest)).toEqual([packet.digest])
  expect(f.head()).toEqual(original)
  expect(f.stored()).toEqual(before)
  expect(f.approve).not.toHaveBeenCalled()
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
  expect(f.uploads.compareAndSwap).not.toHaveBeenCalled()
})
it.each(['SIGNING', 'SIGNED'] as const)('retires %s only after a later checkpoint and another exact query, retaining proof/signature', async phase => {
  const f = await fixture(), packet = { ...f.record.packet, phase,
    signature: phase === 'SIGNED' ? (await f.signer.signTransaction(fromBase64(f.record.packet.bytes))).signature : null }
  f.setHead({ ...f.record, packet })
  const expiry = marketCancelCheckpointFixture(String(BigInt(packet.expirationEpoch) + 1n))
  const order: string[] = []
  f.transport.ledgerService.getCheckpoint.mockImplementation(async () => { order.push('checkpoint'); return { response: { checkpoint: expiry.checkpoint } } })
  f.transport.ledgerService.getTransaction.mockImplementation(async () => { order.push('query'); throw Object.assign(Error('not found'), { code: 'NOT_FOUND' }) })
  const result = await f.wallet.run(f.record.plan.step, { retireExpired: true, expectedPacket: packet })
  expect(order).toEqual(['query', 'checkpoint', 'query'])
  expect(result.record.packet).toEqual({ ...packet, phase: 'RETIRED' })
  expect(result.record.retirement).toEqual({ priorPhase: phase, checkpoint: expiry.evidence })
  expect(f.sign).not.toHaveBeenCalled(); expect(f.execute).not.toHaveBeenCalled(); expect(f.approve).not.toHaveBeenCalled()
  order.length = 0
  expect(await f.wallet.query(result.record)).toEqual({ status: 'MISSING' })
  expect(order).toEqual(['checkpoint', 'query'])
  f.transport.ledgerService.getTransaction.mockResolvedValueOnce({ response: { transaction: {} } })
  await expect(f.wallet.query(result.record)).rejects.toThrow('RETIRED_TRANSACTION_FOUND')
})
it('a failed query after the expiry checkpoint keeps the original packet active', async () => {
  const f = await fixture(), before = { ...f.record, packet: { ...f.record.packet, phase: 'SIGNING' as const, signature: null } }
  f.setHead(before)
  const expiry = marketCancelCheckpointFixture(String(BigInt(before.packet.expirationEpoch) + 1n))
  f.transport.ledgerService.getCheckpoint.mockResolvedValue({ response: { checkpoint: expiry.checkpoint } })
  f.transport.ledgerService.getTransaction.mockRejectedValueOnce(Object.assign(Error('missing'), { code: 'NOT_FOUND' }))
    .mockRejectedValueOnce(Error('network unavailable'))
  await expect(f.wallet.run(f.record.plan.step, { retireExpired: true })).rejects.toThrow('network unavailable')
  expect(f.head()).toEqual(before); expect(f.execute).not.toHaveBeenCalled()
})
it('resumes the exact paid cover certification using SDK reconstruction and accepts real full consumption proof', async () => {
  const f = await fixture(true), result = await f.run()
  expect(result.status).toBe('SUCCEEDED')
  expect(f.stored().consumptions.map(c => c.indices)).toEqual([[0]])
  expect(f.sign).toHaveBeenCalledTimes(1); expect(f.execute).toHaveBeenCalledTimes(1)
  await f.run(); expect(f.sign).toHaveBeenCalledTimes(1); expect(f.execute).toHaveBeenCalledTimes(1)
})
it('rejects a wallet response with different bytes', async () => {
  const f = await fixture()
  f.sign.mockImplementation(async () => ({ bytes: 'AQ==', signature: 'AQ==' }))
  await expect(f.run()).rejects.toThrow('WALLET_CHANGED_BYTES')
  expect(f.execute).not.toHaveBeenCalled(); expect(f.head()?.packet.phase).toBe('SIGNING')
})
it('rechecks wallet generation after the approval dialog', async () => {
  const f = await fixture(); f.approve.mockImplementation(async () => { f.lifetime.isCurrent.mockReturnValue(false); return true })
  await expect(f.run()).rejects.toThrow('LIFETIME_CHANGED')
  expect(f.sign).not.toHaveBeenCalled(); expect(f.execute).not.toHaveBeenCalled()
})
it('rejects additional business commands before asking for approval or signature', async () => {
  const f = await fixture(), tx = Transaction.from(f.record.packet.bytes)
  tx.moveCall({ target: '0x2::fixture::unexpected' })
  const bytes = TransactionDataBuilder.restore(tx.getData()).build(), record = structuredClone(f.record)
  record.packet = { ...record.packet, phase: 'PREPARED', signature: null, bytes: toBase64(bytes), digest: TransactionDataBuilder.getDigestFromBytes(bytes) }
  f.setHead(record)
  await expect(f.run()).rejects.toThrow('WHOLE_TRANSACTION_TEMPLATE_MISMATCH')
  expect(f.approve).not.toHaveBeenCalled(); expect(f.sign).not.toHaveBeenCalled()
})
it('rejects unsuccessful exact-byte simulation before signing', async () => {
  const f = await fixture()
  f.simulate.mockImplementation(async (input: any) => ({ response: { transaction: {
    transaction: { bcs: { value: input.transaction.bcs.value } }, effects: { status: { success: false } },
  } } }))
  await expect(f.run()).rejects.toThrow('EXACT_SIMULATION_REJECTED')
  expect(f.sign).not.toHaveBeenCalled()
})
it('recovers a lost broadcast response by query, then durably accepts without signing again', async () => {
  const f = await fixture(), send = f.execute.getMockImplementation()!
  f.execute.mockImplementationOnce(async input => { await send(input); throw Error('Lost response') })
  await expect(f.run()).rejects.toThrow('Lost response')
  expect(f.head()?.packet.phase).toBe('SIGNED')
  await f.run(); expect(f.sign).toHaveBeenCalledTimes(1); expect(f.execute).toHaveBeenCalledTimes(1)
  expect(f.stored().registration).not.toBe(null)
})
it('keeps a pure historical query available after disconnect without accepting or broadcasting', async () => {
  const f = await fixture(); f.setHead(f.record); f.setExecuted(true); f.lifetime.getAddress.mockReturnValue('disconnected')
  expect((await f.wallet.query(f.record)).status).toBe('SUCCEEDED')
  expect(f.stored().registration).toBe(null); expect(f.sign).not.toHaveBeenCalled(); expect(f.execute).not.toHaveBeenCalled()
})

it('resolves address gas once, checks exact ValidDuring bytes and queries an interrupted original without rebuilding', async () => {
  const f = await fixture(false, 'ORDINARY', true)
  f.approve.mockResolvedValue(false)
  await expect(f.run()).rejects.toThrow('USER_DECLINED_PACKET')
  const prepared = f.head()!
  const data = Transaction.from(prepared.packet.bytes).getData()
  expect(data.gasData.payment).toEqual([])
  expect(data.expiration?.ValidDuring).toMatchObject({ chain: MAINNET_GENESIS_DIGEST, minTimestamp: null, maxTimestamp: null,
    minEpoch: String(BigInt(prepared.packet.expirationEpoch) - 1n), maxEpoch: prepared.packet.expirationEpoch })
  expect(f.resolveFullGas).toHaveBeenCalledTimes(1)
  expect(f.simulate).toHaveBeenCalled()
  for (const [request] of f.simulate.mock.calls) {
    expect(request).toMatchObject({ checks: 0, doGasSelection: false })
    expect(toBase64(request.transaction.bcs.value)).toBe(prepared.packet.bytes)
  }
  expect(f.sign).not.toHaveBeenCalled()
  expect(f.execute).not.toHaveBeenCalled()
  const original = { ...prepared, packet: { ...prepared.packet, phase: 'SIGNING' as const } }
  f.setHead(original)
  f.simulate.mockClear()
  expect(await f.run()).toMatchObject({ status: 'MISSING', record: original })
  expect(f.head()).toEqual(original)
  expect(f.resolveFullGas).toHaveBeenCalledTimes(1)
  expect(f.simulate).not.toHaveBeenCalled()
})
