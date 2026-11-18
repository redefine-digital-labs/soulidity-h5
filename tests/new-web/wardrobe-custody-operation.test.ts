import { expect, it } from 'vitest'
import { exportEquipmentRecovery, parseEquipmentRecovery } from '../../web/lib/animacraft/portable-equipment-recovery'
import { wardrobeOperationFixture as fixture } from './fixtures/wardrobe-operation'
import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { toBase64 } from '@mysten/sui/utils'
import { eid, release, signer } from './fixtures/equipment-operation'
import { validateEquipmentOperationRecord,
  type EquipmentOperation } from '../../web/lib/animacraft/equipment-operation'
import { beginAnimacraftEquipmentV8Update, finishAnimacraftEquipmentV8Update,
  appendReceiveAnimacraftWardrobeItemV1, appendReturnAnimacraftWardrobeItemV1 } from '../../packages/soulidity-sdk/src/tx/animacraft-equipment-v8'

const baseDeposit = { kind: 'base' as const, itemId: eid(86), packRegistryId: eid(82), definitionRegistryId: eid(81) }


it.each<EquipmentOperation>([
  { kind: 'deposit', item: baseDeposit },
  { kind: 'withdraw', itemId: eid(84), itemKind: 'base' },
  { kind: 'unequip-base', itemId: eid(84) },
  { kind: 'migrate-wardrobe', deposits: [baseDeposit] },
  { kind: 'migrate-wardrobe', deposits: [] },
  { kind: 'refresh-access' },
  { kind: 'showcase', enabled: true },
  { kind: 'showcase', enabled: false },
])('builds and validates the exact custody recovery template $kind', async operation => {
  const { record } = await fixture(operation)
  expect(validateEquipmentOperationRecord(record)).toBe(record)
})

it('receives the same original instance once across an atomic style replacement', async () => {
  const { record, tx } = await fixture({ kind: 'equip', item: { kind: 'base', itemId: eid(84), baseRegistryId: eid(85),
    styleKey: 'amber', swatchKey: null }, targetSelectionIndex: '0', replaces: { kind: 'base', itemId: eid(84) } })
  expect(validateEquipmentOperationRecord(record)).toBe(record)
  expect(tx.getData().commands.map(command => command.MoveCall?.function ?? command.$kind)).toEqual([
    'begin_update_v8', 'receive_soul_wardrobe_base_v1', 'unequip_base_v8', 'equip_base_v8',
    'return_soul_wardrobe_base_v1', 'MakeMoveVec', 'finish_update_v8',
  ])
  const input = tx.getData().inputs.filter(value => value.Object?.Receiving)
  expect(input).toHaveLength(1)
})

it.each(['owned input', 'inventory revision', 'member', 'runtime target'])('rejects altered %s in a recovered custody operation', async problem => {
  const { record, tx } = await fixture({ kind: 'unequip-base', itemId: eid(84) })
  if (problem === 'inventory revision') record.custody!.revision = '4'
  if (problem === 'member') record.custody!.assets = []
  if (problem === 'runtime target') record.release.runtimeCallablePackageId = eid(999)
  if (problem === 'owned input') {
    const data = tx.getData()
    data.inputs = data.inputs.map(value => value.Object?.Receiving
      ? { Object: { ImmOrOwnedObject: value.Object.Receiving, $kind: 'ImmOrOwnedObject' }, $kind: 'Object' } : value)
    const bytes = await Transaction.from(JSON.stringify(data)).build()
    record.bytes = toBase64(bytes)
    record.digest = TransactionDataBuilder.getDigestFromBytes(bytes)
  }
  expect(() => validateEquipmentOperationRecord(record)).toThrow()
})

