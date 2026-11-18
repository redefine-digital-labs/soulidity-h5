import { expect, it, vi } from 'vitest'
import { bcs, TypeTagSerializer } from '@mysten/sui/bcs'
import { fromBase64, fromHex, deriveDynamicFieldID, normalizeStructTag } from '@mysten/sui/utils'
import { activityHash } from './fixtures/activity-transaction-evidence'
import { equipmentOperationFixture, eid, release, signer } from './fixtures/equipment-operation'
import { nativeEquipmentSourceFixture } from './fixtures/native-equipment-source'
import { EquipmentBaseItemBcs, EquipmentBindingFieldBcs, EquipmentExternalItemBcs, EquipmentKeyBcs, EquipmentLoadoutBcs, equipmentCommitment } from '../../web/lib/animacraft/native-equipment'
import { createEquipmentOperationAdapter } from '../../web/lib/animacraft/equipment-operation-adapter'
import { runEquipmentOperation, type EquipmentOperation } from '../../web/lib/animacraft/equipment-operation'

type Action = 'equip' | 'replace' | 'old-equip' | 'unequip' | 'clear' | 'equip-external' | 'unequip-external' | 'select-base' | 'select-pack'
type Problem = 'bad revision' | 'wrong slot' | 'unrelated slot' | 'bad input bytes' | 'locked removed Item' | 'wrong retained custody'
const isPlacement = (action: Action) => ['equip', 'replace', 'old-equip', 'equip-external', 'select-base', 'select-pack'].includes(action)

