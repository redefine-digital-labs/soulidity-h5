import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { Transaction } from '@mysten/sui/transactions'
import { deriveDynamicFieldID, fromBase64, toBase58, toBase64, toHex } from '@mysten/sui/utils'
import { blake2b } from '@noble/hashes/blake2.js'
import { profileReadStep } from '@soulidity/sdk'
import { readHistoricalMoveObject, readHistoricalMoveObjectAtReference } from '../sui/historical-object'
import { decodeNativeBcs, receiveId } from './native-receive'
import {
  EquipmentBaseItemBcs, EquipmentBindingFieldBcs, EquipmentExternalItemBcs, EquipmentKeyBcs,
  EquipmentLoadoutBcs, equipmentCommitment,
} from './native-equipment'
import { equipmentValueKey, operationCheck, type EquipmentOperationRecord } from './equipment-operation'
import { isWardrobeInventoryOperation, verifyWardrobeEquipmentSlots } from './equipment-custody-result'
import { verifyWardrobeShowcaseResult } from './equipment-showcase-result'
import { WardrobeInventoryFieldBcs } from './native-wardrobe-custody'
import { EquipmentAccessPassBcs } from './native-equipment-source-bcs'
import { equipmentAccessCommitment } from './native-equipment-source'
import { equipmentReadOwnedPricing } from './native-equipment-read'
import { needsEquipmentResult, verifySingleEquipmentSlots, type ChangedEquipmentItem } from './equipment-single-result'

type Effects = ReturnType<typeof bcs.TransactionEffects.parse>
type Loadout = ReturnType<typeof EquipmentLoadoutBcs.parse>
const hex = (bytes: number[]) => toHex(Uint8Array.from(bytes))

async function runtimeOrigins(client: SuiGrpcClient, release: EquipmentOperationRecord['release'], signal: AbortSignal) {
  const { response } = await profileReadStep(signal, () => client.ledgerService.getObject({
    objectId: release.runtimeCallablePackageId,
    readMask: { paths: ['object_id', 'version', 'digest', 'owner', 'package.original_id', 'bcs'] },
  }, { abort: signal }))
  const row = response.object
  const bytes = row?.bcs?.value
  operationCheck(row?.objectId === release.runtimeCallablePackageId && row.digest === release.runtimeCallableDigest
    && row.owner?.kind === 4 && row.package?.originalId === release.runtimeOriginalPackageId
    && typeof row.version === 'bigint' && row.version > 0n
    && bytes instanceof Uint8Array && bytes.length > 0 && bytes.length <= 4 * 1024 * 1024,
  'Equipment result Runtime package reference mismatch')
  const pkg = decodeNativeBcs(bcs.Object, bytes)
  const data = pkg.data.Package
  const domain = new TextEncoder().encode('Object::')
  const preimage = new Uint8Array(domain.length + bytes.length)
  preimage.set(domain)
  preimage.set(bytes, domain.length)
  operationCheck(toBase58(blake2b(preimage, { dkLen: 32 })) === row.digest
    && pkg.owner.$kind === 'Immutable' && data?.id === row.objectId && data.version === String(row.version)
    && data.moduleMap.has('runtime_v8') && data.typeOriginTable.length <= 4096,
  'Equipment result Runtime package BCS mismatch')
  return (name: string) => {
    const matches = data.typeOriginTable.filter(origin => origin.moduleName === 'runtime_v8' && origin.datatypeName === name)
    operationCheck(matches.length === 1, 'Equipment result Runtime type origin missing')
    return `${receiveId(matches[0].package)}::runtime_v8::${name}`
  }
}

