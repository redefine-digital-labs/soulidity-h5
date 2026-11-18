import type { EquipmentLoadoutBcs } from './native-equipment'
import { equipmentValueKey, operationCheck, type EquipmentOperationRecord } from './equipment-operation'
import type { ChangedEquipmentItem } from './equipment-single-result'

type Loadout = ReturnType<typeof EquipmentLoadoutBcs.parse>
const same = (left: unknown, right: unknown) => equipmentValueKey(left) === equipmentValueKey(right)

export function isWardrobeInventoryOperation(record: EquipmentOperationRecord) {
  return ['deposit', 'withdraw', 'migrate-wardrobe', 'refresh-access'].includes(record.operation.kind)
}

/** Check the original equipment delta independently of a later wallet or
 * admission change. Instance custody is verified against the same effects. */
export function verifyWardrobeEquipmentSlots(record: EquipmentOperationRecord, before: Loadout, after: Loadout) {
  const operation = record.operation
  operationCheck(isWardrobeInventoryOperation(record) && before.revision === record.revision,
    'Wardrobe result original operation mismatch')
  const changed = new Map<string, ChangedEquipmentItem>()
  const expected = structuredClone(before)
  if (operation.kind === 'refresh-access') {
    operationCheck(record.source && record.source.makerAccessPassId === after.maker_access_pass_id
      && after.maker_access_commitment.length === 32, 'Wardrobe Maker access result mismatch')
    expected.maker_access_pass_id = after.maker_access_pass_id
    expected.maker_access_commitment = after.maker_access_commitment
    expected.selections.forEach(row => {
      if (row?.source_class === 0 && row.access_subject === before.maker_access_pass_id) {
        row.access_subject = after.maker_access_pass_id
        row.pricing_commitment = after.maker_access_commitment
      }
    })
    expected.revision = String(BigInt(record.revision) + 1n)
  } else if (operation.kind === 'withdraw') {
    const positions = before.selections.flatMap((row,index)=>row?.access_subject===operation.itemId?[index]:[])
    operationCheck(positions.length === (operation.fromEquipped ? 1 : 0),'Wardrobe withdrawal source position mismatch')
    if (operation.fromEquipped) {
      const index = positions[0]
      operationCheck(before.selections[index]?.source_class === (operation.itemKind==='external'?2:0),'Wardrobe withdrawal source kind mismatch')
      expected.selections[index] = null
      expected.selection_count = String(BigInt(before.selection_count)-1n)
    }
    changed.set(operation.itemId, { kind: operation.itemKind, lockRevision: null, custodyAction: 'withdraw' })
    expected.revision = String(BigInt(record.revision) + (operation.fromEquipped ? 2n : 1n))
  } else {
    operationCheck(operation.kind === 'deposit' || operation.kind === 'migrate-wardrobe', 'Unsupported wardrobe result')
    const deposits = operation.kind === 'deposit' ? [operation.item] : operation.deposits
    for (const item of deposits) {
      changed.set(item.itemId, { kind: item.kind, lockRevision: null, custodyAction: 'deposit' })
      expected.selections.forEach((row, index) => {
        if (row?.access_subject !== item.itemId) return
        const actual = after.selections[index]
        operationCheck(actual, 'Wardrobe deposit removed its original selection')
        row.source_epoch = String(BigInt(row.source_epoch) + 1n)
        if (item.kind === 'base') row.pricing_commitment = actual.pricing_commitment
      })
    }
    expected.revision = String(BigInt(record.revision) + BigInt(deposits.length))
  }
  expected.commitment = after.commitment
  operationCheck(same(expected, after), 'Wardrobe result changed unrelated equipment or revision')
  return changed
}