it('requires received objects to be returned and rejects a handle from another PTB', () => {
  const tx = new Transaction()
  const scope = { target: { ...release }, soulStateId: eid(14), equipmentId: eid(80), expectedRevision: '1' }
  const update = beginAnimacraftEquipmentV8Update(tx, scope)
  const handle = appendReceiveAnimacraftWardrobeItemV1(tx, { ...scope, update,
    inventoryRevision: '3', itemId: eid(84), kind: 'base' })
  expect(() => finishAnimacraftEquipmentV8Update(tx, { ...scope, update, definitionRegistryId: eid(81), baseRegistryId: eid(85) })).toThrow('Return every')
  expect(() => appendReturnAnimacraftWardrobeItemV1(new Transaction(), { ...scope, update, wardrobeItem: handle })).toThrow()
  appendReturnAnimacraftWardrobeItemV1(tx, { ...scope, update, wardrobeItem: handle })
  expect(() => appendReturnAnimacraftWardrobeItemV1(tx, { ...scope, update, wardrobeItem: handle })).toThrow()
  finishAnimacraftEquipmentV8Update(tx, { ...scope, update, definitionRegistryId: eid(81), baseRegistryId: eid(85) })
})


it('preserves exact inventory and Receiving context in query-only portable recovery', async () => {
  const { record } = await fixture({ kind: 'withdraw', itemId: eid(84), itemKind: 'base' })
  const restored = parseEquipmentRecovery(exportEquipmentRecovery(record), record)
  expect(restored.custody).toEqual(record.custody)
  expect(restored.bytes).toBe(record.bytes)
  expect(restored.digest).toBe(record.digest)
  expect(restored.release.writesEnabled).toBe(false)
})


it('uses the exact Soul Pack Runtime argument order and a readonly shared entitlement', async () => {
  const { record, tx } = await fixture({ kind: 'select-pack', selection: { baseRegistryId: eid(85),
    releaseId: eid(202), passId: eid(201), entitlementKind: 'soul', partKey: 'body', itemKey: 'coat', styleKey: 'red', swatchKey: null },
    targetSelectionIndex: '0' })
  expect(validateEquipmentOperationRecord(record)).toBe(record)
  const data = tx.getData()
  const call = data.commands[1].MoveCall!
  expect(call.package).toBe(eid(71))
  expect(call.module).toBe('runtime_v8')
  expect(call.function).toBe('select_soul_pack_style_v1')
  const objectId = (position: number) => {
    const input = call.arguments[position]
    if (input.$kind !== 'Input') throw new Error('Expected exact object input')
    return data.inputs[input.Input].Object?.SharedObject?.objectId
  }
  expect(objectId(4)).toBe(eid(85))
  expect(objectId(5)).toBe(eid(82))
  expect(data.inputs.find(input => input.Object?.SharedObject?.objectId === eid(201))?.Object?.SharedObject?.mutable).toBe(false)
  if (record.operation.kind !== 'select-pack') throw new Error('Expected Pack selection')
  delete record.operation.selection.entitlementKind
  expect(() => validateEquipmentOperationRecord(record)).toThrow()
})


it('keeps a wardrobe receive handle bound to its exact Runtime callable version', () => {
  const tx = new Transaction()
  const scope = { target: { ...release }, soulStateId: eid(14), equipmentId: eid(80), expectedRevision: '1' }
  const update = beginAnimacraftEquipmentV8Update(tx, scope)
  expect(() => appendReceiveAnimacraftWardrobeItemV1(tx, { ...scope, update,
    target: { ...scope.target, runtimeCallablePackageId: eid(999) }, inventoryRevision: '3', itemId: eid(84), kind: 'base' })).toThrow('exact Soul scope')
})

it('takes an equipped original back to its wallet in one reviewed transaction',async()=>{
  const {record,tx}=await fixture({kind:'withdraw',itemKind:'base',itemId:eid(84),fromEquipped:true})
  expect(validateEquipmentOperationRecord(record)).toBe(record)
  expect(tx.getData().commands.map(c=>c.MoveCall?.function ?? c.$kind)).toEqual([
    'begin_update_v8','receive_soul_wardrobe_base_v1','unequip_base_v8','withdraw_soul_wardrobe_base_v1','MakeMoveVec','finish_update_v8',
  ])
  expect(tx.getData().inputs.filter(i=>i.Object?.Receiving)).toHaveLength(1)
  delete (record.operation as {fromEquipped?:true}).fromEquipped
  expect(()=>validateEquipmentOperationRecord(record)).toThrow()
})
