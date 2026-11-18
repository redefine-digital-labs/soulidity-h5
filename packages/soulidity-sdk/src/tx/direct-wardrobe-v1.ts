import {bcs} from '@mysten/sui/bcs'
import {Transaction,type TransactionArgument} from '@mysten/sui/transactions'

const address=bcs.Address,string=bcs.string(),bytes=bcs.vector(bcs.u8()),u64=bcs.u64()
export const DirectSlotSpecBcs=bcs.struct('PublicSlotSpecV1',{root:address,version:u64,content:bytes,registry:address,definitions:address,part:string,profile:bytes,capacity:u64})
export const DirectWardrobeManifestBcs=bcs.struct('ManifestV1',{
  soul:address,state:address,revision:u64,original_layers:bytes,
  slots:bcs.vector(bcs.struct('LocalSlotV1',{key:string,reference:bytes,capacity:u64,required:bcs.bool(),original:bcs.option(bytes),adopted:bcs.option(DirectSlotSpecBcs),publication:bcs.option(address),adopted_original:bcs.option(address)})),
  items:bcs.vector(bcs.struct('ItemV1',{id:address,product:address,slot:string,style:string,asset:bytes,worn:bcs.option(u64)})),
})
export type DirectManifest=ReturnType<typeof DirectWardrobeManifestBcs.parse>
type NewSlot={key:string;reference:number[];capacity:number;defaultAsset?:number[]}
export type DirectWardrobeAction =
  | ({kind:'enable';layers:number[];kiosk:string;cap:string}&NewSlot)
  | ({kind:'add_slot'}&NewSlot)
  | {kind:'publish_original_slot';key:string;config:string;width:number;height:number;blob:string;reference:number[]}
  | {kind:'deposit_original';item:string;key:string;product:string}
  | {kind:'wear_original';item:string;position:number;product:string}
  | {kind:'adopt_original';key:string;publication:string;width:number;height:number}
  | {kind:'adopt';key:string;root:string;definitions:string;registry:string;part:string;coinType:string}
  | {kind:'deposit';key:string;registry:string;product:string;item:string}
  | {kind:'wear';item:string;position:number;registry:string;product:string}
  | {kind:'unequip'|'withdraw';item:string}

export function directWardrobeTransaction(scope:{callable:string;state:string;epoch:string;revision:string},action:DirectWardrobeAction) {
  const tx=new Transaction(), p=tx.pure
  const object=(input:string)=>{if(!/^0x[0-9a-f]{64}$/.test(input)||/^0x0+$/.test(input))throw Error('Invalid chain object ID');return tx.object(input)}
  const hash=(value:number[])=>{if(value.length!==32||value.some(n=>!Number.isInteger(n)||n<0||n>255))throw Error('Expected a SHA-256 commitment');return p.vector('u8',value)}
  const key=(value:string)=>{if(!value.trim()||new TextEncoder().encode(value).length>128)throw Error('Slot key must be 1–128 UTF-8 bytes');return p.string(value)}
  if(!/^0x[0-9a-f]{64}$/.test(scope.callable)||/^0x0+$/.test(scope.callable)) throw Error('Invalid callable package')
  let call:string=action.kind
  const args:TransactionArgument[]=[object(scope.state)]
  switch(action.kind){
    case 'enable':
    case 'add_slot':
      if(!Number.isInteger(action.capacity)||action.capacity<1||action.capacity>3)throw Error('Choose one to three positions')
      if(action.kind==='enable') args.push(object(action.kiosk),object(action.cap),hash(action.layers))
      args.push(key(action.key),hash(action.reference),p.u64(action.capacity))
      if(action.defaultAsset){
        call=action.kind==='enable'?'enable_with_required_default':'add_required_slot'
        args.push(hash(action.defaultAsset))
      }
      break
    case 'publish_original_slot':
      if(!Number.isInteger(action.width)||!Number.isInteger(action.height)||action.width<1||action.height<1||!action.blob.trim())throw Error('Public reference required')
      args.push(object(action.config),key(action.key),p.u32(action.width),p.u32(action.height),p.string(action.blob),hash(action.reference),p.bool(true));break
    case 'deposit_original':args.push(key(action.key),object(action.product),object(action.item));break
    case 'wear_original':
      if(!Number.isInteger(action.position)||action.position<0||action.position>2)throw Error('Invalid position')
      args.push(p.id(action.item),p.u64(action.position),object(action.product));break
    case 'adopt_original':
      if(!Number.isInteger(action.width)||!Number.isInteger(action.height)||action.width<1||action.height<1)throw Error('Measured local PNG dimensions required')
      args.push(key(action.key),object(action.publication),p.id(action.publication),p.u32(action.width),p.u32(action.height));break
    case 'adopt': args.push(key(action.key),object(action.root),object(action.definitions),object(action.registry),key(action.part));break
    case 'deposit': args.push(key(action.key),object(action.registry),object(action.product),object(action.item));break
    case 'wear':
      if(!Number.isInteger(action.position)||action.position<0||action.position>2)throw Error('Invalid position')
      args.push(p.id(action.item),p.u64(action.position),object(action.registry),object(action.product));break
    case 'unequip': args.push(p.id(action.item));break
    case 'withdraw': args.push(p.id(action.item),object(action.item));break
  }
  args.push(p.u64(scope.epoch))
  if(action.kind!=='enable') args.push(p.u64(scope.revision))
  tx.moveCall({target:`${scope.callable}::direct_wardrobe_v1::${call}`,arguments:args,typeArguments:action.kind==='adopt'?[action.coinType]:[]})
  return tx
}
