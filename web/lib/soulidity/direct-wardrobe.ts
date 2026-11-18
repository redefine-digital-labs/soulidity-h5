import {bcs} from '@mysten/sui/bcs'
import {deriveDynamicFieldID} from '@mysten/sui/utils'
import type {SuiGrpcClient} from '@mysten/sui/grpc'
import {DirectWardrobeManifestBcs,type DirectManifest} from '@soulidity/sdk'
import {EquipmentReadSet,EquipmentExternalItemBcs} from '../animacraft/native-equipment'
import {decodeNativeBcs,receiveId} from '../animacraft/native-receive'
import {MAINNET_GENESIS_DIGEST} from '../animacraft/mainnet-chain'

const field=bcs.struct('Field',{id:bcs.Address,name:bcs.bool(),value:DirectWardrobeManifestBcs})
export async function readDirectWardrobe(client:SuiGrpcClient,scope:{soul:string;state:string;original:string;listing?:string|null}) {
  const callable=receiveId(process.env.NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID)
  const [service,bundle]=await Promise.all([client.ledgerService.getServiceInfo({}),client.ledgerService.getObject({objectId:callable,
    readMask:{paths:['object_id','digest','version','owner','package']}})])
  const object=bundle.response.object,pkg=object?.package
  if(service.response.chainId!==MAINNET_GENESIS_DIGEST || !pkg || pkg.originalId!==scope.original || pkg.storageId!==callable || object?.owner?.kind!==4 || object.version!==pkg.version) throw Error('The configured package does not match this Soul’s network and original package.')
  if(!pkg.modules.some(m=>m.name==='direct_wardrobe_v1'))return {supported:false as const,manifest:null}
  const origin=(module:string,name:string)=>{
    const rows=pkg.typeOrigins.filter(t=>t.moduleName===module&&t.datatypeName===name)
    if(rows.length!==1)throw Error('Wardrobe type origins are incomplete.')
    return receiveId(rows[0].packageId)+'::'+module+'::'+name
  }
  const parent=scope.listing||scope.state
  const key=scope.listing?origin('market','DirectWardrobeSaleKeyV1'):origin('direct_wardrobe_v1','DirectWardrobeKeyV1')
  const id=deriveDynamicFieldID(parent,key,new Uint8Array([0]))
  const reads=new EquipmentReadSet(client)
  const raw=await reads.optional(id,`0x2::dynamic_field::Field<${key},${origin('direct_wardrobe_v1','ManifestV1')}>`,2,parent)
  const result=raw ? decodeNativeBcs(field,raw) : null
  if(result && (result.id!==id||result.name||result.value.state!==scope.state||result.value.soul!==scope.soul))throw Error('Wardrobe manifest does not match this Soul and State.')
  await reads.verify()
  return {supported:true as const,callable,manifest:result?.value??null}
}

import {normalizeStructTag,parseStructTag,toBase58} from '@mysten/sui/utils'
import {getBrowserNativeReceiveTarget} from '../animacraft/browser-native-config'
import {readNativeSourceAuthority} from '../animacraft/native-source-authority'
import {EquipmentDefinitionsBcs,EquipmentMakerBcs,EquipmentProfileBcs,EquipmentExternalProductBcs,EquipmentExternalAdmissionBcs,EquipmentPackRegistryBcs} from '../animacraft/native-equipment-source-bcs'


export async function directPublishedSlots(client:SuiGrpcClient,rootId:string) {
  receiveId(rootId)
  const authority=await readNativeSourceAuthority(client,getBrowserNativeReceiveTarget()),reads=new EquipmentReadSet(client)
  const first=(await client.ledgerService.getObject({objectId:rootId,readMask:{paths:['object_id','version','digest','owner','object_type','contents']}})).response.object
  if(!first?.objectType) throw Error('Published Maker unavailable.')
  const tag=parseStructTag(first.objectType)
  if(tag.typeParams.length!==1)throw Error('Choose a published Maker root.')
  const coinType=normalizeStructTag(tag.typeParams[0])
  const root=decodeNativeBcs(EquipmentMakerBcs,reads.accept(first,rootId,authority.rootType+'<'+coinType+'>',3))
  const ids=root.publication.registry_ids
  if(root.id!==rootId||root.lifecycle!==1||!ids)throw Error('This Maker release is not open.')
  const defs=decodeNativeBcs(EquipmentDefinitionsBcs,await reads.read(ids.runtime_definition_registry_id,authority.rt('RuntimeDefinitionRegistryV8'),3))
  if(!defs.sealed||defs.root_id!==root.id||defs.root_version!==root.maker_version||defs.profile_keys.length>500)throw Error('Invalid Maker slot definitions.')
  const pk=bcs.struct('PartProfileKeyV8',{part_key:bcs.string()}),k=authority.rt('PartProfileKeyV8')
  const ft=bcs.struct('Field',{id:bcs.Address,name:pk,value:EquipmentProfileBcs})
  const slots=[]
  for(let start=0;start<defs.profile_keys.length;start+=8){
    const batch=await Promise.all(defs.profile_keys.slice(start,start+8).map(async part=>{
      const id=deriveDynamicFieldID(defs.profiles.id,k,pk.serialize({part_key:part}).toBytes())
      const f=decodeNativeBcs(ft,await reads.read(id,`0x2::dynamic_field::Field<${k},${authority.rt('PartProfileV8')}>`,2,defs.profiles.id))
      if(f.id!==id||f.name.part_key!==part||f.value.part_key!==part)throw Error('Invalid slot profile.')
      return f.value
    }))
    slots.push(...batch.filter(p=>p.wardrobe_mode===1 && [2,3].includes(p.behavior)))
  }
  await reads.verify()
  return {root:rootId,version:root.maker_version,definitions:defs.id,registry:ids.pack_registry_id,coinType,slots}
}

