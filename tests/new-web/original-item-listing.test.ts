import {beforeEach,expect,it,vi} from 'vitest'
import {bcs} from '@mysten/sui/bcs'
import {blake2b} from '@noble/hashes/blake2.js'
import {normalizeStructTag,toBase58} from '@mysten/sui/utils'
import {EquipmentExternalItemBcs} from '../../web/lib/animacraft/native-equipment'
import {EquipmentMarketProtocolTreasuryBcs} from '../../web/lib/animacraft/native-equipment-market-bcs'
import {EquipmentProtocolBcs} from '../../web/lib/animacraft/native-equipment-source-bcs'
import {equipmentProtocolCommitment} from '../../web/lib/animacraft/native-equipment-source'
import {MAINNET_GENESIS_DIGEST} from '../../web/lib/animacraft/mainnet-chain'
import {OriginalSlotProductBcs} from '../../web/lib/soulidity/direct-wardrobe'
import {OriginalListingBcs,OriginalPublicationBcs,readOriginalListing,originalListingTx,originalListingReceipt} from '../../web/lib/soulidity/original-item-listing'

const id=(n:number)=>'0x'+n.toString(16).padStart(64,'0'),native=id(10),core=id(11),runtime=id(12)
const coin=normalizeStructTag('0x2::sui::SUI'),nativeType=(n:string)=>native+'::original_slot_v1::'+n
const target={coreOriginalPackageId:core,protocolConfigId:id(1),soulidityCallablePackageId:native,marketWritesEnabled:true,equipmentWritesEnabled:true}
vi.mock('../../web/lib/animacraft/browser-native-config',()=>({getBrowserNativeReceiveTarget:()=>target}))
vi.mock('../../web/lib/animacraft/native-source-authority',()=>({readNativeSourceAuthority:async()=>({
  native:{package:{typeOrigins:['DirectSlotPublicationV1','Product','Listing','Settled','Cancelled'].map(datatypeName=>({moduleName:'original_slot_v1',datatypeName,packageId:native}))}},
  origin:(_:string,m:string,t:string)=>core+'::'+m+'::'+t,rt:(n:string)=>runtime+'::runtime_v8::'+n,coreMarkerId:core,
})}))
const hash=Array(32).fill(7),hash2=Array(32).fill(8)
const raw=new Map<string,any>()
const client={ledgerService:{getServiceInfo:async()=>({response:{chainId:MAINNET_GENESIS_DIGEST}}),getObject:async({objectId}:{objectId:string})=>({response:{object:raw.get(objectId)}})}} as any
function add(n:number,type:string,kind:number,contents:Uint8Array,owner?:string){raw.set(id(n),{objectId:id(n),version:1n,digest:'digest'+n,
  objectType:type,owner:{kind,address:owner},contents:{value:contents}})}
const item={id:id(2),version:'8',product_id:id(3),product_content_commitment:hash,asset_content_commitment:hash2,holder:id(5),ownership_epoch:'2',transferable:true,equip_lock:null}
const protocol={id:id(1),version:'8',core_original_package_id:core,core_callable_package_id:core,revision:'2',treasury_id:id(6),payment_coin_type:coin,
  primary_content_fee_bps:250,fixed_complete_fee_atomic:'2',maker_market_fee_bps:250,soul_market_fee_bps:250,enabled:true,commitment:hash}
