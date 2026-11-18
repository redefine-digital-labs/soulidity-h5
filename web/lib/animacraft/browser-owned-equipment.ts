import type {SuiGrpcClient} from '@mysten/sui/grpc'
import {deriveDynamicFieldID,normalizeStructTag} from '@mysten/sui/utils'
import {profileReadStep} from '@soulidity/sdk'
import {EquipmentReadSet,EquipmentBaseItemBcs,EquipmentExternalItemBcs,EquipmentKeyBcs,EquipmentBindingFieldBcs,readNativeEquipment} from './native-equipment'
import {OriginalProductBcs,PublicOriginalSlotBcs} from '../soulidity/original-item-workshop'
import {equipmentBytesEqual} from './native-equipment-bytes'
import {EquipmentExternalProductBcs} from './native-equipment-source-bcs'
import {readNativeSourceAuthority} from './native-source-authority'
import {createNativeReceiveClient,decodeNativeBcs,readNativeReceiveTarget,receiveId} from './native-receive'
import {boundedNativeMarketClient} from './browser-native-market-read'
import {validEquipmentCursor} from './native-equipment-bytes'
import {getBrowserNativeEquipmentMarketConfig,type BrowserNativeEquipmentMarketConfig} from './browser-native-equipment-market-read'
import {readEquipmentMarketOperationSnapshot,type EquipmentMarketReadRequest} from './equipment-market-operation-snapshot'
import type {EquipmentMarketOperationSnapshot} from './equipment-market-operation-types'
import {MAINNET_GENESIS_DIGEST} from './mainnet-chain'

export interface OwnedEquipmentPage {
  owner:string;kind:'base'|'external';cursor:string|null;hasNextPage:boolean;
  rows:Array<{request:EquipmentMarketReadRequest;snapshot:EquipmentMarketOperationSnapshot}>;
  originalItems:Array<{itemId:string;productId:string;publication:string;slotKey:string;style:string}>
  notAuthorization:true
}
function check(value:unknown,message:string):asserts value{if(!value)throw new Error(`Wallet components: ${message}`)}

/** Wallet-wide discovery does not require a Soul or grant. Index rows supply IDs,
 * never custody authority. A failed page does not advance the caller's cursor. */
