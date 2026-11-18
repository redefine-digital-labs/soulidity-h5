'use client'
import {useRef,useState} from 'react'
import {useQuery} from '@tanstack/react-query'
import {assertSuiTxSucceeded} from '@soulidity/sdk'
import {Button} from '@/components/ui/button'
import {useWalletSign} from '@/lib/hooks/use-wallet-sign'
import {formatEquipmentMarketAmount} from '@/lib/animacraft/equipment-market-amount'
import {readOriginalListing,originalListingTx,originalListingReceipt,type OriginalQuote} from '@/lib/soulidity/original-item-listing'

type Review={quote:OriginalQuote;actor:string;action:'purchase'|'cancel'}
export function OriginalItemListing({listingId}:{listingId:string}){
  const {suiWallet,suiGrpcClient,getWalletAddress,signAndExecute}=useWalletSign()
  const actor=suiWallet?.address,identity=listingId+'/'+(actor??'')
  const live=useRef(identity);live.current=identity
  const [review,setReview]=useState<Review|null>(null),[busy,setBusy]=useState(false),[note,setNote]=useState('')
  const pending=useRef(false)
  const [submitted,setSubmitted]=useState<{review:Review;digest:string;verified:boolean}|null>(null)
  const q=useQuery({queryKey:['original-slot-listing',listingId],queryFn:()=>readOriginalListing(suiGrpcClient,listingId),retry:false})
  const selected=review?.actor===actor&&review?.quote.listing===listingId?review:null
  const sent=submitted?.review.quote.listing===listingId?submitted:null
  async function verify(r:Review,digest:string){
    await originalListingReceipt(suiGrpcClient,digest,r.quote,r.actor,r.action)
    if(live.current===identity){setSubmitted({review:r,digest,verified:true});setNote('')}
  }
  async function submit(){
    if(pending.current||!selected||!actor||sent)return
    pending.current=true;setBusy(true);setNote('')
    try{
      const fresh=await readOriginalListing(suiGrpcClient,listingId)
      if(JSON.stringify(fresh)!==JSON.stringify(selected.quote)||getWalletAddress()!==actor||identity!==live.current)throw Error('The quote or connected wallet changed. Refresh before signing.')
      const result=await signAndExecute(originalListingTx(fresh,actor,selected.action))
      assertSuiTxSucceeded(result,'Original slot equipment trade')
      if(live.current!==identity)return
      setSubmitted({review:selected,digest:result.digest,verified:false});setReview(null)
      await verify(selected,result.digest)
    }catch(e){if(live.current===identity)setNote(e instanceof Error?e.message:'Could not confirm this trade.')}
    finally{pending.current=false;setBusy(false)}
  }
  if(sent)return <section aria-label="Original equipment settlement" className="space-y-2 rounded-xl border border-border p-4 text-sm break-all">
    <h3>{sent.verified?(sent.review.action==='purchase'?'Purchase confirmed':'Cancellation confirmed'):'Checking original settlement'}</h3>
    <p>{sent.review.quote.style} · Item {sent.review.quote.item}</p><p>Recipient wallet {sent.review.actor}</p><p>Transaction {sent.digest}</p>
    {!sent.verified&&<Button disabled={busy} onClick={()=>void verify(sent.review,sent.digest).catch(e=>setNote(e.message))}>Check original receipt</Button>}
    {sent.verified&&<a href={'/souls/'+sent.review.quote.soul+'?tab=wardrobe'}>Open the Soul’s wardrobe</a>}{note&&<p role="status">{note}</p>}
  </section>
  if(q.isPending)return <p role="status">Reading original slot listing…</p>
  if(q.isError)return <p role="alert">{q.error.message} <button onClick={()=>void q.refetch()}>Retry listing</button></p>
  const data=q.data,isSeller=actor===data.seller,fee=BigInt(data.price)*250n/10000n
  return <section aria-label="Original equipment listing" className="space-y-3 rounded-xl border border-border p-4 text-sm break-all">
    <h3 className="font-semibold">{data.style}</h3><p>{data.slotKey} · <a href={'/items/workshop?slot='+encodeURIComponent(data.slot)}>Original slot</a></p>
    <p>Item {data.item}</p><p>Seller {data.seller}</p>
    <p>{formatEquipmentMarketAmount(data.price,data.coin)} · Platform fee {formatEquipmentMarketAmount(fee.toString(),data.coin)} · Seller receives {formatEquipmentMarketAmount((BigInt(data.price)-fee).toString(),data.coin)}</p>
    <p>The buyer receives this instance in their wallet. Move it into the matching wardrobe to wear it.</p>
    {!actor?<p>Connect a wallet to buy or manage this listing.</p>:!data.enabled?<p>Trading is disabled for this deployment.</p>:!isSeller&&!data.treasury?<p>Settlement is unavailable. The seller can still cancel.</p>:
      !selected&&<Button onClick={()=>{setNote('');setReview({quote:data,actor,action:isSeller?'cancel':'purchase'})}}>{isSeller?'Review cancellation':'Review purchase'}</Button>}
    {selected&&<div role="group" aria-label="Confirm original Item trade"><p>{isSeller?'Return this instance to your wallet.':'Pay '+formatEquipmentMarketAmount(data.price,data.coin)+' for this instance.'}</p>
      <Button disabled={busy} onClick={()=>void submit()}>Confirm with wallet</Button> <Button disabled={busy} onClick={()=>setReview(null)}>Back</Button></div>}
    {note&&<p role="status">{note}</p>}
  </section>
}
