import type { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { deriveDynamicFieldID } from '@mysten/sui/utils'
import { readHistoricalMoveObject } from '../sui/historical-object'
import { decodeNativeBcs } from './native-receive'
import { EquipmentKeyBcs, EquipmentLoadoutBcs } from './native-equipment'
import { WardrobeInventoryFieldBcs } from './native-wardrobe-custody'
import { equipmentValueKey, operationCheck, type EquipmentOperationRecord } from './equipment-operation'

export async function verifyWardrobeShowcaseResult(client: SuiGrpcClient, record: EquipmentOperationRecord,
  effects: ReturnType<typeof bcs.TransactionEffects.parse>, type: (name: string) => string) {
  operationCheck(record.operation.kind === 'showcase' && record.equipmentId && record.custody,
    'Showcase result requires the original wardrobe intent')
  const signal = AbortSignal.timeout(45000)
  const equipmentId = record.equipmentId
  const common = { client, effects, transactionDigest: record.digest, signal }
  const output = await readHistoricalMoveObject({ ...common, objectId: equipmentId,
    type: type('MakerLoadoutV8'), mode: 'mutated', maxBytes: 2 * 1024 * 1024 })
  const input = await readHistoricalMoveObject({ ...common, objectId: equipmentId,
    type: type('MakerLoadoutV8'), mode: 'input', maxBytes: 2 * 1024 * 1024 })
  const before = decodeNativeBcs(EquipmentLoadoutBcs, input.bytes)
  const after = decodeNativeBcs(EquipmentLoadoutBcs, output.bytes)
  operationCheck(before.id === equipmentId && before.holder === record.owner && before.revision === record.revision
    && equipmentValueKey(before) === equipmentValueKey(after), 'Showcase toggle changed original equipment')
  const layoutKey = type('SoulEquipmentLayoutKeyV8')
  const inventoryId = deriveDynamicFieldID(equipmentId, layoutKey, EquipmentKeyBcs.serialize({ dummy_field: false }).toBytes())
  const inventoryType = `0x2::dynamic_field::Field<${layoutKey},${type('SoulWardrobeV1')}>`
  const oldField = await readHistoricalMoveObject({ ...common, objectId: inventoryId, type: inventoryType,
    mode: 'input', maxBytes: 128 * 1024 })
  const newField = await readHistoricalMoveObject({ ...common, objectId: inventoryId, type: inventoryType,
    mode: 'mutated', maxBytes: 128 * 1024 })
  const original = decodeNativeBcs(WardrobeInventoryFieldBcs, oldField.bytes)
  const actual = decodeNativeBcs(WardrobeInventoryFieldBcs, newField.bytes)
  operationCheck(original.id === inventoryId && !original.name.dummy_field && original.value.version === '1'
    && original.value.revision === record.custody.revision
    && oldField.reference.owner.ObjectOwner === equipmentId && newField.reference.owner.ObjectOwner === equipmentId
    && equipmentValueKey(original.value.assets.map(item => ({ itemId: item.item_id, kind: item.asset_class === 1 ? 'base' : 'external' })))
      === equipmentValueKey(record.custody.assets), 'Showcase result original inventory mismatch')
  original.value.showcase_owner = record.operation.enabled ? record.owner : null
  original.value.showcase_epoch = record.ownershipEpoch
  operationCheck(equipmentValueKey(original) === equipmentValueKey(actual), 'Showcase toggle changed the original delivery inventory')
}