async function fixture(action: Action, problem?: Problem) {
  const external = action === 'equip-external' || action === 'unequip-external'
  const fixture = nativeEquipmentSourceFixture()
  const snapshot = external ? await fixture.addExternal().read() : await fixture.readBase()
  const equipment = snapshot.equipment!
  const before = structuredClone(equipment.loadout)
  before.holder = signer.toSuiAddress()
  const first = structuredClone(before.selections[0]!)
  const original = structuredClone(external ? snapshot.inventory!.objects[0].item : equipment.instances[0].item)
  original.holder = before.holder
  const newId = eid(86)
  const pack = { releaseId: eid(202), passId: eid(201) }
  const packDefinitions = action === 'select-pack' ? [{
    releaseId: pack.releaseId, definitionCommitment: 'ab'.repeat(32), paymentCoinType: `${eid(2)}::sui::SUI`,
  }] : undefined
  const style = { partKey: first.part_key, itemKey: first.item_key, styleKey: first.style_key, swatchKey: first.swatch_key }
  let operation: EquipmentOperation
  if (external) {
    if (!('product_id' in original)) throw Error('Expected External Item fixture')
    const product = snapshot.source!.external[0].product
    Object.assign(first, { source_class: 2, source_definition_id: product.id, access_subject: original.id,
      item_key: product.item_key, style_key: product.style_key, swatch_key: product.default_swatch_key,
      asset_content_commitment: product.asset_content_commitment, source_epoch: original.ownership_epoch })
    operation = action === 'equip-external'
      ? { kind: 'equip', item: { kind: 'external', itemId: original.id, productId: product.id }, targetSelectionIndex: '0' }
      : { kind: 'unequip-external', itemId: original.id }
    original.equip_lock = { loadout_id: before.id, selection_index: '0', equip_revision: before.revision }
    if (action === 'unequip-external') before.selections[0] = structuredClone(first)
  } else if (action === 'select-base' || action === 'select-pack') {
    operation = action === 'select-base'
      ? { kind: 'select-base', selection: { ...style, baseRegistryId: eid(85) }, targetSelectionIndex: '0' }
      : { kind: 'select-pack', selection: { ...style, ...pack, baseRegistryId: eid(85) }, targetSelectionIndex: '0' }
    first.access_subject = operation.kind === 'select-base' ? before.maker_access_pass_id : pack.passId
    if (action === 'select-pack') {
      first.source_class = 1
      first.source_definition_id = pack.releaseId
      before.attached_pack_definitions = [{ release_id: pack.releaseId, definition_commitment: Array(32).fill(0xab) }]
    }
  } else if (action === 'unequip') operation = { kind: 'unequip-base', itemId: original.id }
  else if (action === 'clear') operation = { kind: 'clear-selection', selectionIndex: '0' }
  else operation = { kind: 'equip',
    item: { kind: 'base', itemId: action === 'replace' ? newId : original.id, baseRegistryId: eid(85),
      styleKey: first.style_key, swatchKey: first.swatch_key },
    ...(action !== 'old-equip' ? { targetSelectionIndex: '0' } : {}),
    ...(action === 'replace' ? { replaces: { kind: 'base' as const, itemId: original.id } } : {}),
  }
  const { record } = await equipmentOperationFixture(operation, packDefinitions)
  const pkg = record.release.runtimeOriginalPackageId
  const type = (name: string) => `${pkg}::runtime_v8::${name}`
  const packageBytes = bcs.Object.serialize({ data: { Package: {
    id: record.release.runtimeCallablePackageId, version: '2',
    moduleMap: new Map([['runtime_v8', new Uint8Array([1, 2, 3, 4, 5])]]),
    typeOriginTable: ['MakerLoadoutV8', 'OwnedBaseItemV8', 'OwnedExternalItemV8', 'SoulEquipmentKeyV8', 'SoulEquipmentBindingV8']
      .map(datatypeName => ({ moduleName: 'runtime_v8', datatypeName, package: pkg })),
    linkageTable: new Map(),
  } }, owner: { Immutable: true }, previousTransaction: release.soulidityCallableDigest, storageRebate: '0' }).toBytes()
  record.release.runtimeCallableDigest = activityHash('Object', packageBytes)
  const runtime = { objectId: record.release.runtimeCallablePackageId, version: 2n, digest: record.release.runtimeCallableDigest,
    owner: { kind: 4 }, package: { originalId: pkg }, bcs: { value: packageBytes } }

  if (action === 'clear') before.selections[0]!.access_subject = before.maker_access_pass_id
  if (isPlacement(action) && action !== 'replace') before.selections[0] = null
  if (action === 'unequip') {
    before.definition_slots.push({ ...before.definition_slots[0], part_key: 'badge', start: String(before.selections.length) })
    before.selections.push(null)
  }
  const rehash = (loadout: typeof before) => {
    loadout.selection_count = String(loadout.selections.filter(Boolean).length)
    loadout.commitment = Array.from(fromHex(equipmentCommitment(loadout)))
  }
  rehash(before)
  const after = structuredClone(before)
  after.revision = problem === 'bad revision' ? '10' : action === 'replace' ? '3' : '2'
  after.selections[0] = isPlacement(action) ? {
    ...first, access_subject: action === 'replace' ? newId : first.access_subject,
    style_key: problem === 'wrong slot' ? 'different-style' : first.style_key,
  } : null
  if (problem === 'unrelated slot') {
    after.selections[1] = { ...first, part_key: 'badge', selection_index: '1', access_subject: before.maker_access_pass_id }
  }
  rehash(after)

  const shared = { Shared: { initialSharedVersion: '1' } }
  const wallet = { AddressOwner: record.owner }
  const bindingOwner = { ObjectOwner: before.id }
  const bindingId = deriveDynamicFieldID(before.id, type('SoulEquipmentKeyV8'), EquipmentKeyBcs.serialize({ dummy_field: false }).toBytes())
  function raw(objectId: string, typeTag: string, contents: Uint8Array, owner: typeof shared | typeof wallet | typeof bindingOwner,
    version = '7', previousTransaction = record.digest) {
    const objectType = normalizeStructTag(typeTag)
    const full = bcs.Object.serialize({ data: { Move: {
      type: { Other: TypeTagSerializer.parseFromStr(objectType).struct! }, hasPublicTransfer: false, version, contents,
    } }, owner, previousTransaction, storageRebate: '0' }).toBytes()
    return { objectId, objectType, version: BigInt(version), digest: activityHash('Object', full),
      owner: 'Shared' in owner ? { kind: 3, version: 1n }
        : 'ObjectOwner' in owner ? { kind: 2, address: owner.ObjectOwner } : { kind: 1, address: owner.AddressOwner },
      previousTransaction, bcs: { value: full }, contents: { value: contents } }
  }
  const prev = raw(before.id, type('MakerLoadoutV8'), EquipmentLoadoutBcs.serialize(before).toBytes(), shared, '4', release.runtimeCallableDigest)
  const next = raw(after.id, type('MakerLoadoutV8'), EquipmentLoadoutBcs.serialize(after).toBytes(), shared)
  const bound = raw(bindingId, `0x2::dynamic_field::Field<${type('SoulEquipmentKeyV8')},${type('SoulEquipmentBindingV8')}>`,
    EquipmentBindingFieldBcs.serialize({ id: bindingId, name: { dummy_field: false }, value: {
      soul_id: record.soulId, soul_state_id: record.stateId, holder: record.owner,
      ownership_epoch: record.ownershipEpoch, protocol_config_id: record.release.protocolConfigId,
    } }).toBytes(), bindingOwner)
  const itemRows = []
  const itemType = type(external ? 'OwnedExternalItemV8' : 'OwnedBaseItemV8')
  function itemBytes(item: typeof original) {
    return 'root_id' in item ? EquipmentBaseItemBcs.serialize(item).toBytes() : EquipmentExternalItemBcs.serialize(item).toBytes()
  }
  if (action === 'unequip' || action === 'unequip-external' || action === 'replace') {
    const removed = { ...original, equip_lock: problem === 'locked removed Item' ? original.equip_lock : null }
    itemRows.push({ row: raw(original.id, itemType, itemBytes(removed), wallet), owner: wallet })
  }
  if (operation.kind === 'equip') {
    const placed = { ...original, id: action === 'replace' ? newId : original.id,
      equip_lock: { loadout_id: before.id, selection_index: '0', equip_revision: after.revision } }
    const owner = problem === 'wrong retained custody' ? { AddressOwner: eid(999) } : wallet
    itemRows.push({ row: raw(placed.id, itemType, itemBytes(placed), owner), owner })
  }
  const effects = bcs.TransactionEffects.serialize({ V2: {
    status: { Success: true }, executedEpoch: '9', gasUsed: { computationCost: '1', storageCost: '2', storageRebate: '0', nonRefundableStorageFee: '0' },
    transactionDigest: record.digest, gasObjectIndex: null, eventsDigest: null, dependencies: [], lamportVersion: '7', unchangedConsensusObjects: [], auxDataDigest: null,
    changedObjects: [
      [before.id, { inputState: { Exist: [['4', prev.digest], shared] }, outputState: { ObjectWrite: [next.digest, shared] }, idOperation: { None: true } }],
      [bindingId, { inputState: { Exist: [['4', release.runtimeCallableDigest], bindingOwner] },
        outputState: { ObjectWrite: [bound.digest, bindingOwner] }, idOperation: { None: true } }],
      ...itemRows.map(({ row, owner }) => [row.objectId, {
        inputState: { Exist: [['2', release.soulidityCallableDigest], wallet] },
        outputState: { ObjectWrite: [row.digest, owner] }, idOperation: { None: true },
      }] as const),
    ],
  } }).toBytes()
  if (problem === 'bad input bytes') prev.bcs.value = new Uint8Array(next.bcs.value)
  const rows = [prev, next, bound, ...itemRows.map(x => x.row)]
  const getObject = vi.fn(async ({ objectId, version }: { objectId: string; version?: bigint }) => ({ response: {
    object: objectId === runtime.objectId && version === undefined ? runtime : rows.find(row => row.objectId === objectId && row.version === version),
  } }))
  const getTransaction = vi.fn(async () => ({ response: { transaction: { digest: record.digest,
    transaction: { digest: record.digest, bcs: { value: fromBase64(record.bytes) } },
    effects: { transactionDigest: record.digest, status: { success: true }, bcs: { value: effects } }, checkpoint: 3n,
  } } }))
  const client = { ledgerService: { getObject, getTransaction,
    getServiceInfo: async () => ({ response: { chainId: '4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S' } }),
  } }
  const read = vi.fn(async () => snapshot), sign = vi.fn()
  const adapter = createEquipmentOperationAdapter({ client: client as any, read, getAddress: () => null, sign })
  return { adapter, record, before, itemRows, getObject, read, sign }
}

