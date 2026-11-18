// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import React,{act} from 'react'
import {createRoot} from 'react-dom/client'
import { bcs } from '@mysten/sui/bcs'
import { deriveDynamicFieldID } from '@mysten/sui/utils'
import type { ComponentProps } from 'react'
import { readPackGiftOffer,readPackGiftReceipt } from '../../web/lib/animacraft/native-pack-gift'
import { NativeSoulDelivery } from '../../web/components/souls/native-soul-delivery'

const id=(n:number)=>'0x'+n.toString(16).padStart(64,'0')
const rt=(n:string)=>id(3)+'::runtime_v8::'+n
const authority={runtime:{package:{typeOrigins:[{moduleName:'runtime_v8',datatypeName:'PackGiftKeyV1'}]}},rt}
it('reads a Pack gift under the exact release UID and binds its fixed Style to the original Soul and Pass',async()=>{
  const release=id(1),soul=id(2),pass=id(8),product=id(9),item=id(11)
  const key=bcs.struct('PackGiftReceiptKeyV1',{soul_id:bcs.Address})
  const offerId=deriveDynamicFieldID(release,rt('PackGiftKeyV1'),new Uint8Array([0]))
  const receiptId=deriveDynamicFieldID(release,rt('PackGiftReceiptKeyV1'),key.serialize({soul_id:soul}).toBytes())
  const receipt={pass,product,item,style_key:'Amber'}
  const offer={product,product_epoch:'1',pack_epoch:'7',style_key:'Amber'}
  const offerBytes=bcs.struct('Field',{id:bcs.Address,name:bcs.bool(),value:bcs.struct('Offer',{product:bcs.Address,product_epoch:bcs.u64(),pack_epoch:bcs.u64(),style_key:bcs.string()})})
    .serialize({id:offerId,name:false,value:offer}).toBytes()
  const receiptBytes=bcs.struct('Field',{id:bcs.Address,name:key,value:bcs.struct('Receipt',{pass:bcs.Address,product:bcs.Address,item:bcs.Address,style_key:bcs.string()})})
    .serialize({id:receiptId,name:{soul_id:soul},value:receipt}).toBytes()
  const reads={optional:vi.fn(async (f:string,type:string,kind:number,parent:string)=>{
    expect(type).toContain('::dynamic_field::Field<');expect(kind).toBe(2);expect(parent).toBe(release)
    return f===offerId?offerBytes:f===receiptId?receiptBytes:null
  })}
  expect(await readPackGiftOffer(reads as never,authority as never,release)).toEqual(offer)
  expect(await readPackGiftReceipt(reads as never,authority as never,release,soul,pass)).toEqual(receipt)
  await expect(readPackGiftReceipt(reads as never,authority as never,release,soul,id(999))).rejects.toThrow()
  expect(await readPackGiftReceipt(reads as never,authority as never,release,id(999),pass)).toBeNull()
})
it('classifies the original gifted instance using this sale’s stored or worn IDs',()=>{
  const gift={itemId:id(11),productId:id(9),styleKey:'Amber'}
  const manifest={soulId:id(2),stateId:id(3),wardrobeId:id(4),passes:[{passId:id(8),releaseId:id(1),gift}],items:[],selections:[]}
  const view=(items:unknown[])=> <NativeSoulDelivery historical soulId={id(2)} stateId={id(3)}
    manifest={{...manifest,items} as NonNullable<ComponentProps<typeof NativeSoulDelivery>['manifest']>}/>
  const host=document.createElement('div'), root=createRoot(host)
  const rerender=(v:React.ReactNode)=>act(()=>{root.render(v)})
  rerender(view([]))
  expect(host.textContent).toContain('Outside this wardrobe')
  rerender(view([{itemId:gift.itemId,kind:'external',state:'stored',selectionIndex:null,withdrawable:true}]))
  expect(host.textContent).toContain('Included in wardrobe storage')
  rerender(view([{itemId:gift.itemId,kind:'external',state:'equipped',selectionIndex:'2',withdrawable:true}]))
  expect(host.textContent).toContain('Included in the worn outfit')
  act(()=>root.unmount())
})