function cfg(enabled:boolean){const p={...protocol,enabled};p.commitment=equipmentProtocolCommitment(p);add(1,core+'::protocol_config_v8::ProtocolConfigV8',3,EquipmentProtocolBcs.serialize(p).toBytes())}
beforeEach(()=>{
  raw.clear();cfg(true)
  add(2,runtime+'::runtime_v8::OwnedExternalItemV8',1,EquipmentExternalItemBcs.serialize(item).toBytes(),id(5))
  add(3,nativeType('Product'),3,OriginalSlotProductBcs.serialize({id:id(3),source:id(4),protocol:id(1),author:id(30),style:'Amber',asset_blob:'walrus',asset_sha256:hash2,commitment:hash,cap:100,issued:1}).toBytes())
  add(4,nativeType('DirectSlotPublicationV1'),4,OriginalPublicationBcs.serialize({id:id(4),authority:{protocol:id(1),publication:id(4)},protocol:id(1),soul:id(20),state:id(21),publisher:id(22),epoch:'1',key:'Hat',capacity:'2',required:true,width:512,height:512,reference_blob:'walrus',reference_sha256:hash}).toBytes())
  add(5,nativeType('Listing')+'<'+coin+'>',3,OriginalListingBcs.serialize({id:id(5),protocol:id(1),source:id(4),item:id(2),product:id(3),seller:id(30),price:1000}).toBytes())
  add(6,core+'::protocol_config_v8::ProtocolTreasuryV8<'+coin+'>',3,EquipmentMarketProtocolTreasuryBcs.serialize({id:id(6),version:8,config_id:id(1),revenue:{value:0},total_collected:0,total_withdrawn:0}).toBytes())
})
it('quotes exactly the immutable Item and builds its exact-price purchase with the original Receiving input',async()=>{
  const q=await readOriginalListing(client,id(5));expect(q).toMatchObject({price:'1000',item:id(2),style:'Amber',slotKey:'Hat',soul:id(20),treasury:id(6)})
  const d=originalListingTx(q,id(31),'purchase').getData()
  expect(d.commands[0].$Intent?.data.balance).toEqual(1000n)
  expect(d.commands[1].MoveCall).toMatchObject({module:'original_slot_v1',function:'purchase',typeArguments:[coin]})
  expect(d.inputs.filter(x=>x.UnresolvedObject).map(x=>x.UnresolvedObject?.objectId)).toEqual([id(5),id(1),id(6),id(2)])
})
it('permits seller cancellation even with settlement off and forbids buying one’s own Item',async()=>{
  cfg(false);const q=await readOriginalListing(client,id(5));expect(q.treasury).toBeNull()
  expect(originalListingTx(q,id(30),'cancel').getData().commands[0].MoveCall?.arguments).toHaveLength(2)
  expect(()=>originalListingTx(q,id(31),'cancel')).toThrow(/seller/)
  expect(()=>originalListingTx(q,id(30),'purchase')).toThrow(/cannot be purchased/)
})
it('rejects a listing holding another design or a wallet-held instance',async()=>{
  const rawItem=raw.get(id(2));rawItem.contents.value=EquipmentExternalItemBcs.serialize({...item,asset_content_commitment:hash}).toBytes()
  await expect(readOriginalListing(client,id(5))).rejects.toThrow(/fixed Style/)
  rawItem.owner.address=id(30);await expect(readOriginalListing(client,id(5))).rejects.toThrow(/custody/)
})
it('does not use an unrelated treasury or accept a disabled release for purchase',async()=>{
  raw.get(id(6)).contents.value=EquipmentMarketProtocolTreasuryBcs.serialize({id:id(6),version:8,config_id:id(99),revenue:{value:0},total_collected:0,total_withdrawn:0}).toBytes()
  await expect(readOriginalListing(client,id(5))).rejects.toThrow(/settlement treasury/)
})
it('reopens exact original settlement events even if the instance has subsequently moved',async()=>{
  const q=await readOriginalListing(client,id(5)),buyer=id(31),digest=toBase58(new Uint8Array(32).fill(8))
  const a=bcs.Address,e=bcs.struct('Settled',{listing:a,item:a,seller:a,buyer:a,gross:bcs.u64(),fee:bcs.u64()})
  const bytes=bcs.struct('Events',{data:bcs.vector(bcs.struct('Event',{package_id:a,transaction_module:bcs.string(),sender:a,type_:bcs.StructTag,contents:bcs.vector(bcs.u8())}))})
    .serialize({data:[{package_id:native,transaction_module:'original_slot_v1',sender:buyer,type_:{address:native,module:'original_slot_v1',name:'Settled',typeParams:[]},
      contents:[...e.serialize({listing:q.listing,item:q.item,seller:q.seller,buyer,gross:q.price,fee:25}).toBytes()]}]}).toBytes()
  const h=toBase58(blake2b(new Uint8Array([...new TextEncoder().encode('TransactionEvents::'),...bytes]),{dkLen:32}))
  const effects=bcs.TransactionEffects.serialize({V2:{status:{Success:true},executedEpoch:9,gasUsed:{computationCost:1,storageCost:0,storageRebate:0,nonRefundableStorageFee:0},
    transactionDigest:digest,gasObjectIndex:null,eventsDigest:h,dependencies:[],lamportVersion:3,changedObjects:[],unchangedConsensusObjects:[],auxDataDigest:null}}).toBytes()
  const transaction={digest,checkpoint:3n,effects:{bcs:{value:effects}},events:{digest:h,bcs:{value:bytes}}}
  client.ledgerService.getTransaction=async()=>({response:{transaction}})
  raw.clear()
  await expect(originalListingReceipt(client,digest,q,buyer,'purchase')).resolves.toMatchObject({item:q.item,style:'Amber',recipient:buyer})
  await expect(originalListingReceipt(client,digest,{...q,price:'800'},buyer,'purchase')).rejects.toThrow(/no matching/)
  transaction.events.digest=digest
  await expect(originalListingReceipt(client,digest,q,buyer,'purchase')).rejects.toThrow(/digest mismatch/)
})