it.each(['equip', 'replace', 'old-equip', 'unequip', 'clear', 'equip-external', 'unequip-external', 'select-base', 'select-pack'] as const)('proves the original before and after effects for %s', async action => {
  const f = await fixture(action)
  expect(await f.adapter.query(f.record)).toBe('SUCCEEDED')
  expect(f.getObject.mock.calls.map(([request]) => request.version)).toEqual([undefined, 7n, 7n, 4n, ...f.itemRows.map(() => 7n)])
  expect(f.read).not.toHaveBeenCalled()
  expect(f.sign).not.toHaveBeenCalled()
})

it.each([
  ['replace', 'bad revision', 'revision mismatch'],
  ['equip', 'wrong slot', 'placement slot mismatch'],
  ['unequip', 'unrelated slot', 'unrelated slot changed'],
  ['clear', 'bad input bytes', 'BCS_DIGEST_MISMATCH'],
  ['replace', 'locked removed Item', 'removed Item still locked'],
  ['equip', 'wrong retained custody', 'Item ownership'],
] as const)('keeps the exact original %s record when effects have %s', async (action, problem, reason) => {
  const f = await fixture(action, problem)
  const record = { ...f.record, phase: 'SIGNED' as const, signature: (await signer.signTransaction(fromBase64(f.record.bytes))).signature }
  const write = vi.fn()
  await expect(runEquipmentOperation({ soulId: record.soulId, owner: record.owner, adapter: f.adapter, queryOnly: true,
    store: { read: () => record, write, exclusive: async (_key, work) => work() } })).rejects.toThrow(reason)
  expect(write).not.toHaveBeenCalled()
  expect(f.read).not.toHaveBeenCalled()
  expect(f.sign).not.toHaveBeenCalled()
})
