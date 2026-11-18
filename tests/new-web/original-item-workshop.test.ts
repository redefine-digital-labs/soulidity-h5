import {describe,it,expect} from 'vitest'
import {createdWorkshopObject,originalWorkshopTransaction,u64} from '../../web/lib/soulidity/original-item-workshop'
const id=(n:number)=>'0x'+n.toString(16).padStart(64,'0')
const scope={callable:id(1),protocol:id(2),coin:'0x2::sui::SUI',enabled:true,market:true,slot:id(1)+'::original_slot_v1::DirectSlotPublicationV1',product:id(1)+'::original_slot_v1::Product',listing:id(1)+'::original_slot_v1::Listing',item:id(3)+'::runtime_v8::OwnedExternalItemV8'}
describe('workshop for a public original OC slot',()=>{
  it('uses the public slot, the agreed canvas and issued style without a Maker root',()=>{
    const tx=originalWorkshopTransaction(scope,id(4),{kind:'create',slot:id(5),style:'Teal',blob:'A'.repeat(43),sha:Array(32).fill(1),width:800,height:800,cap:'2'})
    const [c]=tx.getData().commands
    expect(c.MoveCall?.module).toBe('original_slot_v1')
    expect(c.MoveCall?.function).toBe('create_product')
    expect(c.MoveCall?.arguments).toHaveLength(8)
    expect(tx.getData().sender).toBe(id(4))
  })
  it('uses the actual instance when offering it and rejects a subminimum positive price',()=>{
    const action={kind:'list' as const,item:id(4),product:id(5),price:'40'}
    expect(originalWorkshopTransaction(scope,id(3),action).getData().commands[0].MoveCall?.function).toBe('list')
    expect(()=>originalWorkshopTransaction(scope,id(3),{...action,price:'39'})).toThrow()
    expect(()=>originalWorkshopTransaction({...scope,market:false},id(3),action)).toThrow()
  })
  it('gates release writes and verifies unambiguous object identity after signing',()=>{
    expect(()=>originalWorkshopTransaction({...scope,enabled:false},id(3),{kind:'issue',slot:id(4),product:id(5),recipient:id(6)})).toThrow()
    const r={type:'created',objectType:scope.product,objectId:id(7)}
    expect(createdWorkshopObject({objectChanges:[r]},scope.product)).toBe(id(7))
    expect(()=>createdWorkshopObject({objectChanges:[r,r]},scope.product)).toThrow()
    expect(()=>createdWorkshopObject({objectChanges:[r]},scope.slot)).toThrow()
    expect(u64('18446744073709551616')).toBe(false)
  })
})
