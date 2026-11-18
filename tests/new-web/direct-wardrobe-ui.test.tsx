// @vitest-environment jsdom
import React,{act} from 'react'
import {createRoot,type Root} from 'react-dom/client'
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import {afterEach,beforeEach,expect,it,vi} from 'vitest'
import {DirectWardrobe} from '../../web/components/souls/direct-wardrobe'

const fixture=vi.hoisted(()=>({read:vi.fn(),wallet:vi.fn(),sign:vi.fn()}))
vi.mock('../../web/lib/hooks/use-wallet-sign',()=>({useWalletSign:()=>({suiWallet:{address:id(1)},getWalletAddress:()=>id(1),suiGrpcClient:{},signAndExecute:fixture.sign})}))
vi.mock('../../web/lib/soulidity/direct-wardrobe',()=>({readDirectWardrobe:fixture.read,directWalletItems:fixture.wallet,directPublishedSlots:vi.fn(),directSaleReceipt:vi.fn()}))
const id=(n:number)=>'0x'+n.toString(16).padStart(64,'0')
const scope={onChainId:id(2),stateOnChainId:id(3),originalPackageId:id(7),currentOwnershipEpoch:'2',isOwner:true,chainListingStatus:'HELD',currentOwnerAddress:id(1),currentKioskId:id(6),currentKioskCapOnChainId:id(8)} as any
const row={key:'Hat',reference:Array(32).fill(1),capacity:'2',required:true,original:Array(32).fill(2),adopted:null,publication:id(8)}
const item={id:id(9),product:id(10),slot:'Hat',style:'Amber',asset:Array(32).fill(3),worn:'0'}
const m={soul:id(2),state:id(3),revision:'3',original_layers:Array(32).fill(4),slots:[row],items:[item]}
let root:Root,host:HTMLDivElement,q:QueryClient
const b=(s:string)=>[...host.querySelectorAll('button')].find(v=>v.textContent===s)
async function show(soul=scope,sale=false){
  await act(async()=>root.render(<QueryClientProvider client={q}><DirectWardrobe soul={soul} sale={sale}/></QueryClientProvider>))
  await act(async()=>{await new Promise(r=>setTimeout(r,30))})
}
beforeEach(()=>{vi.clearAllMocks();Object.assign(globalThis,{IS_REACT_ACT_ENVIRONMENT:true});host=document.createElement('div');document.body.append(host);root=createRoot(host);q=new QueryClient({defaultOptions:{queries:{retry:false}}})
  fixture.read.mockResolvedValue({supported:true,callable:id(7),manifest:m});fixture.wallet.mockResolvedValue({choices:[],hasNextPage:false})
})
afterEach(async()=>{await act(async()=>root.unmount());host.remove();q.clear()})
it('allows an ordinary holder to enable a new wardrobe without a Maker',async()=>{
  fixture.read.mockResolvedValue({supported:true,callable:id(7),manifest:null});await show()
  expect(host.textContent).toContain('current owner can permanently enable');expect(b('Use this Soul’s original artwork')).toBeTruthy()
  expect(b('Review permanent enablement')?.disabled).toBe(true);expect(fixture.sign).not.toHaveBeenCalled()
})
it('distinguishes built-in appearance, fixed Style and separate removal destinations',async()=>{
  await show();expect(host.textContent).toContain('Built-in default underneath position 1');expect(host.textContent).toContain('Amber · Worn in position 1')
  await act(async()=>b('Remove to wardrobe')!.click());expect(host.textContent).toContain('Remove this Item to Soul storage')
  await act(async()=>b('Cancel')!.click());await act(async()=>b('Return to wallet')!.click())
  expect(host.textContent).toContain('Return this original instance to the wallet');expect(fixture.sign).not.toHaveBeenCalled()
})
it('refuses a stale revision before signing',async()=>{
  await show();await act(async()=>b('Return to wallet')!.click());fixture.read.mockResolvedValue({supported:true,callable:id(7),manifest:{...m,revision:'4'}})
  await act(async()=>b('Confirm with wallet')!.click());expect(host.textContent).toContain('Refresh and review again.');expect(fixture.sign).not.toHaveBeenCalled()
})
it('keeps sale inventory readable without owner actions or a Maker',async()=>{
  await show({...scope,listingObjectOnChainId:id(15)},true)
  expect(host.textContent).toContain('Original listing inventory.');expect(host.textContent).toContain(item.id);expect(b('Return to wallet')).toBeUndefined()
})
it('keeps unsupported packages read-only',async()=>{
  fixture.read.mockResolvedValue({supported:false,manifest:null});await show();expect(host.textContent).toContain('does not yet support');expect(host.querySelectorAll('button')).toHaveLength(0)
})
