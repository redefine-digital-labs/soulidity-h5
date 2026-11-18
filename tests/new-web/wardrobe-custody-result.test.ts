import { expect, it } from 'vitest'
import { bcs, TypeTagSerializer } from '@mysten/sui/bcs'
import { deriveDynamicFieldID, fromHex, normalizeStructTag } from '@mysten/sui/utils'
import { activityHash } from './fixtures/activity-transaction-evidence'
import { eid, release, signer } from './fixtures/equipment-operation'
import { wardrobeOperationFixture } from './fixtures/wardrobe-operation'
import { wardrobeCustodyFixture } from './fixtures/wardrobe-custody'
import { EquipmentBaseItemBcs, EquipmentBindingFieldBcs, EquipmentLoadoutBcs, equipmentCommitment } from '../../web/lib/animacraft/native-equipment'
import { WardrobeInventoryFieldBcs } from '../../web/lib/animacraft/native-wardrobe-custody'
import { equipmentReadOwnedPricing } from '../../web/lib/animacraft/native-equipment-read'
import { verifyEquipmentResult } from '../../web/lib/animacraft/equipment-loadout-result'
import type { EquipmentOperation } from '../../web/lib/animacraft/equipment-operation'

type Action = 'deposit' | 'store' | 'withdraw' | 'take-worn' | 'migrate' | 'showcase'
async function fixture(action: Action, problem?: string) {
  const source = await wardrobeCustodyFixture(action !== 'withdraw').read()
  const before = structuredClone(source.equipment!.loadout)
  before.holder = signer.toSuiAddress()
  const itemBefore = structuredClone(source.wardrobe!.items[0].item)
  if (!('root_id' in itemBefore)) throw new Error('Expected Base item')
  const deposit = action === 'deposit' || action === 'migrate'
  if (deposit) { itemBefore.holder = signer.toSuiAddress(); itemBefore.ownership_epoch = '0' }
  if (action === 'deposit' || action === 'withdraw') { before.selections = [null]; before.selection_count = '0'; itemBefore.equip_lock = null }
  if (action === 'migrate') before.selections[0]!.source_epoch = '0'
  before.commitment = [...fromHex(equipmentCommitment(before))]
  const after = structuredClone(before)
  const itemAfter = structuredClone(itemBefore)
  after.revision = action === 'take-worn' ? '3' : action === 'showcase' ? '1' : '2'
  if (action === 'store' || action==='take-worn') { after.selections = [null]; after.selection_count = '0'; itemAfter.equip_lock = null }
  if (deposit) { itemAfter.holder = itemAfter.id; itemAfter.ownership_epoch = '1' }
  if (action === 'withdraw' || action==='take-worn') { itemAfter.holder = signer.toSuiAddress(); itemAfter.ownership_epoch = '2' }
  if (action === 'migrate') {
    after.selections[0]!.source_epoch = '1'
    after.selections[0]!.pricing_commitment = equipmentReadOwnedPricing(itemAfter)
  }
  if (problem === 'changed content') itemAfter.item_key = 'another-item'
  if (problem === 'wrong revision') after.revision = '9'
  after.commitment = [...fromHex(equipmentCommitment(after))]
  const type = (name: string) => `${eid(70)}::runtime_v8::${name}`
  const packageBytes = bcs.Object.serialize({ data: { Package: { id: eid(71), version: '2',
    moduleMap: new Map([['runtime_v8', new Uint8Array([1, 2, 3, 4, 5])]]), linkageTable: new Map(),
    typeOriginTable: ['MakerLoadoutV8', 'OwnedBaseItemV8', 'OwnedExternalItemV8', 'SoulEquipmentKeyV8', 'SoulEquipmentBindingV8',
      'SoulEquipmentLayoutKeyV8', 'SoulWardrobeV1'].map(datatypeName => ({ moduleName: 'runtime_v8', datatypeName, package: eid(70) })),
  } }, owner: { Immutable: true }, previousTransaction: release.soulidityCallableDigest, storageRebate: '0' }).toBytes()
  const runtimeDigest = activityHash('Object', packageBytes)
  const runtime = { objectId: eid(71), version: 2n, digest: runtimeDigest, owner: { kind: 4 },
    package: { originalId: eid(70) }, bcs: { value: packageBytes } }
  const shared = { Shared: { initialSharedVersion: '1' } }
  const wallet = { AddressOwner: signer.toSuiAddress() }
  const wardrobe = { AddressOwner: eid(80) }
  const fieldOwner = { ObjectOwner: eid(80) }
  function raw(objectId: string, tag: string, contents: Uint8Array, owner: typeof shared | typeof wallet | typeof fieldOwner,
    version: string, previousTransaction: string) {
    const objectType = normalizeStructTag(tag)
    const full = bcs.Object.serialize({ data: { Move: { type: { Other: TypeTagSerializer.parseFromStr(objectType).struct! },
      hasPublicTransfer: false, version, contents } }, owner, previousTransaction, storageRebate: '0' }).toBytes()
    return { objectId, objectType, version: BigInt(version), digest: activityHash('Object', full),
      owner: 'Shared' in owner ? { kind: 3, version: 1n } : 'ObjectOwner' in owner
        ? { kind: 2, address: owner.ObjectOwner } : { kind: 1, address: owner.AddressOwner },
      previousTransaction, bcs: { value: full }, contents: { value: contents } }
  }
  const originalItem = raw(itemBefore.id, type('OwnedBaseItemV8'), EquipmentBaseItemBcs.serialize(itemBefore).toBytes(),
    deposit ? wallet : wardrobe, '2', runtimeDigest)
  const depositItem = { kind: 'base' as const, itemId: itemBefore.id, packRegistryId: eid(82), definitionRegistryId: eid(81) }
  const operation: EquipmentOperation = action === 'showcase' ? { kind: 'showcase', enabled: true } : action === 'deposit' ? { kind: 'deposit', item: depositItem }
    : action === 'migrate' ? { kind: 'migrate-wardrobe', deposits: [depositItem] }
      : action === 'store' ? { kind: 'unequip-base', itemId: itemBefore.id }
        : { kind: 'withdraw', itemId: itemBefore.id, itemKind: 'base',...(action==='take-worn'?{fromEquipped:true as const}:{}) }
  const { record } = await wardrobeOperationFixture(operation, { runtimeDigest,
    references: new Map([[itemBefore.id, { version: '2', digest: originalItem.digest }]]),
    ...(action === 'deposit' ? { custody: { revision: '3', packRegistryId: eid(82), assets: [] } } : {}) })
  const previous = raw(before.id, type('MakerLoadoutV8'), EquipmentLoadoutBcs.serialize(before).toBytes(), shared, '4', runtimeDigest)
  const next = raw(after.id, type('MakerLoadoutV8'), EquipmentLoadoutBcs.serialize(after).toBytes(), shared, '7', record.digest)
  const nextItemOwner = problem === 'wallet custody' ? wallet : (action === 'withdraw' || action==='take-worn') ? wallet : wardrobe
  const nextItem = raw(itemAfter.id, type('OwnedBaseItemV8'), EquipmentBaseItemBcs.serialize(itemAfter).toBytes(), nextItemOwner, '7', record.digest)
  const bindingId = deriveDynamicFieldID(before.id, type('SoulEquipmentKeyV8'), new Uint8Array([0]))
  const binding = raw(bindingId, `0x2::dynamic_field::Field<${type('SoulEquipmentKeyV8')},${type('SoulEquipmentBindingV8')}>`,
    EquipmentBindingFieldBcs.serialize({ id: bindingId, name: { dummy_field: false }, value: {
      soul_id: record.soulId, soul_state_id: record.stateId, holder: record.owner,
      ownership_epoch: record.ownershipEpoch, protocol_config_id: record.release.protocolConfigId,
    } }).toBytes(), fieldOwner, '7', record.digest)
  const inventoryId = deriveDynamicFieldID(before.id, type('SoulEquipmentLayoutKeyV8'), new Uint8Array([0]))
  const inventoryType = `0x2::dynamic_field::Field<${type('SoulEquipmentLayoutKeyV8')},${type('SoulWardrobeV1')}>`
  const oldInventory = { version: '1', revision: '3', assets: action === 'deposit' ? []
    : [{ item_id: itemBefore.id, asset_class: 1, equipped: Boolean(itemBefore.equip_lock), withdrawable: true }],
    listing_commitment: null, showcase_owner: null, showcase_epoch: '0' }
  const newInventory = { ...oldInventory, revision: action === 'migrate' ? '1' : action === 'showcase' ? '3' : '4', assets: (action === 'withdraw' || action==='take-worn') ? []
    : [{ item_id: itemAfter.id, asset_class: 1, equipped: Boolean(itemAfter.equip_lock), withdrawable: true }] }
  if (action === 'showcase') (newInventory as typeof oldInventory & { showcase_owner: string | null }).showcase_owner = record.owner
  if (problem === 'inventory revision') newInventory.revision = '8'
  if (problem === 'missing asset') newInventory.assets = []
  const inventoryBefore = raw(inventoryId, inventoryType, WardrobeInventoryFieldBcs.serialize({
    id: inventoryId, name: { dummy_field: false }, value: oldInventory }).toBytes(), fieldOwner, '4', runtimeDigest)
  const inventoryAfter = raw(inventoryId, inventoryType, WardrobeInventoryFieldBcs.serialize({
    id: inventoryId, name: { dummy_field: false }, value: newInventory }).toBytes(), fieldOwner, '7', record.digest)
  function change(old: typeof previous, next: typeof previous, oldOwner: typeof shared | typeof wallet | typeof fieldOwner,
    newOwner: typeof shared | typeof wallet | typeof fieldOwner) {
    return [next.objectId, { inputState: { Exist: [[String(old.version), old.digest], oldOwner] },
      outputState: { ObjectWrite: [next.digest, newOwner] }, idOperation: { None: true } }] as const
  }
  const effects = bcs.TransactionEffects.parse(bcs.TransactionEffects.serialize({ V2: {
    status: { Success: true }, executedEpoch: '9', gasUsed: { computationCost: '1', storageCost: '2', storageRebate: '0', nonRefundableStorageFee: '0' },
    transactionDigest: record.digest, gasObjectIndex: null, eventsDigest: null, dependencies: [], lamportVersion: '7', unchangedConsensusObjects: [], auxDataDigest: null,
    changedObjects: [change(previous, next, shared, shared), change(inventoryBefore, inventoryAfter, fieldOwner, fieldOwner),
      change(originalItem, nextItem, deposit ? wallet : wardrobe, nextItemOwner),
      [bindingId, { inputState: { Exist: [['4', runtimeDigest], fieldOwner] }, outputState: { ObjectWrite: [binding.digest, fieldOwner] }, idOperation: { None: true } }]],
  } }).toBytes())
  const rows = [previous, next, originalItem, nextItem, binding, inventoryBefore, inventoryAfter]
  const client = { ledgerService: { getObject: async ({ objectId, version }: { objectId: string; version?: bigint }) => ({ response: {
    object: objectId === runtime.objectId && version === undefined ? runtime : rows.find(row => row.objectId === objectId && row.version === version),
  } }) } }
  return { record, effects, client }
}

it.each<Action>(['deposit', 'store', 'withdraw', 'take-worn', 'migrate', 'showcase'])('authenticates the original %s inventory and child custody from effects', async action => {
  const value = await fixture(action)
  await expect(verifyEquipmentResult(value.client as never, value.record, value.effects)).resolves.toBeUndefined()
})

it.each(['wallet custody', 'inventory revision', 'missing asset', 'changed content', 'wrong revision'])
('rejects authenticated effects with %s', async problem => {
  const value = await fixture('store', problem)
  await expect(verifyEquipmentResult(value.client as never, value.record, value.effects)).rejects.toThrow()
})


it('rejects a showcase toggle that changes the same delivery inventory', async () => {
  const value = await fixture('showcase', 'missing asset')
  await expect(verifyEquipmentResult(value.client as never, value.record, value.effects)).rejects.toThrow('delivery inventory')
})