function verifyNamedEquipmentSlots(record: EquipmentOperationRecord, loadout: Loadout) {
  const { operation } = record
  operationCheck(operation.kind === 'apply-loadout' && operation.plan, 'Equipment result requires the original saved loadout plan')
  const { content, plan } = operation
  const expectedRevision = BigInt(record.revision) + BigInt(plan.commandCount)
  operationCheck(loadout.revision === String(expectedRevision) && loadout.root_id === content.rootId
    && loadout.root_version === content.rootVersion && hex(loadout.root_content_commitment) === content.rootContentCommitment
    && loadout.definition_registry_id === content.definitionRegistryId && loadout.pack_registry_id === content.packRegistryId
    && loadout.maker_access_pass_id === content.makerAccessPassId,
  'Equipment result loadout identity or revision mismatch')
  operationCheck(loadout.selections.length === content.slots.length,
  'Equipment result saved slot count mismatch')
  for (const [index, saved] of content.slots.entries()) {
    const selected = loadout.selections[index]
    if (!saved || !selected) {
      operationCheck(saved === null && selected === null, 'Equipment result slot mismatch')
      continue
    }
    const sourceClass = saved.kind === 'pack-selection' ? 1 : saved.kind === 'external-item' ? 2 : 0
    operationCheck(selected.selection_index === String(index) && selected.source_class === sourceClass
      && selected.part_key === saved.partKey && selected.item_key === saved.itemKey && selected.style_key === saved.styleKey
      && selected.swatch_key === saved.swatchKey && selected.source_definition_id === saved.sourceDefinitionId
      && selected.access_subject === saved.accessSubject && selected.protected === saved.protected
      && hex(selected.asset_content_commitment) === saved.assetContentCommitment
      && hex(selected.seal_binding_commitment) === saved.sealBindingCommitment,
    'Equipment result slot mismatch')
  }

  const changedItems = new Map<string, ChangedEquipmentItem>()
  for (const removal of plan.removals) {
    if (removal.kind !== 'selection') changedItems.set(removal.itemId, { kind: removal.kind, lockRevision: null })
  }
  for (const [position, addition] of plan.additions.entries()) {
    if (addition.kind === 'equip') {
      const previous = changedItems.get(addition.item.itemId)
      operationCheck(!previous || previous.kind === addition.item.kind, 'Equipment result Item kind changed')
      const lockRevision = String(BigInt(record.revision) + BigInt(plan.removals.length + position + 1))
      changedItems.set(addition.item.itemId, { kind: addition.item.kind, lockRevision })
    }
  }
  return changedItems
}

/** Verify the original atomic equipment write at the versions in its effects.
 * A later transfer, equip or saved-library edit cannot rewrite this result. */
