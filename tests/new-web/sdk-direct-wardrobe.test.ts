import {describe,expect,it} from 'vitest'
import {bcs} from '@mysten/sui/bcs'
import {directWardrobeTransaction,DirectWardrobeManifestBcs,type DirectWardrobeAction} from '../../packages/soulidity-sdk/src/tx/direct-wardrobe-v1'

const id=(n:number)=>'0x'+n.toString(16).padStart(64,'0')
const hashes=(n:number)=>Array(32).fill(n)
const scope={callable:id(1),state:id(2),epoch:'12',revision:'9'}
const base={key:'Accessory',reference:hashes(1),capacity:2}
const enable={kind:'enable' as const,...base,kiosk:id(3),cap:id(4),layers:hashes(3)}
describe('ordinary uploaded Soul custody ABI',()=>{
  const cases:[DirectWardrobeAction,string,number][]=[
    [enable,'enable',8],[{...enable,defaultAsset:hashes(2)},'enable_with_required_default',9],
    [{kind:'add_slot',...base},'add_slot',6],[{kind:'add_slot',...base,defaultAsset:hashes(2)},'add_required_slot',7],
    [{kind:'adopt_original',key:'Hat',publication:id(15),width:800,height:800},'adopt_original',8],
    [{kind:'adopt',key:'Gear',part:'Ribbon',root:id(5),registry:id(6),definitions:id(7),coinType:'0x2::sui::SUI'},'adopt',8],
    [{kind:'publish_original_slot',key:'Hat',config:id(9),width:800,height:800,blob:'public-blob',reference:hashes(4)},'publish_original_slot',10],
    [{kind:'deposit',key:'Accessory',registry:id(6),item:id(8),product:id(9)},'deposit',7],
    [{kind:'deposit_original',key:'Accessory',item:id(8),product:id(9)},'deposit_original',6],
    [{kind:'wear',item:id(8),product:id(9),position:1,registry:id(6)},'wear',7],
    [{kind:'wear_original',item:id(8),product:id(9),position:1},'wear_original',6],
    [{kind:'unequip',item:id(8)},'unequip',4],[{kind:'withdraw',item:id(8)},'withdraw',5]]
  it.each(cases)('builds %j', (action,method,argc)=>{
    const data=directWardrobeTransaction(scope,action).getData(),target=data.commands[0].MoveCall!
    expect(target).toMatchObject({package:scope.callable,module:'direct_wardrobe_v1',function:method})
    expect(target.arguments).toHaveLength(argc)
    expect(target.typeArguments.length).toBe(action.kind==='adopt'?1:0)
    if(action.kind==='enable')expect(data.inputs.slice(0,3).map(v=>v.UnresolvedObject?.objectId)).toEqual([id(2),id(3),id(4)])
  })
  it('requires complete fingerprints and valid slot capacity before opening the wallet',()=>{
    expect(()=>directWardrobeTransaction(scope,{...enable,reference:[1]})).toThrow(/SHA-256/)
    expect(()=>directWardrobeTransaction(scope,{...enable,capacity:4})).toThrow(/positions/)
    expect(()=>directWardrobeTransaction(scope,{...enable,defaultAsset:[1]})).toThrow(/SHA-256/)
  })
  it('decodes the Move field order of original defaults, published references and appearance',()=>{
    const u=bcs.u64(),bytes=bcs.vector(bcs.u8()),str=bcs.string(),idB=bcs.Address
    const slot=bcs.tuple([str,bytes,u,bcs.bool(),bcs.option(bytes),bcs.u8(),bcs.option(idB),bcs.option(idB)])
    const item=bcs.tuple([idB,idB,str,str,bytes,bcs.option(u)])
    const raw=bcs.tuple([idB,idB,u,bytes,bcs.vector(slot),bcs.vector(item)]).serialize([id(4),id(5),2,hashes(7),
      [['Hat',hashes(3),2,true,hashes(4),0,null,id(6)]],[[id(7),id(8),'Hat','Amber',hashes(9),1]]]).toBytes()
    const m=DirectWardrobeManifestBcs.parse(raw)
    expect(m.slots[0]).toMatchObject({required:true,original:hashes(4),adopted:null,publication:null,adopted_original:id(6)})
    expect(m.items[0]).toMatchObject({id:id(7),style:'Amber',worn:'1'})
  })
})
