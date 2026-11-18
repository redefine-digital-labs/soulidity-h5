import type { AnimacraftEquipmentV8Removal } from '@soulidity/sdk'
import type { EquipmentLoadoutBcs, EquipmentSelectionBcs } from './native-equipment'
import { equipmentValueKey, operationCheck, type EquipmentOperation, type EquipmentOperationRecord } from './equipment-operation'

type Loadout = ReturnType<typeof EquipmentLoadoutBcs.parse>
type Slot = ReturnType<typeof EquipmentSelectionBcs.parse>
type Placement = Extract<EquipmentOperation, { kind: 'equip' | 'select-base' | 'select-pack' }>
export type ChangedEquipmentItem = { kind: 'base' | 'external'; lockRevision: string | null; custodyAction?: 'deposit' | 'withdraw' }
const same = (a: unknown, b: unknown) => equipmentValueKey(a) === equipmentValueKey(b)

export function needsEquipmentResult(operation: EquipmentOperation) {
  return operation.kind !== 'create' && operation.kind !== 'close' && operation.kind !== 'attach-pack'
}

function isOwned(slot: Slot, loadout: Loadout) {
  return slot.source_class === 2 || slot.source_class === 0 && slot.access_subject !== loadout.maker_access_pass_id
}

function matchesPlacement(row: Slot, operation: Placement, before: Loadout) {
  if (operation.kind === 'equip') {
    const item = operation.item
    if (row.access_subject !== item.itemId) return false
    if (item.kind === 'external') return row.source_class === 2 && row.source_definition_id === item.productId && !row.protected
    return row.source_class === 0 && isOwned(row, before) && row.source_definition_id === before.root_id
      && row.style_key === item.styleKey && row.swatch_key === item.swatchKey && row.protected === Boolean(item.protection)
  }
  const s = operation.selection
  if (row.part_key !== s.partKey || row.item_key !== s.itemKey || row.style_key !== s.styleKey || row.swatch_key !== s.swatchKey) return false
  if (operation.kind === 'select-pack') return row.source_class === 1 && row.source_definition_id === operation.selection.releaseId
    && row.access_subject === operation.selection.passId
  return row.source_class === 0 && row.source_definition_id === before.root_id && row.access_subject === before.maker_access_pass_id
    && row.protected === Boolean(operation.selection.protection)
}

function fixedLoadout(value: Loadout) {
  const { revision: _, selections: __, selection_count: ___, commitment: ____, ...fixed } = value
  return fixed
}

export function verifySingleEquipmentSlots(record: EquipmentOperationRecord, before: Loadout, after: Loadout) {
  const operation = record.operation
  operationCheck(before.revision === record.revision && same(fixedLoadout(before), fixedLoadout(after))
    && before.selections.length === after.selections.length, 'Equipment result previous loadout mismatch')
  const touched = new Set<number>()
  const changedItems = new Map<string, ChangedEquipmentItem>()
  let revision = BigInt(record.revision)
  function remove(removal: AnimacraftEquipmentV8Removal) {
    let index: number
    if (removal.kind === 'selection') {
      index = Number(removal.selectionIndex)
      const old = before.selections[index]
      operationCheck(old && (old.source_class === 0 || old.source_class === 1) && !isOwned(old, before),
        'Equipment result original entitlement slot mismatch')
    } else {
      const sourceClass = removal.kind === 'base' ? 0 : 2
      const candidates = before.selections.flatMap((row, i) => row && row.access_subject === removal.itemId
        && row.source_class === sourceClass && isOwned(row, before) ? [i] : [])
      operationCheck(candidates.length === 1, 'Equipment result original Item slot mismatch')
      index = candidates[0]
      changedItems.set(removal.itemId, { kind: removal.kind, lockRevision: null })
    }
    touched.add(index)
    revision++
    return index
  }
  let cleared: number | undefined
  let placed: number | undefined
  if (operation.kind === 'clear-selection') {
    cleared = remove({ kind: 'selection', selectionIndex: operation.selectionIndex })
  } else if (operation.kind === 'unequip-base' || operation.kind === 'unequip-external') {
    cleared = remove({ kind: operation.kind === 'unequip-base' ? 'base' : 'external', itemId: operation.itemId })
  } else if (operation.kind === 'equip' || operation.kind === 'select-base' || operation.kind === 'select-pack') {
    operationCheck(record.source && record.source.makerRootId === before.root_id
      && record.source.makerAccessPassId === before.maker_access_pass_id && record.source.packRegistryId === before.pack_registry_id,
    'Equipment result placement source mismatch')
    if (operation.replaces) cleared = remove(operation.replaces)
    // Older packets let Move pick the slot. Require one matching write and
    // prove all other rows from the original effects input.
    const candidates = after.selections.flatMap((row, i) => {
      if (!row || (operation.targetSelectionIndex !== undefined && operation.targetSelectionIndex !== String(i))
        || (i !== cleared && before.selections[i] !== null) || !matchesPlacement(row, operation, before)) return []
      return [i]
    })
    operationCheck(candidates.length === 1, 'Equipment result placement slot mismatch')
    placed = candidates[0]
    if (cleared !== undefined) operationCheck(before.selections[cleared]?.part_key === after.selections[placed]?.part_key,
      'Equipment result replacement part mismatch')
    touched.add(placed)
    revision++
    if (operation.kind === 'equip') {
      const prior = changedItems.get(operation.item.itemId)
      operationCheck(!prior || prior.kind === operation.item.kind, 'Equipment result Item kind changed')
      changedItems.set(operation.item.itemId, { kind: operation.item.kind, lockRevision: String(revision) })
    }
  } else throw Error('Equipment result operation unsupported')

  operationCheck(after.revision === String(revision), 'Equipment result revision mismatch')
  if (cleared !== undefined && cleared !== placed) {
    operationCheck(after.selections[cleared] === null, 'Equipment result removed slot still occupied')
  }
  operationCheck(before.selections.every((row, i) => touched.has(i) || same(row, after.selections[i])),
    'Equipment result unrelated slot changed')
  return changedItems
}
