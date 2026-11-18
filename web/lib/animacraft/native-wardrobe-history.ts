import type { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { deriveDynamicFieldID, toHex } from '@mysten/sui/utils'
import type { AnimacraftSoulDeliveryManifestV1 } from '@soulidity/sdk'
import { EquipmentReadSet, EquipmentLoadoutBcs, EquipmentBindingFieldBcs } from './native-equipment'
import { WardrobeInventoryFieldBcs } from './native-wardrobe-custody'
import { assertSoulDeliveryLoadout, readSoulDeliveryPasses } from './native-soul-delivery'
import { readNativeSourceAuthority } from './native-source-authority'
import { nativeMarketSharedOutputReference } from './native-market-output-reference'
import { decodeNativeBcs, NativeReceiveError, type NativeReceiveTarget } from './native-receive'

type Effects = ReturnType<typeof bcs.TransactionEffects.parse>
function check(value:unknown,message:string):asserts value {
  if(!value) throw new NativeReceiveError('NATIVE_WARDROBE_HISTORY_INVALID',message)
}
function ownedOutput(effects:Effects,id:string,parent:string) {
  if(effects.V2) {
    const rows=effects.V2.changedObjects.filter(([key])=>key===id)
    check(rows.length===1,'Historical wardrobe field output unavailable')
    const change=rows[0][1],write=change.outputState.ObjectWrite,before=change.inputState.Exist
    check(write?.[1].ObjectOwner===parent && change.idOperation.$kind==='None'
      && before?.[1].ObjectOwner===parent && BigInt(before[0][0])<BigInt(effects.V2.lamportVersion),
      'Historical wardrobe field custody mismatch')
    return {version:BigInt(effects.V2.lamportVersion),digest:write[0]}
  }
  check(effects.V1,'Unsupported historical wardrobe effects')
  const rows=effects.V1.mutated.filter(([ref])=>ref.objectId===id)
  check(rows.length===1 && rows[0][1].ObjectOwner===parent,'Historical wardrobe field custody mismatch')
  return {version:BigInt(rows[0][0].version),digest:rows[0][0].digest}
}

/** Authenticate the delivered inventory and its display metadata against the
 * original effects. Later buyer edits can be evaluated separately. */
export async function verifyHistoricalSoulWardrobeDelivery(input:{
  client:SuiGrpcClient
  target:NativeReceiveTarget
  effects:Effects
  transactionDigest:string
  delivery:AnimacraftSoulDeliveryManifestV1
  ownerAfter:string
  ownershipEpochAfter:string
  listedAfter:boolean
  purchase:boolean
}) {
  const {client,target,effects,transactionDigest,delivery}=input
  const authority=await readNativeSourceAuthority(client,target)
  const reads=new EquipmentReadSet(client)
  const ref=nativeMarketSharedOutputReference(effects,delivery.wardrobeId)
  check(!ref.created,'A sale must retain the original wardrobe')
  const raw=(await client.ledgerService.getObject({objectId:delivery.wardrobeId,version:ref.version})).response.object
  check(raw?.digest===ref.digest && raw.owner?.version===ref.birth && raw.previousTransaction===transactionDigest,
    'Historical wardrobe root differs from effects')
  const loadout=decodeNativeBcs(EquipmentLoadoutBcs,reads.accept(raw,delivery.wardrobeId,authority.rt('MakerLoadoutV8'),3))
  assertSoulDeliveryLoadout(delivery,loadout,input.ownerAfter)
  const readField=async(id:string,type:string)=>{
    const output=ownedOutput(effects,id,delivery.wardrobeId)
    const object=(await client.ledgerService.getObject({objectId:id,version:output.version})).response.object
    check(object?.digest===output.digest && object.previousTransaction===transactionDigest,
      'Historical wardrobe field differs from effects')
    return reads.accept(object,id,type,2,delivery.wardrobeId)
  }
  const layoutKey=authority.rt('SoulEquipmentLayoutKeyV8')
  const inventoryId=deriveDynamicFieldID(delivery.wardrobeId,layoutKey,new Uint8Array([0]))
  const inventoryField=decodeNativeBcs(WardrobeInventoryFieldBcs,await readField(inventoryId,
    `0x2::dynamic_field::Field<${layoutKey},${authority.rt('SoulWardrobeV1')}>`))
  const inventory=inventoryField.value
  check(inventoryField.id===inventoryId && !inventoryField.name.dummy_field && inventory.version==='1'
    && inventory.revision===delivery.wardrobeRevision && inventory.assets.length===delivery.items.length,
    'Historical wardrobe inventory differs from the original delivery')
  inventory.assets.forEach((asset,index)=>{
    const item=delivery.items[index]
    check(asset.item_id===item.itemId && asset.asset_class===(item.kind==='base'?1:2)
      && asset.equipped===(item.state==='equipped') && asset.withdrawable===item.withdrawable,
      'Historical wardrobe Item delivery mismatch')
  })
  check(input.listedAfter ? inventory.listing_commitment!==null
    && toHex(Uint8Array.from(inventory.listing_commitment))===delivery.deliveryCommitment
    : inventory.listing_commitment===null,'Historical wardrobe listing lock mismatch')
  if(input.purchase) {
    check(inventory.showcase_owner===null && inventory.showcase_epoch===input.ownershipEpochAfter,
      'Purchased wardrobe Showcase was not closed')
    const key=authority.rt('SoulEquipmentKeyV8')
    const bindingId=deriveDynamicFieldID(delivery.wardrobeId,key,new Uint8Array([0]))
    const field=decodeNativeBcs(EquipmentBindingFieldBcs,await readField(bindingId,
      `0x2::dynamic_field::Field<${key},${authority.rt('SoulEquipmentBindingV8')}>`))
    check(field.id===bindingId && !field.name.dummy_field && field.value.soul_id===delivery.soulId
      && field.value.soul_state_id===delivery.stateId && field.value.holder===input.ownerAfter
      && field.value.ownership_epoch===input.ownershipEpochAfter && field.value.protocol_config_id===target.protocolConfigId,
      'Historical wardrobe owner rotation mismatch')
  }
  const passReads=new EquipmentReadSet(client)
  const verifiedPasses=await readSoulDeliveryPasses(client,target,passReads,authority,
    {soulId:delivery.soulId,stateId:delivery.stateId,loadout},
    delivery.passes.map(pass=>({release_id:pass.releaseId,pass_id:pass.passId})))
  for (const [index,pass] of delivery.passes.entries()) {
    const original=verifiedPasses[index].gift
    if(!pass.gift){check(!original,'Saved delivery is missing its verified Pack gift');continue}
    check(original && original.itemId===pass.gift.itemId && original.productId===pass.gift.productId && original.styleKey===pass.gift.styleKey,
      'Historical Pack gift receipt mismatch')
  }
  await passReads.verify()
  return {loadout,version:ref.version,digest:ref.digest}
}