export async function readBrowserOwnedEquipmentPage(input:{owner:string;kind:'base'|'external';cursor?:string;signal?:AbortSignal},
  dependencies:{config?:()=>BrowserNativeEquipmentMarketConfig;client?:(signal:AbortSignal)=>SuiGrpcClient}={}):Promise<OwnedEquipmentPage>{
  const {signal:caller,...request}=input,{owner,kind,cursor}=structuredClone(request)
  receiveId(owner);check(kind==='base'||kind==='external','invalid instance kind')
  check(cursor===undefined||validEquipmentCursor(cursor),'invalid cursor')
  const config=structuredClone((dependencies.config??getBrowserNativeEquipmentMarketConfig)()),pin=config.target
  const target=readNativeReceiveTarget({NEXT_PUBLIC_SUI_NETWORK:'mainnet',NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID:pin.soulidityCallablePackageId,
    NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID:pin.soulidityOriginalPackageId,NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON:JSON.stringify(pin)})
  check(target.equipmentMarket&&target.runtime,'exact market and Runtime release required')
  const signal=AbortSignal.any([AbortSignal.timeout(120000),...(caller?[caller]:[])]);signal.throwIfAborted()
  const client=boundedNativeMarketClient((dependencies.client??createNativeReceiveClient)(signal),signal),reads=new EquipmentReadSet(client,true)
  const {response}=await profileReadStep(signal,()=>client.ledgerService.getServiceInfo({}))
  check(response.chainId===MAINNET_GENESIS_DIGEST,'mainnet identity required')
  const authority=await profileReadStep(signal,()=>readNativeSourceAuthority(client,target)),type=authority.rt(kind==='base'?'OwnedBaseItemV8':'OwnedExternalItemV8')
  const page=await profileReadStep(signal,()=>client.core.listOwnedObjects({owner,type,limit:20,cursor}))
  check(page.objects.length<=20&&typeof page.hasNextPage==='boolean','invalid inventory page')
  check(!page.hasNextPage||typeof page.cursor==='string'&&validEquipmentCursor(page.cursor)&&page.cursor!==cursor,'nonadvancing inventory cursor')
  const seen=new Set<string>()
  for(const row of page.objects){const id=receiveId(row.objectId)
    check(!seen.has(id),'duplicate inventory instance');seen.add(id)
    check(normalizeStructTag(row.type)===normalizeStructTag(type)&&row.owner.$kind==='AddressOwner'&&row.owner.AddressOwner===owner,'index owner or type mismatch')}
  const rows:OwnedEquipmentPage['rows']=[],originalItems:OwnedEquipmentPage['originalItems']=[]
  const originalType=(name:string)=>{
    const origin=authority.native.package?.typeOrigins.filter(row=>row.moduleName==='original_slot_v1'&&row.datatypeName===name)
    return origin?.length===1?receiveId(origin[0].packageId)+'::original_slot_v1::'+name:null
  }
  let position=0
  await Promise.all(Array.from({length:Math.min(4,page.objects.length)},async()=>{
    while(position<page.objects.length){
      signal.throwIfAborted();const index=position++,itemId=page.objects[index].objectId
      const bytes=await profileReadStep(signal,()=>reads.read(itemId,type,1,owner))
      const item=kind==='base'?decodeNativeBcs(EquipmentBaseItemBcs,bytes):decodeNativeBcs(EquipmentExternalItemBcs,bytes)
      check(item.id===itemId&&item.version==='8'&&item.holder===owner,'current instance identity mismatch')
      let rootId:string
      if('root_id' in item)rootId=item.root_id
      else {
        const productId=receiveId(item.product_id)
        const object=(await profileReadStep(signal,()=>client.ledgerService.getObject({objectId:productId,
          readMask:{paths:['object_id','version','digest','owner','object_type','contents']}}))).response.object
        const nativeProduct=originalType('Product')
        if(nativeProduct&&object?.objectType&&normalizeStructTag(object.objectType)===normalizeStructTag(nativeProduct)){
          const p=decodeNativeBcs(OriginalProductBcs,reads.accept(object,productId,nativeProduct,3)),specType=originalType('DirectSlotPublicationV1')
          check(specType&&p.id===productId&&p.protocol===target.protocolConfigId&&item.transferable&&!item.equip_lock&&
            p.commitment.length===32&&p.asset_sha256.length===32&&equipmentBytesEqual(Uint8Array.from(item.product_content_commitment),Uint8Array.from(p.commitment))&&
            equipmentBytesEqual(Uint8Array.from(item.asset_content_commitment),Uint8Array.from(p.asset_sha256)),'original Item/product mismatch')
          const pub=decodeNativeBcs(PublicOriginalSlotBcs,await reads.read(receiveId(p.source),specType,4))
          check(pub.id===p.source&&pub.authority.publication===p.source&&pub.protocol===p.protocol&&pub.authority.protocol===p.protocol,'original slot mismatch')
          originalItems[index]={itemId,productId,publication:pub.id,slotKey:pub.key,style:p.style}
          continue
        }
        rootId=decodeNativeBcs(EquipmentExternalProductBcs,reads.accept(object,productId,authority.rt('ExternalItemProductV8'),3)).root_id
      }
      receiveId(rootId)
      let equipmentScope:EquipmentMarketReadRequest['equipmentScope']
      if(item.equip_lock){
        const loadoutId=receiveId(item.equip_lock.loadout_id),keyType=authority.rt('SoulEquipmentKeyV8'),bindingType=authority.rt('SoulEquipmentBindingV8')
        const fieldId=deriveDynamicFieldID(loadoutId,keyType,EquipmentKeyBcs.serialize({dummy_field:false}).toBytes())
        const bindingBytes=await profileReadStep(signal,()=>reads.optional(fieldId,`0x2::dynamic_field::Field<${keyType},${bindingType}>`,2,loadoutId))
        // A plain Maker loadout is not a Soul binding. Keep it visible but locked.
        if(bindingBytes){const field=decodeNativeBcs(EquipmentBindingFieldBcs,bindingBytes),binding=field.value
          check(field.id===fieldId&&field.name.dummy_field===false&&binding.holder===owner&&binding.protocol_config_id===target.protocolConfigId,'equipment binding scope mismatch')
          const scope={soulId:receiveId(binding.soul_id),stateId:receiveId(binding.soul_state_id)}
          if(item.transferable)equipmentScope=scope
          else{
            // Display authentication is still required, but legitimate immutable
            // transfer restrictions are not a corrupt inventory page. Do not
            // construct a sale-removal plan for an instance that cannot sell.
            const bound=await profileReadStep(signal,()=>readNativeEquipment(client,target,scope,reads))
            check(bound.owner===owner&&bound.equipment?.loadout.id===loadoutId
              &&bound.equipment.instances.some(row=>row.kind===kind&&row.item.id===itemId),'nontransferable equipment binding mismatch')
          }
        }
      }
      const selected:EquipmentMarketReadRequest={actor:owner,rootId,itemId,kind,...(equipmentScope?{equipmentScope}:{})}
      // This proves product/root commitments, entitlement and the lock's reverse
      // Soul pointer/epoch/selection before offering its explicit removal scope.
      const snapshot=await profileReadStep(signal,()=>readEquipmentMarketOperationSnapshot(client,target,selected,signal,reads))
      rows[index]={request:selected,snapshot}
    }
  }))
  await profileReadStep(signal,()=>reads.verify());signal.throwIfAborted()
  return {owner,kind,rows:rows.filter(Boolean),cursor:page.hasNextPage?page.cursor!:null,hasNextPage:page.hasNextPage,originalItems:originalItems.filter(Boolean),notAuthorization:true}
}
