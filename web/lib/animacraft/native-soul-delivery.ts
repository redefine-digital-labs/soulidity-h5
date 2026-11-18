import { readPackGiftReceipt } from './native-pack-gift'
import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { deriveDynamicFieldID, normalizeStructTag, parseStructTag, toHex } from '@mysten/sui/utils'
import { animacraftSoulDeliveryCommitment, validateAnimacraftSoulDeliveryManifest,
  type AnimacraftSoulDeliveryContentsV1 } from '@soulidity/sdk'
import { EquipmentReadSet, EquipmentKeyBcs, EquipmentLoadoutBcs, equipmentCommitment, readNativeEquipment } from './native-equipment'
import { EquipmentPackReleaseBcs } from './native-equipment-pack'
import { readNativeSourceAuthority } from './native-source-authority'
import { SoulPackPassV1Bcs, SoulPackAccessKeyV1Bcs, soulPackPassCommitment } from './soul-pack-read'
import { decodeNativeBcs, NativeReceiveError, receiveId, type NativeReceiveTarget } from './native-receive'

const EntitlementBcs = bcs.struct('SoulPackEntitlementV1', { release_id:bcs.Address, pass_id:bcs.Address })
const EntitlementsFieldBcs = bcs.struct('Field', {
  id:bcs.Address, name:EquipmentKeyBcs, value:bcs.vector(EntitlementBcs),
})
function check(value: unknown, message: string): asserts value {
  if (!value) throw new NativeReceiveError('NATIVE_SOUL_DELIVERY_INVALID', message)
}
const equal = (left: number[], right: number[]) => left.length === 32 && right.length === 32
  && left.every((byte, index) => byte === right[index])

/** Read custody and original Soul-bound Pass objects. Current issuance gates
 * have no role in preserving an already equipped delivery. */
export async function readNativeSoulDelivery(client: SuiGrpcClient, target: NativeReceiveTarget,
  input: { soulId:string; stateId:string }, reads = new EquipmentReadSet(client)) {
  const equipment = await readNativeEquipment(client, target, input, reads)
  check(equipment.status === 'BOUND' && equipment.equipment && equipment.wardrobe?.status === 'ACTIVE'
    && equipment.wardrobe.inventory, 'This Soul requires an active verified wardrobe custody record')
  const { loadout } = equipment.equipment
  const inventory = equipment.wardrobe.inventory
  const authority = await readNativeSourceAuthority(client, target)
  const keyType = authority.rt('SoulPackEntitlementsKeyV1')
  const key = EquipmentKeyBcs.serialize({dummy_field:false}).toBytes()
  const fieldId = deriveDynamicFieldID(loadout.id, keyType, key)
  const bytes = await reads.optional(fieldId,
    `0x2::dynamic_field::Field<${keyType},vector<${authority.rt('SoulPackEntitlementV1')}>>`, 2, loadout.id)
  const field = bytes === null ? null : decodeNativeBcs(EntitlementsFieldBcs, bytes)
  check(field === null || field.id === fieldId && !field.name.dummy_field, 'Pack entitlement field mismatch')
  const passes = await readSoulDeliveryPasses(client,target,reads,authority,
    {soulId:equipment.soulId,stateId:equipment.stateId,loadout},field?.value ?? [])
  const contents: AnimacraftSoulDeliveryContentsV1 = {
    schema:'soulidity.animacraft-soul-delivery.v1', soulId:equipment.soulId, stateId:equipment.stateId,
    wardrobeId:loadout.id, makerAccessPassId:loadout.maker_access_pass_id, owner:equipment.owner,
    ownershipEpoch:equipment.ownershipEpoch, wardrobeRevision:inventory.revision,
    equipmentRevision:loadout.revision, equipmentCommitment:toHex(Uint8Array.from(loadout.commitment)), passes,
    items:inventory.assets.map(asset => {
      const item = equipment.wardrobe!.items.find(row => row.item.id === asset.item_id)
      check(item, 'Incomplete wardrobe Item custody')
      return {itemId:asset.item_id,kind:item.kind,state:asset.equipped?'equipped':'stored',
        selectionIndex:item.item.equip_lock?.selection_index ?? null,withdrawable:asset.withdrawable}
    }),
    selections:loadout.selections.flatMap(selection => {
      if (!selection) return []
      const index = BigInt(selection.selection_index)
      const slot = loadout.definition_slots.find(row => row.part_key === selection.part_key
        && index >= BigInt(row.start) && index < BigInt(row.start) + BigInt(row.capacity))
      check(slot, 'Selection definition slot unavailable')
      return [{selectionIndex:selection.selection_index,sourceClass:selection.source_class,
        accessSubject:selection.access_subject,definitionCommitment:toHex(Uint8Array.from(slot.profile_commitment))}]
    }),
  }
  const delivery = validateAnimacraftSoulDeliveryManifest({...contents,deliveryCommitment:animacraftSoulDeliveryCommitment(contents)})
  await reads.verify()
  return {delivery,equipment,loadoutType:authority.rt('MakerLoadoutV8')}
}


