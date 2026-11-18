import { bcs } from '@mysten/sui/bcs'
import { deriveDynamicFieldID } from '@mysten/sui/utils'
import type { EquipmentReadSet } from './native-equipment'
import type { readNativeSourceAuthority } from './native-source-authority'
import { decodeNativeBcs, receiveId } from './native-receive'

type Authority = Awaited<ReturnType<typeof readNativeSourceAuthority>>
const offerKey = bcs.struct('PackGiftKeyV1',{dummy_field:bcs.bool()})
const receiptKey = bcs.struct('PackGiftReceiptKeyV1',{soul_id:bcs.Address})
const offer = bcs.struct('PackGiftOfferV1',{product:bcs.Address, product_epoch:bcs.u64(), pack_epoch:bcs.u64(),style_key:bcs.string()})
const receipt = bcs.struct('PackGiftReceiptV1',{pass:bcs.Address,product:bcs.Address,item:bcs.Address,style_key:bcs.string()})
export const packGiftIssuedBcs=bcs.struct('PackGiftIssuedV1',{soul_id:bcs.Address,release:bcs.Address,receipt})
export type NativePackGift = ReturnType<typeof offer.parse>
export type NativeGiftReceipt = ReturnType<typeof receipt.parse>
function supportsGift(authority:Authority) {
  return authority.runtime?.package?.typeOrigins.some(row=>row.moduleName==='runtime_v8' && row.datatypeName==='PackGiftKeyV1')
}
export async function readPackGiftOffer(reads:EquipmentReadSet,authority:Authority,releaseId:string) {
  if (!supportsGift(authority)) return null
  const k=authority.rt('PackGiftKeyV1'), id=deriveDynamicFieldID(releaseId,k,offerKey.serialize({dummy_field:false}).toBytes())
  const bytes=await reads.optional(id,`0x2::dynamic_field::Field<${k},${authority.rt('PackGiftOfferV1')}>`,2,releaseId)
  if (!bytes) return null
  const field=decodeNativeBcs(bcs.struct('Field',{id:bcs.Address,name:offerKey,value:offer}),bytes)
  if (field.id!==id || field.name.dummy_field || !field.value.style_key) throw Error('Invalid original Pack gift offer')
  receiveId(field.value.product)
  return field.value
}
export async function readPackGiftReceipt(reads:EquipmentReadSet,authority:Authority,releaseId:string,soulId:string,passId:string) {
  if (!supportsGift(authority)) return null
  const k=authority.rt('PackGiftReceiptKeyV1'), id=deriveDynamicFieldID(releaseId,k,receiptKey.serialize({soul_id:soulId}).toBytes())
  const bytes=await reads.optional(id,`0x2::dynamic_field::Field<${k},${authority.rt('PackGiftReceiptV1')}>`,2,releaseId)
  if (!bytes) return null
  const field=decodeNativeBcs(bcs.struct('Field',{id:bcs.Address,name:receiptKey,value:receipt}),bytes)
  if (field.id!==id || field.name.soul_id!==soulId || field.value.pass!==passId || !field.value.style_key) throw Error('Invalid original Soul Pack gift receipt')
  receiveId(field.value.product); receiveId(field.value.item)
  return field.value
}
