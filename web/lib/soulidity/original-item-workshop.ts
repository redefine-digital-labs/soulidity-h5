import {bcs} from '@mysten/sui/bcs'
import {Transaction} from '@mysten/sui/transactions'
import type {SuiGrpcClient} from '@mysten/sui/grpc'
import {normalizeStructTag} from '@mysten/sui/utils'
import {EquipmentReadSet, EquipmentExternalItemBcs} from '../animacraft/native-equipment'
import {EquipmentProtocolBcs} from '../animacraft/native-equipment-source-bcs'
import {equipmentProtocolCommitment} from '../animacraft/native-equipment-source'
import {getBrowserNativeReceiveTarget} from '../animacraft/browser-native-config'
import {decodeNativeBcs,receiveId} from '../animacraft/native-receive'
import {readNativeSourceAuthority} from '../animacraft/native-source-authority'
import {MAINNET_GENESIS_DIGEST} from '../animacraft/mainnet-chain'

const A=bcs.Address, S=bcs.string(), U=bcs.u64(), V=bcs.vector(bcs.u8())
export const PublicOriginalSlotBcs=bcs.struct('DirectSlotPublicationV1',{
  id:A, authority:bcs.struct('OriginalSlotAuthorityV1',{protocol:A,publication:A}),
  protocol:A,soul:A,state:A,publisher:A,epoch:U,key:S,capacity:U,required:bcs.bool(),
  width:bcs.u32(),height:bcs.u32(),reference_blob:S,reference_sha256:V,
})
export const OriginalProductBcs=bcs.struct('Product',{id:A,source:A,protocol:A,author:A,style:S,asset_blob:S,asset_sha256:V,commitment:V,cap:U,issued:U})

function verify(condition:unknown,message:string):asserts condition { if(!condition)throw Error(message) }
export const u64=(text:string)=>/^(0|[1-9][0-9]{0,19})$/.test(text)&&BigInt(text)<=18446744073709551615n
const equal=(a:ArrayLike<number>,b:ArrayLike<number>)=>a.length===b.length&&Array.from(a).every((v,i)=>v===b[i])