const rawBytes=bcs.vector(bcs.u8())
export const OriginalSlotProductBcs=bcs.struct('Product',{id:bcs.Address,source:bcs.Address,protocol:bcs.Address,author:bcs.Address,
  style:bcs.string(),asset_blob:bcs.string(),asset_sha256:rawBytes,commitment:rawBytes,cap:bcs.u64(),issued:bcs.u64()})
const equalHash=(a:number[],b:number[])=>a.length===32&&b.length===32&&a.every((n,i)=>n===b[i])
export function nativeOrigin(pkg:Awaited<ReturnType<typeof readNativeSourceAuthority>>['native'],module:string,name:string){
  const origins=pkg.package?.typeOrigins.filter(t=>t.moduleName===module&&t.datatypeName===name)
  if(origins?.length!==1)throw Error('Missing original slot release type.')
  return receiveId(origins[0].packageId)+'::'+module+'::'+name
}
export async function directWalletItems(client:SuiGrpcClient,owner:string,slot:DirectManifest['slots'][number],cursor?:string,signal?:AbortSignal){
  const target=getBrowserNativeReceiveTarget(),authority=await readNativeSourceAuthority(client,target),reads=new EquipmentReadSet(client)
  const type=authority.rt('OwnedExternalItemV8'),page=await client.core.listOwnedObjects({owner,type,limit:20,cursor})
  if(page.objects.length>20||page.hasNextPage&&(!page.cursor||page.cursor===cursor))throw Error('Invalid wallet page.')
  const choices=await Promise.all(page.objects.map(async indexed=>{
    signal?.throwIfAborted()
    const id=receiveId(indexed.objectId),item=decodeNativeBcs(EquipmentExternalItemBcs,await reads.read(id,type,1,owner))
    if(item.id!==id||!item.transferable||item.holder!==owner||item.equip_lock||item.version!=='8')return null
    const productId=receiveId(item.product_id)
    const object=(await client.ledgerService.getObject({objectId:productId,readMask:{paths:['object_id','owner','version','digest','object_type','contents']}})).response.object
    if(!object?.objectType)throw Error('The Item product is unavailable.')
    const originalSource=slot.publication??slot.adopted_original
    if(originalSource){
      const expected=nativeOrigin(authority.native,'original_slot_v1','Product')
      if(normalizeStructTag(object.objectType)!==normalizeStructTag(expected))return null
      const p=decodeNativeBcs(OriginalSlotProductBcs,reads.accept(object,productId,expected,3))
      if(p.id!==productId||p.protocol!==target.protocolConfigId||p.source!==originalSource||!equalHash(item.asset_content_commitment,p.asset_sha256)||!equalHash(item.product_content_commitment,p.commitment))return null
      return {id,product:productId,style:p.style}
    }
    if(!slot.adopted||normalizeStructTag(object.objectType)!==normalizeStructTag(authority.rt('ExternalItemProductV8')))return null
    const verified=await directProductPart(client,productId,slot.adopted)
    if(!verified||!equalHash(verified.asset_content_commitment,item.asset_content_commitment)||!equalHash(verified.content_commitment,item.product_content_commitment))return null
    return {id,product:productId,style:verified.style_key}
  }))
  await reads.verify()
  return {choices:choices.filter(v=>v!==null),cursor:page.cursor,hasNextPage:page.hasNextPage}
}
export async function directProductPart(client:SuiGrpcClient,productId:string,spec:NonNullable<DirectManifest['slots'][number]['adopted']>){
  const authority=await readNativeSourceAuthority(client,getBrowserNativeReceiveTarget()),reads=new EquipmentReadSet(client)
  const product=decodeNativeBcs(EquipmentExternalProductBcs,await reads.read(productId,authority.rt('ExternalItemProductV8'),3))
  const packs=decodeNativeBcs(EquipmentPackRegistryBcs,await reads.read(spec.registry,authority.rt('PackRegistryV8'),3))
  const parent=packs.external_admissions.id, id=deriveDynamicFieldID(parent,'0x2::object::ID',bcs.Address.serialize(productId).toBytes())
  const raw=await reads.optional(id,`0x2::dynamic_field::Field<0x2::object::ID,${authority.rt('ExternalAdmissionRecordV8')}>`,2,parent)
  const value=raw&&decodeNativeBcs(bcs.struct('Field',{id:bcs.Address,name:bcs.Address,value:EquipmentExternalAdmissionBcs}),raw)
  const eq=(a:number[],b:number[])=>a.length===32&&b.length===32&&a.every((x,i)=>x===b[i])
  await reads.verify()
  if(!product.transferable || product.root_id!==spec.root || product.root_version!==spec.version || !eq(product.root_content_commitment,spec.content)
    || product.part_key!==spec.part || !value || value.id!==id ||value.name!==productId || value.value.product_id!==productId || value.value.admission_state!==0 || !eq(value.value.product_content_commitment,product.content_commitment)) return null
  return product
}

