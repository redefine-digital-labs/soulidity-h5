import {bcs} from '@mysten/sui/bcs'
import {coinWithBalance,Transaction} from '@mysten/sui/transactions'
import type {SuiGrpcClient} from '@mysten/sui/grpc'
import {normalizeStructTag,parseStructTag} from '@mysten/sui/utils'
import {EquipmentExternalItemBcs,EquipmentReadSet} from '../animacraft/native-equipment'
import {EquipmentMarketProtocolTreasuryBcs} from '../animacraft/native-equipment-market-bcs'
import {equipmentProtocolCommitment} from '../animacraft/native-equipment-source'
import {EquipmentProtocolBcs} from '../animacraft/native-equipment-source-bcs'
import {decodeNativeBcs,receiveId} from '../animacraft/native-receive'
import {getBrowserNativeReceiveTarget} from '../animacraft/browser-native-config'
import {readNativeSourceAuthority} from '../animacraft/native-source-authority'
import {MAINNET_GENESIS_DIGEST} from '../animacraft/mainnet-chain'
import {OriginalSlotProductBcs,nativeConfirmedEvents,nativeOrigin} from './direct-wardrobe'

import {PublicOriginalSlotBcs} from './original-item-workshop'

const addr=bcs.Address,u=bcs.u64()
export const OriginalListingBcs=bcs.struct('Listing',{id:addr,protocol:addr,source:addr,item:addr,product:addr,seller:addr,price:u})
export const OriginalPublicationBcs=PublicOriginalSlotBcs
const settled=bcs.struct('Settled',{listing:addr,item:addr,seller:addr,buyer:addr,gross:u,fee:u})
const cancelled=bcs.struct('Cancelled',{listing:addr,item:addr,seller:addr})
const same=(a:number[],b:number[])=>a.length===32&&b.length===32&&a.every((n,i)=>n===b[i])
function check(value:unknown,message:string):asserts value{if(!value)throw Error(message)}
export async function readOriginalListing(client:SuiGrpcClient,listingId:string){
  receiveId(listingId)
  const target=getBrowserNativeReceiveTarget(),reads=new EquipmentReadSet(client)
  const [info,auth,raw]=await Promise.all([client.ledgerService.getServiceInfo({}),readNativeSourceAuthority(client,target),
    client.ledgerService.getObject({objectId:listingId,readMask:{paths:['object_id','version','digest','owner','object_type','contents']}})])
  check(info.response.chainId===MAINNET_GENESIS_DIGEST,'Mainnet quote required.')
  const o=raw.response.object
  check(o?.objectType,'This listing is unavailable or already closed.')
  const orig=(name:string)=>nativeOrigin(auth.native,'original_slot_v1',name)
  const type=parseStructTag(o.objectType)
  check(type.typeParams.length===1,'Invalid original slot listing.')
  const coin=normalizeStructTag(type.typeParams[0])
  const l=decodeNativeBcs(OriginalListingBcs,reads.accept(o,listingId,orig('Listing')+'<'+coin+'>',3))
  check(l.id===listingId&&l.protocol===target.protocolConfigId&&BigInt(l.price)*250n/10000n>0n,'Original slot listing has an invalid price or protocol.')
  const [data,product,instance,config]=await Promise.all([
    reads.read(l.source,orig('DirectSlotPublicationV1'),4),reads.read(l.product,orig('Product'),3),
    reads.read(l.item,auth.rt('OwnedExternalItemV8'),1,listingId),
    reads.read(l.protocol,auth.origin('core','protocol_config_v8','ProtocolConfigV8'),3)])
  const pub=decodeNativeBcs(OriginalPublicationBcs,data),p=decodeNativeBcs(OriginalSlotProductBcs,product)
  const item=decodeNativeBcs(EquipmentExternalItemBcs,instance),protocol=decodeNativeBcs(EquipmentProtocolBcs,config)
  check(pub.id===l.source&&pub.protocol===l.protocol&&pub.authority.publication===l.source&&pub.authority.protocol===l.protocol&&
    p.id===l.product&&p.source===l.source&&p.protocol===l.protocol&&p.asset_sha256.length===32,'Listing does not match the original slot and product.')
  check(item.id===l.item&&item.version==='8'&&item.product_id===l.product&&item.holder===listingId&&item.transferable&&!item.equip_lock&&
    same(item.product_content_commitment,p.commitment)&&same(item.asset_content_commitment,p.asset_sha256),'Original instance or fixed Style differs.')
  check(protocol.id===l.protocol&&protocol.version==='8'&&protocol.core_original_package_id===target.coreOriginalPackageId&&
    protocol.core_callable_package_id===auth.coreMarkerId&&same(protocol.commitment,equipmentProtocolCommitment(protocol)),'Incorrect protocol identity.')
  let treasury:string|null=null
  if(protocol.enabled&&protocol.soul_market_fee_bps===250&&normalizeStructTag(protocol.payment_coin_type)===coin&&protocol.treasury_id){
    const value=decodeNativeBcs(EquipmentMarketProtocolTreasuryBcs,await reads.read(protocol.treasury_id,
      auth.origin('core','protocol_config_v8','ProtocolTreasuryV8')+'<'+coin+'>',3))
    check(value.id===protocol.treasury_id&&value.config_id===protocol.id&&value.version==='8','Incorrect settlement treasury.')
    treasury=value.id
  }
  await reads.verify()
  return {listing:l.id,item:l.item,seller:l.seller,price:l.price,coin,slot:l.source,slotKey:pub.key,soul:pub.soul,style:p.style,product:p.id,
    config:l.protocol,treasury,callable:target.soulidityCallablePackageId,enabled:target.marketWritesEnabled===true&&target.equipmentWritesEnabled===true,
    events:{settled:orig('Settled'),cancelled:orig('Cancelled')}}
}
export type OriginalQuote=Awaited<ReturnType<typeof readOriginalListing>>
export function originalListingTx(quote:OriginalQuote,actor:string,action:'purchase'|'cancel'){
  receiveId(actor);check(quote.enabled,'This release has trading turned off.')
  const tx=new Transaction()
  tx.setSender(actor)
  if(action==='cancel'){
    check(quote.seller===actor,'Only the seller can cancel.')
    tx.moveCall({target:quote.callable+'::original_slot_v1::cancel',typeArguments:[quote.coin],arguments:[tx.object(quote.listing),tx.object(quote.item)]})
  }else{
    check(quote.seller!==actor&&quote.treasury&&BigInt(quote.price)>0n,'This original listing cannot be purchased by this wallet.')
    const exact=tx.add(coinWithBalance({type:quote.coin,balance:BigInt(quote.price)}))
    tx.moveCall({target:quote.callable+'::original_slot_v1::purchase',typeArguments:[quote.coin],
      arguments:[tx.object(quote.listing),tx.object(quote.config),tx.object(quote.treasury),tx.object(quote.item),exact]})
  }
  return tx
}
export async function originalListingReceipt(client:SuiGrpcClient,digest:string,q:OriginalQuote,actor:string,action:'purchase'|'cancel'){
  const type=action==='purchase'?q.events.settled:q.events.cancelled
  const matches=(await nativeConfirmedEvents(client,digest)).filter(e=>e.sender===actor&&e.transaction_module==='original_slot_v1'&&
    !e.type_.typeParams.length&&e.type_.address+'::'+e.type_.module+'::'+e.type_.name===type)
  const found=matches.filter(e=>{
    if(action==='cancel'){const r=decodeNativeBcs(cancelled,Uint8Array.from(e.contents));return r.listing===q.listing&&r.item===q.item&&r.seller===actor&&q.seller===actor}
    const r=decodeNativeBcs(settled,Uint8Array.from(e.contents))
    return r.listing===q.listing&&r.item===q.item&&r.seller===q.seller&&r.buyer===actor&&r.gross===q.price&&BigInt(r.fee)===BigInt(q.price)*250n/10000n
  })
  check(found.length===1,'The original transaction has no matching equipment settlement.')
  return {digest,item:q.item,style:q.style,recipient:actor}
}