export async function originalWorkshopScope(client:SuiGrpcClient) {
  const pin=getBrowserNativeReceiveTarget()
  const [chain,authority]=await Promise.all([client.ledgerService.getServiceInfo({}),readNativeSourceAuthority(client,pin)])
  verify(chain.response.chainId===MAINNET_GENESIS_DIGEST,'The connected chain does not match the release.')
  const pkg=authority.native.package!
  verify(pkg.modules.some(m=>m.name==='original_slot_v1'),'Independent OC slots are not available in this deployment.')
  function type(name:string){
    const rows=pkg.typeOrigins.filter(t=>t.moduleName==='original_slot_v1'&&t.datatypeName===name)
    verify(rows.length===1,'Missing original slot type origin.')
    return receiveId(rows[0].packageId)+'::original_slot_v1::'+name
  }
  const reads=new EquipmentReadSet(client)
  const protocol=decodeNativeBcs(EquipmentProtocolBcs,await reads.read(pin.protocolConfigId,authority.origin('core','protocol_config_v8','ProtocolConfigV8'),3))
  verify(protocol.id===pin.protocolConfigId&&protocol.enabled&&protocol.soul_market_fee_bps===250&&equal(protocol.commitment,equipmentProtocolCommitment(protocol)),'Protocol configuration changed.')
  await reads.verify()
  return {callable:pin.soulidityCallablePackageId,protocol:pin.protocolConfigId,coin:normalizeStructTag(protocol.payment_coin_type),
    enabled:pin.equipmentWritesEnabled===true,market:pin.marketWritesEnabled===true,
    slot:type('DirectSlotPublicationV1'),product:type('Product'),listing:type('Listing'),item:authority.rt('OwnedExternalItemV8')}
}
type Scope=Awaited<ReturnType<typeof originalWorkshopScope>>
export async function readOriginalSlot(client:SuiGrpcClient,scope:Scope,id:string){
  const reads=new EquipmentReadSet(client)
  const slot=decodeNativeBcs(PublicOriginalSlotBcs,await reads.read(receiveId(id),scope.slot,4))
  verify(slot.id===id&&slot.protocol===scope.protocol&&slot.authority.protocol===slot.protocol&&slot.authority.publication===id
    &&slot.width>0&&slot.height>0&&slot.reference_sha256.length===32,'The public slot does not match its publication.')
  await reads.verify()
  return slot
}
export async function readOriginalProduct(client:SuiGrpcClient,scope:Scope,id:string,slot:string){
  const reads=new EquipmentReadSet(client)
  const p=decodeNativeBcs(OriginalProductBcs,await reads.read(receiveId(id),scope.product,3))
  verify(p.id===id&&p.protocol===scope.protocol&&p.source===slot&&p.asset_sha256.length===32,'This design belongs to another slot.')
  await reads.verify()
  return p
}
export async function verifyOriginalWalletItem(client:SuiGrpcClient,scope:Scope,item:string,owner:string,product:Awaited<ReturnType<typeof readOriginalProduct>>){
  const reads=new EquipmentReadSet(client)
  const row=decodeNativeBcs(EquipmentExternalItemBcs,await reads.read(receiveId(item),scope.item,1,owner))
  verify(row.id===item&&row.holder===owner&&row.product_id===product.id&&row.transferable&&!row.equip_lock
    &&equal(row.product_content_commitment,product.commitment)&&equal(row.asset_content_commitment,product.asset_sha256),'Choose a matching fixed Style in your wallet.')
  await reads.verify()
}
export type WorkshopAction=
  |{kind:'create';slot:string;style:string;blob:string;sha:number[];width:number;height:number;cap:string}
  |{kind:'issue';slot:string;product:string;recipient:string}
  |{kind:'list';product:string;item:string;price:string}
export function originalWorkshopTransaction(scope:Scope,actor:string,action:WorkshopAction){
  verify(scope.enabled,'Equipment writes are disabled for this release.')
  const tx=new Transaction();tx.setSender(receiveId(actor))
  const obj=(value:string)=>tx.object(receiveId(value))
  const target=(fn:string)=>scope.callable+'::original_slot_v1::'+fn
  if(action.kind==='create'){
    verify(action.style.trim()===action.style&&action.style.length>0&&new TextEncoder().encode(action.style).length<=128
      &&u64(action.cap)&&/^[a-zA-Z0-9_-]{43}$/.test(action.blob)&&action.sha.length===32
      &&action.width>0&&action.height>0,'Check the fixed Style and edition details.')
    tx.moveCall({target:target('create_product'),arguments:[obj(action.slot),obj(scope.protocol),tx.pure.string(action.style),tx.pure.string(action.blob),
      tx.pure.vector('u8',action.sha),tx.pure.u32(action.width),tx.pure.u32(action.height),tx.pure.u64(action.cap)]})
  } else if(action.kind==='issue'){
    tx.moveCall({target:target('issue'),arguments:[obj(action.product),obj(action.slot),obj(scope.protocol),tx.pure.address(receiveId(action.recipient))]})
  } else {
    verify(scope.market&&u64(action.price)&&BigInt(action.price)>=40n,'Review a valid price and active market release.')
    tx.moveCall({target:target('list'),typeArguments:[scope.coin],arguments:[obj(action.product),obj(action.item),obj(scope.protocol),tx.pure.u64(action.price)]})
  }
  return tx
}
export function createdWorkshopObject(result:Record<string,unknown>,type:string){
  const rows=Array.isArray(result.objectChanges)?result.objectChanges.filter(r=>r.type==='created'&&r.objectType&&normalizeStructTag(r.objectType)===normalizeStructTag(type)):[]
  verify(rows.length===1,'The transaction was submitted. Read its receipt before starting another operation.')
  return receiveId(rows[0].objectId)
}
