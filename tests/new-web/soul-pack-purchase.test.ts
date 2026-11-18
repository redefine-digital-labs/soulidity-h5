import { expect, it } from 'vitest'
import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { toBase64, toBase58 } from '@mysten/sui/utils'
import { nativeEquipmentFixture } from './fixtures/native-equipment'
import { marketCancelCheckpointFixture } from './fixtures/market-cancel-operation'
import { buildSoulPackPurchaseTransaction, validateSoulPackPurchase, createSoulPackPurchaseStore,
  soulPackPurchaseKey, type SoulPackPurchasePlan, type SoulPackPurchaseRecord } from '../../web/lib/animacraft/soul-pack-purchase'

const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
async function fixture(gift?:SoulPackPurchasePlan['gift'],free=false) {
  const target = nativeEquipmentFixture().target
  const plan: SoulPackPurchasePlan = { target: { ...target, soulPackWritesEnabled: true }, wallet: id(11), soulId: id(12),
    stateId: id(14), ownershipEpoch: '0', equipmentId: id(80), equipmentRevision: '3', releaseId: id(202),
    rootId: id(10), rootVersion: '1', rootCommitment: Array(32).fill(1), releaseCommitment: Array(32).fill(8),
    registryId: id(82), packTreasuryId: id(205), protocolTreasuryId: id(206), paymentCoinType: '0x2::sui::SUI',
    priceAtomic: '1000', expiresAtMs: '1800000000000' }
  const digest = toBase58(new Uint8Array(32).fill(4))
  const coins = [300, 301].map(n => ({ objectId: id(n), version: '2', digest, balanceAtomic: '600' }))
  if(gift) plan.gift=gift
  if(free){plan.priceAtomic='0';coins.splice(0)}
  const data = buildSoulPackPurchaseTransaction(plan, coins).getData()
  const mutable = new Set([plan.equipmentId, plan.releaseId, plan.packTreasuryId, plan.protocolTreasuryId,...(gift?[gift.product]:[])])
  const tx = Transaction.from(JSON.stringify({ ...data, inputs: data.inputs.map(input => {
    if (!input.UnresolvedObject) return input
    const objectId = input.UnresolvedObject.objectId, coin = coins.find(coin => coin.objectId === objectId)
    return coin ? { Object: { ImmOrOwnedObject: { objectId, version: coin.version, digest: coin.digest } } }
      : { Object: { SharedObject: { objectId, initialSharedVersion: '1', mutable: mutable.has(objectId) } } }
  }) }))
  tx.setSender(plan.wallet); tx.setGasOwner(plan.wallet); tx.setGasPrice('1000'); tx.setGasBudget('1000000')
  tx.setGasPayment([{ objectId: id(400), version: '1', digest }]); tx.setExpiration({ Epoch: '10' })
  const bytes = await tx.build()
  const record: SoulPackPurchaseRecord = { schema: 'soulidity.soul-pack-purchase.v1', plan, paymentCoins: coins,
    bytes: toBase64(bytes), digest: TransactionDataBuilder.getDigestFromBytes(bytes), expirationEpoch: '10',
    gasBudgetMist: '1000000', simulatedNetGasMist: '1000', phase: 'PREPARED', signature: null, passId: null }
  return { record, tx }
}
it('binds the complete exact Pack call, payment references, owner, Gas and validity window', async () => {
  const { record, tx } = await fixture()
  expect(validateSoulPackPurchase(record)).toEqual(record)
  const calls = tx.getData().commands.filter(command => command.MoveCall)
  expect(calls).toHaveLength(1)
  expect(calls[0].MoveCall?.function).toBe('purchase_soul_pack_v1')
  expect(record.paymentCoins.map(coin => coin.balanceAtomic)).toEqual(['600', '600'])
})
it.each(['wallet', 'stateId', 'equipmentId', 'releaseId', 'rootId', 'registryId', 'priceAtomic', 'expiresAtMs',
  'paymentCoinType', 'gasBudgetMist', 'expirationEpoch', 'digest', 'coinVersion', 'coinDigest', 'extraPayment'])(
  'rejects a modified review field %s without rebuilding the original packet', async field => {
    const { record } = await fixture()
    if (field === 'coinVersion') record.paymentCoins[0].version = '99'
    else if (field === 'coinDigest') record.paymentCoins[0].digest = toBase58(new Uint8Array(32).fill(9))
    else if (field === 'extraPayment') record.paymentCoins.push({ ...record.paymentCoins[0], objectId: id(303) })
    else if (field === 'gasBudgetMist') record.gasBudgetMist = '99'
    else if (field === 'expirationEpoch') record.expirationEpoch = '99'
    else if (field === 'digest') record.digest = toBase58(new Uint8Array(32).fill(9))
    else (record.plan as any)[field] = field === 'paymentCoinType' ? '0x2::test::TEST'
      : ['priceAtomic', 'expiresAtMs'].includes(field) ? '99' : id(999)
    expect(() => validateSoulPackPurchase(record)).toThrow()
  },
)
it('preserves an expired original packet and requires the later executed checkpoint for retirement', async () => {
  const { record } = await fixture()
  expect(validateSoulPackPurchase({ ...record, phase: 'RETIRED', retirement: marketCancelCheckpointFixture().evidence }).bytes).toBe(record.bytes)
  expect(() => validateSoulPackPurchase({ ...record, phase: 'RETIRED', retirement: marketCancelCheckpointFixture('10').evidence })).toThrow()
  expect(() => validateSoulPackPurchase({ ...record, phase: 'RETIRED' })).toThrow()
  expect(() => validateSoulPackPurchase({ ...record, phase: 'SUCCEEDED', passId: null })).toThrow()
})
it('saves exact recovery under wallet, release and Soul and refuses archival of an unresolved purchase', async () => {
  const { record } = await fixture(), values = new Map<string, string>()
  const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value) } as Storage
  const store = createSoulPackPurchaseStore(storage), p = record.plan, key = soulPackPurchaseKey(p.wallet, p.releaseId, p.soulId)
  store.write(key, record)
  expect(store.read(key)?.bytes).toBe(record.bytes)
  expect(store.read(soulPackPurchaseKey(p.wallet, p.releaseId, id(99)))).toBeNull()
  expect(() => store.write(soulPackPurchaseKey(id(99), p.releaseId, p.soulId), record)).toThrow()
  expect(() => store.archive(key, record)).toThrow()
  store.archive(key, { ...record, phase: 'FAILED' })
  expect(JSON.parse(values.get(`${key}:history:${record.digest}`)!)).toMatchObject({ bytes: record.bytes, phase: 'FAILED' })
})

it.each([false,true])('uses the reviewed shared Product and exact gift adapter with free=%s',async free=>{
  const gift={product:id(777),product_epoch:'2',pack_epoch:'3',style_key:'amber'}
  const {record,tx}=await fixture(gift,free)
  expect(validateSoulPackPurchase(record)).toEqual(record)
  const calls=tx.getData().commands.filter(c=>c.MoveCall).map(c=>c.MoveCall!.function)
  expect(calls.at(-1)).toBe('purchase_soul_pack_with_gift_v1')
  if(free) expect(calls[0]).toBe('zero')
  const changed=structuredClone(record)
  changed.plan.gift!.product=id(888)
  expect(()=>validateSoulPackPurchase(changed)).toThrow()
})