import {blake2b} from '@noble/hashes/blake2.js'
const event=bcs.struct('Event',{package_id:bcs.Address,transaction_module:bcs.string(),sender:bcs.Address,type_:bcs.StructTag,contents:bcs.vector(bcs.u8())})
const eventsBcs=bcs.struct('TransactionEvents',{data:bcs.vector(event)})
const receipt=bcs.struct('DirectWardrobeDeliveredV1',{listing:bcs.Address,seller:bcs.Address,buyer:bcs.Address,contents:DirectWardrobeManifestBcs})
export async function nativeConfirmedEvents(client:SuiGrpcClient,digest:string){
  if(!/^[1-9A-HJ-NP-Za-km-z]{42,45}$/.test(digest))throw Error('Invalid transaction digest.')
  const info=await client.ledgerService.getServiceInfo({})
  if(info.response.chainId!==MAINNET_GENESIS_DIGEST)throw Error('Mainnet receipt required.')
  const tx=(await client.ledgerService.getTransaction({digest,readMask:{paths:['digest','checkpoint','effects.bcs','events']}})).response.transaction
  if(!tx?.effects?.bcs?.value||tx.digest!==digest||tx.checkpoint===undefined)throw Error('Original transaction is pending or unavailable.')
  const effects=decodeNativeBcs(bcs.TransactionEffects,tx.effects.bcs.value)
  const result=effects.V2??effects.V1
  if(!result||result.transactionDigest!==digest||result.status.$kind!=='Success')throw Error('Original transaction did not succeed.')
  if(!result.eventsDigest)return []
  const bytes=tx.events?.bcs?.value
  if(!bytes)throw Error('Missing output events.')
  const hash=toBase58(blake2b(new Uint8Array([...new TextEncoder().encode('TransactionEvents::'),...bytes]),{dkLen:32}))
  if(result.eventsDigest!==hash||tx.events?.digest!==hash)throw Error('Historical event digest mismatch.')
  return decodeNativeBcs(eventsBcs,bytes).data
}
export async function directSaleReceipt(client:SuiGrpcClient,input:{digest:string;original:string;soul:string;state:string}){
  const matches=[]
  for(const e of await nativeConfirmedEvents(client,input.digest)){
    if(e.transaction_module!=='market'||e.type_.module!=='market'||e.type_.name!=='DirectWardrobeDeliveredV1'||e.type_.typeParams.length)continue
    const origin=(await client.ledgerService.getObject({objectId:e.package_id,readMask:{paths:['owner','package']}})).response.object
    const origins=origin?.package?.typeOrigins.filter(t=>t.moduleName==='market'&&t.datatypeName==='DirectWardrobeDeliveredV1')
    if(origin?.owner?.kind!==4||origin.package?.storageId!==e.package_id||origin.package?.originalId!==input.original||origins?.length!==1||origins[0].packageId!==e.type_.address)continue
    const value=decodeNativeBcs(receipt,Uint8Array.from(e.contents))
    if(value.contents.soul===input.soul && value.contents.state===input.state && value.buyer===e.sender)matches.push(value)
  }
  if(matches.length>1)throw Error('Ambiguous original sale receipt.')
  return matches[0]??null
}
