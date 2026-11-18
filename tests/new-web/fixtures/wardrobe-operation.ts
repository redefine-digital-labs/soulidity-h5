import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { toBase64 } from '@mysten/sui/utils'
import { eid, release, signer } from './equipment-operation'
import { buildEquipmentOperationTransaction, type EquipmentOperation, type EquipmentOperationRecord } from '../../../web/lib/animacraft/equipment-operation'
const custody = { revision: '3', packRegistryId: eid(82), assets: [{ kind: 'base' as const, itemId: eid(84) }] }
export async function wardrobeOperationFixture(operation: EquipmentOperation, options: { runtimeDigest?: string; custody?: typeof custody; references?: Map<string, { version: string; digest: string }> } = {}) {
  const context = { stateId: eid(14), equipmentId: eid(80), revision: '1', operation,
    release: { ...release, runtimeCallableDigest: options.runtimeDigest ?? release.runtimeCallableDigest, wardrobeCustodyVersion: 1 as const },
    ...(operation.kind === 'showcase' ? {} : { updateSource: { definitionRegistryId: eid(81), baseRegistryId: eid(85) } }),
    ...(operation.kind === 'migrate-wardrobe' ? {} : { custody: structuredClone(options.custody ?? custody) }),
    ...(['equip', 'refresh-access', 'select-pack', 'attach-pack'].includes(operation.kind) ? { source: { makerRootId: eid(10),
      definitionRegistryId: eid(81), packRegistryId: eid(82), makerAccessPassId: eid(83), paymentCoinType: `${eid(2)}::sui::SUI` } } : {}) }
  const template = buildEquipmentOperationTransaction(context)
  const input = template.getData()
  const owned = new Set([eid(83), ...(operation.kind === 'deposit' ? [operation.item.itemId] : []),
    ...(operation.kind === 'migrate-wardrobe' ? operation.deposits.map(item => item.itemId) : [])])
  const tx = Transaction.from(JSON.stringify({ ...input, inputs: input.inputs.map(value => {
    const objectId = value.UnresolvedObject?.objectId
    if (!objectId) return value
    if (context.custody?.assets.some(item => item.itemId === objectId)) {
      return { Object: { Receiving: { objectId, version: options.references?.get(objectId)?.version ?? '2', digest: options.references?.get(objectId)?.digest ?? release.soulidityCallableDigest } } }
    }
    if (owned.has(objectId)) return { Object: { ImmOrOwnedObject: { objectId, version: options.references?.get(objectId)?.version ?? '2', digest: options.references?.get(objectId)?.digest ?? release.soulidityCallableDigest } } }
    return { Object: { SharedObject: { objectId, initialSharedVersion: '1',
      mutable: objectId === eid(80) || objectId === eid(82) && ['deposit', 'withdraw', 'migrate-wardrobe'].includes(operation.kind) } } }
  }) }))
  tx.setSender(signer.toSuiAddress())
  tx.setGasOwner(signer.toSuiAddress())
  tx.setGasPrice('1000')
  tx.setGasBudget('1000000')
  tx.setGasPayment([{ objectId: eid(200), version: '1', digest: release.soulidityCallableDigest }])
  tx.setExpiration({ Epoch: '10' })
  const bytes = await tx.build()
  const record: EquipmentOperationRecord = { ...context, schema: 1, soulId: eid(12), owner: signer.toSuiAddress(),
    ownershipEpoch: '0', bytes: toBase64(bytes), digest: TransactionDataBuilder.getDigestFromBytes(bytes),
    expirationEpoch: '10', phase: 'PREPARED', signature: null }
  return { tx, record }
}