export async function verifyEquipmentResult(
  client: SuiGrpcClient, record: EquipmentOperationRecord, effects: Effects,
) {
  const { operation, equipmentId, owner, digest, updateSource } = record
  if (operation.kind === 'showcase') {
    operationCheck(effects.V2?.transactionDigest === digest, 'Showcase result transaction mismatch')
    return verifyWardrobeShowcaseResult(client, record, effects, await runtimeOrigins(client, record.release, AbortSignal.timeout(45000)))
  }
  operationCheck(needsEquipmentResult(operation) && equipmentId && updateSource && effects.V2?.transactionDigest === digest,
    'Equipment result requires original loadout effects')
  const signal = AbortSignal.timeout(45000)
  const type = await runtimeOrigins(client, record.release, signal)
  const inputs = Transaction.from(fromBase64(record.bytes)).getData().inputs
  const equipmentInput = inputs.find(input => input.Object?.SharedObject?.objectId === equipmentId)?.Object?.SharedObject
  const loadoutOutput = await readHistoricalMoveObject({ client, effects, transactionDigest: digest,
    objectId: equipmentId, type: type('MakerLoadoutV8'), signal, mode: 'mutated', maxBytes: 2 * 1024 * 1024 })
  const loadoutRef = loadoutOutput.reference
  operationCheck(equipmentInput?.mutable && loadoutRef.owner.Shared?.initialSharedVersion === equipmentInput.initialSharedVersion
    && loadoutRef.inputOwner?.Shared?.initialSharedVersion === equipmentInput.initialSharedVersion
    && loadoutRef.inputVersion !== null && loadoutRef.inputVersion >= BigInt(equipmentInput.initialSharedVersion),
  'Equipment result shared reference mismatch')

  // begin/finish removes and restores this binding inside the original update.
  const keyType = type('SoulEquipmentKeyV8')
  const bindingType = type('SoulEquipmentBindingV8')
  const bindingId = deriveDynamicFieldID(equipmentId, keyType, EquipmentKeyBcs.serialize({ dummy_field: false }).toBytes())
  const bindingOutput = await readHistoricalMoveObject({ client, effects, transactionDigest: digest, objectId: bindingId,
    type: `0x2::dynamic_field::Field<${keyType},${bindingType}>`, signal, maxBytes: 8192 })
  const field = decodeNativeBcs(EquipmentBindingFieldBcs, bindingOutput.bytes)
  const binding = field.value
  operationCheck(bindingOutput.reference.owner.ObjectOwner === equipmentId && field.id === bindingId && !field.name.dummy_field
    && binding.soul_id === record.soulId && binding.soul_state_id === record.stateId && binding.holder === owner
    && binding.ownership_epoch === record.ownershipEpoch && binding.protocol_config_id === record.release.protocolConfigId,
  'Equipment result original Soul binding mismatch')

  const loadout = decodeNativeBcs(EquipmentLoadoutBcs, loadoutOutput.bytes)
  operationCheck(loadout.id === equipmentId && loadout.version === '8' && loadout.holder === owner
    && loadout.definition_registry_id === updateSource.definitionRegistryId
    && loadout.selections.length <= 500 && loadout.selection_count === String(loadout.selections.filter(Boolean).length)
    && equipmentCommitment(loadout) === hex(loadout.commitment), 'Equipment result commitment or identity mismatch')
  const actualPacks = loadout.attached_pack_definitions.map(pack => ({
    releaseId: pack.release_id, definitionCommitment: hex(pack.definition_commitment),
  }))
  const expectedPacks = (updateSource.packDefinitions ?? []).map(({ releaseId, definitionCommitment }) => ({
    releaseId, definitionCommitment,
  }))
  operationCheck(equipmentValueKey(actualPacks) === equipmentValueKey(expectedPacks), 'Equipment result Pack definitions mismatch')

  const retainedItems = new Map<string, number>()
  loadout.selections.forEach((row, index) => {
    if (!row) return
    operationCheck(row.selection_index === String(index) && [0, 1, 2].includes(row.source_class), 'Equipment result slot identity mismatch')
    if (row.source_class === 2 || row.source_class === 0 && row.access_subject !== loadout.maker_access_pass_id) {
      operationCheck(!retainedItems.has(row.access_subject), 'Equipment result Item appears in multiple slots')
      retainedItems.set(row.access_subject, index)
    }
  })
  let changedItems: Map<string, ChangedEquipmentItem>
  if (operation.kind === 'apply-loadout') {
    changedItems = verifyNamedEquipmentSlots(record, loadout)
  } else {
    const beforeOutput = await readHistoricalMoveObject({ client, effects, transactionDigest: digest,
      objectId: equipmentId, type: type('MakerLoadoutV8'), signal, mode: 'input', maxBytes: 2 * 1024 * 1024 })
    const before = decodeNativeBcs(EquipmentLoadoutBcs, beforeOutput.bytes)
    operationCheck(before.selection_count === String(before.selections.filter(Boolean).length)
      && equipmentCommitment(before) === hex(before.commitment), 'Equipment result previous loadout commitment mismatch')
    changedItems = isWardrobeInventoryOperation(record)
      ? verifyWardrobeEquipmentSlots(record, before, loadout) : verifySingleEquipmentSlots(record, before, loadout)
  }
  const ownedInputs = new Map(inputs.flatMap(input => {
    const value = input.Object?.ImmOrOwnedObject ?? input.Object?.Receiving
    return value ? [[value.objectId, value] as const] : []
  }))
  const itemOutputs = new Map<string, ReturnType<typeof EquipmentBaseItemBcs.parse> | ReturnType<typeof EquipmentExternalItemBcs.parse>>()
  async function verifyItem([itemId, expected]: [string, ChangedEquipmentItem]) {
    const base = expected.kind === 'base'
    const output = await readHistoricalMoveObject({ client, effects, transactionDigest: digest, objectId: itemId,
      type: type(base ? 'OwnedBaseItemV8' : 'OwnedExternalItemV8'), signal, mode: 'mutated', maxBytes: 8192 })
    const input = ownedInputs.get(itemId)
    const wasStored = record.custody?.assets.some(item => item.itemId === itemId) === true
    const inWardrobe = expected.custodyAction === 'deposit' || wasStored && expected.custodyAction !== 'withdraw'
    operationCheck(input && output.reference.inputVersion === BigInt(input.version) && output.reference.inputDigest === input.digest
      && output.reference.inputOwner?.AddressOwner === (wasStored ? equipmentId : owner)
      && output.reference.owner.AddressOwner === (inWardrobe ? equipmentId : owner),
    'Equipment result Item ownership or input reference mismatch')
    const item = base ? decodeNativeBcs(EquipmentBaseItemBcs, output.bytes) : decodeNativeBcs(EquipmentExternalItemBcs, output.bytes)
    operationCheck(item.id === itemId && item.version === '8' && item.holder === (inWardrobe ? itemId : owner), 'Equipment result Item identity mismatch')
    itemOutputs.set(itemId, item)
    let expectedLockRevision = expected.lockRevision
    if (wasStored || expected.custodyAction) {
      const beforeOutput = await readHistoricalMoveObject({ client, effects, transactionDigest: digest, objectId: itemId,
        type: type(base ? 'OwnedBaseItemV8' : 'OwnedExternalItemV8'), signal, mode: 'input', maxBytes: 8192 })
      const beforeItem = base ? decodeNativeBcs(EquipmentBaseItemBcs, beforeOutput.bytes) : decodeNativeBcs(EquipmentExternalItemBcs, beforeOutput.bytes)
      const expectedItem = { ...beforeItem, holder: item.holder, equip_lock: item.equip_lock,
        ownership_epoch: String(BigInt(beforeItem.ownership_epoch) + (expected.custodyAction ? 1n : 0n)) }
      operationCheck(equipmentValueKey(expectedItem) === equipmentValueKey(item), 'Wardrobe result changed unrelated instance data')
      if (expected.custodyAction === 'deposit') expectedLockRevision = beforeItem.equip_lock?.equip_revision ?? null
    }
    const index = retainedItems.get(itemId)
    const lock = item.equip_lock
    if (index === undefined) {
      operationCheck(expectedLockRevision === null && lock === null, 'Equipment result removed Item still locked')
      return
    }
    const selected = loadout.selections[index]!
    operationCheck(lock && lock.loadout_id === equipmentId && lock.selection_index === String(index)
      && lock.equip_revision === expectedLockRevision && item.ownership_epoch === selected.source_epoch, 'Equipment result Item lock mismatch')
    operationCheck('root_id' in item
      ? item.root_id === loadout.root_id && item.root_version === loadout.root_version
        && hex(item.root_content_commitment) === hex(loadout.root_content_commitment)
        && item.definition_registry_id === loadout.definition_registry_id && item.pack_registry_id === loadout.pack_registry_id
        && item.base_registry_id === updateSource!.baseRegistryId && item.part_key === selected.part_key && item.item_key === selected.item_key
      : item.product_id === selected.source_definition_id
        && hex(item.asset_content_commitment) === hex(selected.asset_content_commitment),
    'Equipment result Item source mismatch')
    if (base && expected.custodyAction === 'deposit') operationCheck('root_id' in item
      && hex(selected.pricing_commitment) === hex(equipmentReadOwnedPricing(item)), 'Wardrobe deposit pricing commitment mismatch')
  }
  const items = [...changedItems]
  for (let start = 0; start < items.length; start += 8) {
    await Promise.all(items.slice(start, start + 8).map(verifyItem))
  }
  if (operation.kind === 'refresh-access') {
    const passId = record.source!.makerAccessPassId
    const passInput = ownedInputs.get(passId)
    operationCheck(passInput, 'Wardrobe access result original Pass input missing')
    const passMetadata = await profileReadStep(signal, () => client.ledgerService.getObject({ objectId: passId,
      version: BigInt(passInput.version), readMask: { paths: ['object_id', 'version', 'digest', 'object_type'] } }, { abort: signal }))
    const passType = passMetadata.response.object?.objectType
    operationCheck(passType && /^0x[0-9a-f]{64}::treasury_v8::MakerAccessPassV8$/.test(passType), 'Wardrobe access result Pass type mismatch')
    const passOutput = await readHistoricalMoveObjectAtReference({ client, transactionDigest: digest, objectId: passId,
      type: passType, signal, relation: 'input',
      reference: { version: BigInt(passInput.version), digest: passInput.digest, owner: { AddressOwner: owner, $kind: 'AddressOwner' } } })
    const access = decodeNativeBcs(EquipmentAccessPassBcs, passOutput.bytes)
    operationCheck(access.id === passId && access.holder === owner
      && hex(equipmentAccessCommitment(access)) === hex(loadout.maker_access_commitment), 'Wardrobe access entitlement result mismatch')
  }
  const custodyWrites = [...changedItems].filter(([itemId, item]) => item.custodyAction || record.custody?.assets.some(row => row.itemId === itemId))
  if (operation.kind === 'migrate-wardrobe' || custodyWrites.length > 0) {
    const layoutKey = type('SoulEquipmentLayoutKeyV8')
    const inventoryType = `0x2::dynamic_field::Field<${layoutKey},${type('SoulWardrobeV1')}>`
    const inventoryId = deriveDynamicFieldID(equipmentId, layoutKey, EquipmentKeyBcs.serialize({ dummy_field: false }).toBytes())
    const inventoryOutput = await readHistoricalMoveObject({ client, effects, transactionDigest: digest,
      objectId: inventoryId, type: inventoryType, signal, maxBytes: 128 * 1024 })
    const inventoryField = decodeNativeBcs(WardrobeInventoryFieldBcs, inventoryOutput.bytes)
    operationCheck(inventoryField.id === inventoryId && !inventoryField.name.dummy_field
      && inventoryOutput.reference.owner.ObjectOwner === equipmentId, 'Wardrobe result inventory parent mismatch')
    let expectedInventory
    if (operation.kind === 'migrate-wardrobe') {
      expectedInventory = { version: '1', revision: '0', assets: [], listing_commitment: null,
        showcase_owner: null, showcase_epoch: record.ownershipEpoch } as typeof inventoryField.value
    } else {
      const previous = await readHistoricalMoveObject({ client, effects, transactionDigest: digest,
        objectId: inventoryId, type: inventoryType, signal, mode: 'input', maxBytes: 128 * 1024 })
      const previousField = decodeNativeBcs(WardrobeInventoryFieldBcs, previous.bytes)
      expectedInventory = previousField.value
      operationCheck(previousField.id === inventoryId && !previousField.name.dummy_field && record.custody
        && expectedInventory.revision === record.custody.revision && expectedInventory.version === '1'
        && expectedInventory.listing_commitment === null
        && equipmentValueKey(expectedInventory.assets.map(item => ({ itemId: item.item_id, kind: item.asset_class === 1 ? 'base' : 'external' })))
          === equipmentValueKey(record.custody.assets), 'Wardrobe result previous inventory mismatch')
    }
    for (const [itemId, change] of custodyWrites) {
      const item = itemOutputs.get(itemId)!
      if (change.custodyAction === 'deposit') {
        operationCheck(!expectedInventory.assets.some(row => row.item_id === itemId), 'Wardrobe result duplicate deposit')
        expectedInventory.assets.push({ item_id: itemId, asset_class: change.kind === 'base' ? 1 : 2,
          equipped: Boolean(item.equip_lock), withdrawable: item.transferable })
      } else if (change.custodyAction === 'withdraw') {
        expectedInventory.assets = expectedInventory.assets.filter(row => row.item_id !== itemId)
      } else {
        const row = expectedInventory.assets.find(row => row.item_id === itemId)
        operationCheck(row, 'Wardrobe result missing retained instance')
        row.equipped = Boolean(item.equip_lock)
      }
      expectedInventory.revision = String(BigInt(expectedInventory.revision) + 1n)
    }
    operationCheck(equipmentValueKey(expectedInventory) === equipmentValueKey(inventoryField.value), 'Wardrobe result inventory delta mismatch')
  }
  signal.throwIfAborted()
}