export async function readSoulDeliveryPasses(client:SuiGrpcClient,target:NativeReceiveTarget,reads:EquipmentReadSet,
  authority:Awaited<ReturnType<typeof readNativeSourceAuthority>>,
  scope:{soulId:string;stateId:string;loadout:ReturnType<typeof EquipmentLoadoutBcs.parse>},
  entries:Array<{release_id:string;pass_id:string}>) {
  const {loadout} = scope
  const passes: AnimacraftSoulDeliveryContentsV1['passes'] = []
  for (const entitlement of entries) {
    const releaseId = receiveId(entitlement.release_id), passId = receiveId(entitlement.pass_id)
    const { response } = await client.ledgerService.getObject({ objectId:releaseId,
      readMask:{paths:['object_id','version','digest','owner','object_type','contents']} })
    const object = response.object
    check(object?.objectType, 'Original Pack release unavailable')
    const tag = parseStructTag(object.objectType)
    check(tag.typeParams.length === 1, 'Original Pack payment type unavailable')
    const releaseType = `${authority.rt('PackReleaseV8')}<${normalizeStructTag(tag.typeParams[0])}>`
    const release = decodeNativeBcs(EquipmentPackReleaseBcs, reads.accept(object, releaseId, releaseType, 3))
    check(release.id === releaseId && release.root_id === loadout.root_id && release.root_version === loadout.root_version
      && equal(release.root_content_commitment, loadout.root_content_commitment), 'Pack release belongs to another Maker version')
    const accessKeyType = authority.rt('SoulPackAccessKeyV1')
    const accessKey = SoulPackAccessKeyV1Bcs.serialize({soul_id:scope.soulId}).toBytes()
    const accessId = deriveDynamicFieldID(releaseId, accessKeyType, accessKey)
    const access = decodeNativeBcs(bcs.struct('Field', {
      id:bcs.Address, name:SoulPackAccessKeyV1Bcs, value:bcs.Address,
    }), await reads.read(accessId, `0x2::dynamic_field::Field<${accessKeyType},0x2::object::ID>`, 2, releaseId))
    check(access.id === accessId && access.name.soul_id === scope.soulId && access.value === passId,
      'Pack entitlement differs from its original Soul access record')
    const pass = decodeNativeBcs(SoulPackPassV1Bcs, await reads.read(passId, authority.rt('SoulPackPassV1'), 3))
    check(pass.id === passId && pass.version === '1' && pass.protocol_config_id === target.protocolConfigId
      && pass.soul_id === scope.soulId && pass.soul_state_id === scope.stateId && pass.release_id === releaseId
      && pass.root_id === loadout.root_id && pass.root_version === loadout.root_version
      && equal(pass.root_content_commitment, release.root_content_commitment)
      && equal(pass.release_content_commitment, release.content_commitment)
      && equal(pass.commitment, soulPackPassCommitment(pass)), 'Pack Pass delivery binding mismatch')
    const gift=await readPackGiftReceipt(reads,authority,releaseId,scope.soulId,passId)
    passes.push({passId,releaseId,...(gift?{gift:{itemId:gift.item,productId:gift.product,styleKey:gift.style_key}}:{})})
  }
  return passes
}

/** Compare display metadata with the loadout bytes authenticated by effects. */
export function assertSoulDeliveryLoadout(delivery:AnimacraftSoulDeliveryContentsV1,
  loadout:ReturnType<typeof EquipmentLoadoutBcs.parse>,expectedOwner=delivery.owner) {
  check(loadout.id===delivery.wardrobeId && loadout.holder===expectedOwner
    && loadout.maker_access_pass_id===delivery.makerAccessPassId && loadout.revision===delivery.equipmentRevision
    && toHex(Uint8Array.from(loadout.commitment))===delivery.equipmentCommitment
    && equipmentCommitment(loadout)===delivery.equipmentCommitment, 'Historical wardrobe loadout commitment mismatch')
  const actual = loadout.selections.filter(row=>row!==null)
  check(actual.length===delivery.selections.length,'Historical wardrobe selection count mismatch')
  actual.forEach((selection,index)=>{
    const expected=delivery.selections[index],slotIndex=BigInt(selection.selection_index)
    const slot=loadout.definition_slots.find(row=>row.part_key===selection.part_key
      && slotIndex>=BigInt(row.start)&&slotIndex<BigInt(row.start)+BigInt(row.capacity))
    check(slot && expected.selectionIndex===selection.selection_index && expected.sourceClass===selection.source_class
      && expected.accessSubject===selection.access_subject
      && expected.definitionCommitment===toHex(Uint8Array.from(slot.profile_commitment)),
      'Historical wardrobe selection metadata mismatch')
  })
}
