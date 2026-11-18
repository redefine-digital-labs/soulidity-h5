'use client'
import {useEffect,useRef,useState} from 'react'
import {useQuery} from '@tanstack/react-query'
import {assertSuiTxSucceeded,directWardrobeTransaction,type DirectWardrobeAction} from '@soulidity/sdk'
import {Button} from '@/components/ui/button'
import {useWalletSign} from '@/lib/hooks/use-wallet-sign'
import {directSaleReceipt,directPublishedSlots,directWalletItems,readDirectWardrobe} from '@/lib/soulidity/direct-wardrobe'
import {getBrowserNativeReceiveTarget} from '@/lib/animacraft/browser-native-config'
import {originalWorkshopScope,readOriginalSlot} from '@/lib/soulidity/original-item-workshop'
import type {ChainSoulDetail} from '@/lib/soulidity/soul-detail-model'

interface Proof {hash:number[];width:number;height:number}
async function pngProof(file:File):Promise<Proof>{
  if(file.size>32*1024*1024)throw Error('Use a PNG smaller than 32 MB.')
  const bytes=await file.arrayBuffer(),head=new Uint8Array(bytes,0,8)
  if([...head].join(',')!=='137,80,78,71,13,10,26,10')throw Error('Choose a PNG file.')
  const raster=await createImageBitmap(file)
  try{return {hash:[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))],width:raster.width,height:raster.height}}
  finally{raster.close()}
}
export function DirectWardrobe({soul,sale=false,onRead}:{soul:ChainSoulDetail;sale?:boolean;onRead?:(ready:boolean)=>void}){
  const {suiWallet,suiGrpcClient,signAndExecute,getWalletAddress}=useWalletSign()
  const scope={soul:soul.onChainId,state:soul.stateOnChainId,original:soul.originalPackageId,listing:sale?soul.listingObjectOnChainId:null}
  const q=useQuery({queryKey:['direct-wardrobe',scope],queryFn:()=>readDirectWardrobe(suiGrpcClient,scope),retry:false})
  useEffect(()=>{onRead?.(!!q.data&&!q.isError&&!q.isFetching)},[onRead,q.data,q.isError,q.isFetching])
  const [key,setKey]=useState(''),[slotKey,setSlotKey]=useState(''),[cap,setCap]=useState(1),[art,setArt]=useState<Proof|null>(null),[reference,setReference]=useState<Proof|null>(null)
  const [rootInput,setRootInput]=useState(''),[root,setRoot]=useState(''),[part,setPart]=useState('')
  const [position,setPosition]=useState(0),[cursor,setCursor]=useState<string>(),[review,setReview]=useState<DirectWardrobeAction>(),[busy,setBusy]=useState(false),[note,setNote]=useState('')
  const active=useRef(false),identity=soul.onChainId+'/'+soul.currentOwnershipEpoch+'/'+(suiWallet?.address || ''),binding=useRef(identity)
  binding.current=identity
  const current=q.data?.manifest
  const slot=current?.slots.find(s=>s.key===slotKey)||current?.slots[0]
  const spec=slot?.adopted
  const owner=!sale && soul.isOwner && soul.chainListingStatus==='HELD' && suiWallet?.address===soul.currentOwnerAddress
  const catalog=useQuery({queryKey:['direct-maker-slots',root],queryFn:()=>directPublishedSlots(suiGrpcClient,root),enabled:!!root&&owner,retry:false})
  const publication=slot?.publication??slot?.adopted_original
  const [defaultAsset,setDefaultAsset]=useState<Proof|null>(null),[required,setRequired]=useState(false)
  const [blob,setBlob]=useState(''),[consent,setConsent]=useState(false)
  const wallet=useQuery({queryKey:['direct-wallet-items',identity,slot,cursor],enabled:owner&&!!(spec||publication),retry:false,
    queryFn:({signal})=>directWalletItems(suiGrpcClient,soul.currentOwnerAddress,slot!,cursor,signal)})
  const [originalInput,setOriginalInput]=useState(''),[originalKey,setOriginalKey]=useState('')
  const [localProof,setLocalProof]=useState<Proof|null>(null)
  const original=useQuery({queryKey:['direct-adopt-original',originalKey],enabled:!!originalKey&&owner,retry:false,queryFn:async()=>{
    const authority=await originalWorkshopScope(suiGrpcClient)
    return readOriginalSlot(suiGrpcClient,authority,originalKey)
  }})
  const candidateOriginal=originalKey===originalInput?original.data:null
  const matchesLocal=!!(slot&&localProof&&candidateOriginal&&candidateOriginal.state!==soul.stateOnChainId&&
    candidateOriginal.capacity===slot.capacity&&localProof.hash.join(',')===slot.reference.join(',')&&
    candidateOriginal.width===localProof.width&&candidateOriginal.height===localProof.height)
  async function preparePublic(){
    try{
      if(!slot||!consent||!/^[-_A-Za-z0-9]{43}$/.test(blob))throw Error('Enter a public Walrus Blob ID and confirm reference use.')
      const base=(process.env.NEXT_PUBLIC_WALRUS_AGGREGATOR_URL||'https://aggregator.mainnet.walrus.mirai.cloud').replace(/\/+$/,'')
      const response=await fetch(base+'/v1/blobs/'+encodeURIComponent(blob),{credentials:'omit',signal:AbortSignal.timeout(15000)})
      if(!response.ok)throw Error('Public reference is unavailable.')
      const image=await pngProof(new File([await response.blob()],'reference.png'))
      if(image.hash.join(',')!==slot.reference.join(','))throw Error('The public PNG differs from this slot’s approved reference.')
      prepare({kind:'publish_original_slot',key:slot.key,config:getBrowserNativeReceiveTarget().protocolConfigId,width:image.width,height:image.height,reference:image.hash,blob})
    }catch(e){setNote(e instanceof Error?e.message:'Could not check reference.')}
  }
  const [reviewRevision,setReviewRevision]=useState(''),[reviewScope,setReviewScope]=useState('')
  function prepare(action:DirectWardrobeAction){setReviewScope(identity);setReviewRevision(current?.revision??'0');setReview(action);setNote('')}
  async function submit(){
    if(active.current || !review || !owner || !q.data?.supported)return
    const captured=identity;active.current=true;setBusy(true);setNote('')
    try{
      const fresh=await readDirectWardrobe(suiGrpcClient,scope)
      if(!fresh.supported||fresh.manifest?.revision!==current?.revision||reviewRevision!==(fresh.manifest?.revision??'0')||
        captured!==reviewScope||captured!==binding.current||getWalletAddress()!==soul.currentOwnerAddress)throw Error('Soul or wallet changed. Refresh and review again.')
      const tx=directWardrobeTransaction({callable:fresh.callable,state:soul.stateOnChainId,epoch:soul.currentOwnershipEpoch,revision:reviewRevision},review)
      const result=await signAndExecute(tx)
      assertSuiTxSucceeded(result,'Uploaded Soul wardrobe')
      if(binding.current===captured){
        setReview(undefined);setNote('Confirmed · '+result.digest)
        await q.refetch(); if(spec||publication)await wallet.refetch()
      }
    }catch(e){if(binding.current===captured)setNote(e instanceof Error?e.message:'Wardrobe transaction failed.')}
    finally{active.current=false;setBusy(false)}
  }
  async function useOriginal(file?:File){
    try{
      const original=file || await (async()=>{
        const url=new URL(soul.imageUrl,location.origin)
        if(url.protocol!=='https:' && url.origin!==location.origin)throw Error('Upload the original PNG to verify its artwork.')
        const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
        if(!response.ok)throw Error('The original cover could not be read. Select its PNG below.')
        return new File([await response.blob()],'original.png')
      })()
      const png=await pngProof(original)
      const manifest=JSON.stringify({schema:'soulidity.direct-wardrobe-base.v1',soul:soul.onChainId,baseSha256:png.hash.map(n=>n.toString(16).padStart(2,'0')).join(''),width:png.width,height:png.height})
      setArt({...png,hash:[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(manifest)))]})
      setNote('Original artwork selected · '+png.width+' × '+png.height)
    }catch(e){setArt(null);setNote(e instanceof Error?e.message:'Could not verify the original PNG.')}
  }
  async function upload(file:File|undefined,save:(input:Proof|null)=>void){
    save(null);if(!file)return
    try{save(await pngProof(file));setNote('')}catch(e){setNote(e instanceof Error?e.message:'Unreadable PNG')}
  }
  const title=sale?'Uploaded Soul delivery':'Uploaded Soul wardrobe'
  if(q.isPending)return <p role="status">Reading the original Soul wardrobe…</p>
  if(q.isError)return <p role="alert">{q.error.message} <button onClick={()=>void q.refetch()}>Retry</button></p>
  if(!q.data.supported)return <p className="text-sm text-muted">This deployed Soulidity package does not yet support uploaded Soul wardrobes.</p>
  const candidate=catalog.data?.slots.find(p=>p.part_key===part)
  return <section aria-label={title} className="space-y-4 rounded-xl border border-border p-4 text-sm">
    <h3 className="font-semibold">{title}</h3>
    {current?<><p>Permanent wardrobe · revision {current.revision} · {current.items.length} Item instances</p>
      {current.slots.map(s=><section key={s.key}><strong>{s.key}</strong> · {s.capacity} {s.capacity==='1'?'position':'positions'}
        <p className="break-all text-xs text-muted">{s.adopted?'Adopted '+s.adopted.part+' · Maker '+s.adopted.root+' · V'+s.adopted.version:s.publication?'Published original slot · '+s.publication:s.adopted_original?'Adopted original slot · '+s.adopted_original:'Private reference slot'}</p>
        {(s.publication||s.adopted_original)&&<a className="text-primary underline" href={'/items/workshop?slot='+encodeURIComponent((s.publication||s.adopted_original)!)}>Open equipment workshop for {s.key}</a>}
        {s.required&&<p>{current.items.some(i=>i.slot===s.key&&i.worn==='0')?'Built-in default underneath position 1':'Position 1 · built-in default'} · stays with this Soul</p>}
        {current.items.filter(i=>i.slot===s.key).map(i=><p key={i.id} className="break-all">{i.style} · {i.worn===null?'Stored':'Worn in position '+(Number(i.worn)+1)} · {i.id}</p>)}</section>)}
      {sale&&<p>{scope.listing?'Original listing inventory.':'These stored and worn Items will transfer with this Soul.'}</p>}
    </>:<p>{sale?'No equipment is recorded for this Soul.':'The current owner can permanently enable equipment on this uploaded Soul.'}</p>}
    {owner&&<>{current&&<label>Equipment slot <select value={slot?.key} onChange={e=>{setSlotKey(e.target.value);setCursor(undefined);setPosition(0);setReview(undefined)}}>{current.slots.map(s=><option key={s.key}>{s.key}</option>)}</select></label>}
      {slot&&!spec&&!publication&&<div className="space-y-2"><h4>Publish this original slot</h4>
        <label>Public reference PNG · Walrus Blob ID <input value={blob} onChange={e=>setBlob(e.target.value)}/></label>
        <label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Allow anyone to use this reference to make compatible Items.</label>
        <Button disabled={!consent||!/^[-_A-Za-z0-9]{43}$/.test(blob)} onClick={()=>void preparePublic()}>Review publication</Button></div>}
      {slot&&!spec&&!publication&&<div className="space-y-2"><h4>Adopt a published original OC specification</h4>
        <label>Original publication ID <input value={originalInput} onChange={e=>setOriginalInput(e.target.value)} placeholder="0x…"/></label>
        <Button disabled={!/^0x[0-9a-f]{64}$/.test(originalInput)} onClick={()=>setOriginalKey(originalInput)}>Read original slot</Button>
        {original.isError&&<p role="alert">{original.error.message}</p>}
        {candidateOriginal&&<><p>{candidateOriginal.key} · {candidateOriginal.width} × {candidateOriginal.height} px · {candidateOriginal.capacity} positions · Published by {candidateOriginal.publisher}</p>
          <a href={'/items/workshop?slot='+candidateOriginal.id}>View original reference</a>
          <label>Verify this Soul’s local slot PNG <input type="file" accept="image/png" onChange={e=>void upload(e.target.files?.[0],setLocalProof)}/></label>
          {localProof&&!matchesLocal&&<p role="status">Local reference, dimensions, capacity or source does not match.</p>}
          <Button disabled={!matchesLocal} onClick={()=>localProof&&matchesLocal&&prepare({kind:'adopt_original',key:slot.key,publication:candidateOriginal.id,width:localProof.width,height:localProof.height})}>Adopt original specification</Button>
          <p>Your local artwork and built-in default stay with this Soul.</p></>}</div>}
      {slot&&!spec&&!publication&&<div className="space-y-2"><h4>Use a published Maker specification</h4>
        <label>Maker root ID <input value={rootInput} onChange={e=>setRootInput(e.target.value)} placeholder="0x…"/></label> <Button disabled={!/^0x[0-9a-f]{64}$/.test(rootInput)} onClick={()=>{setRoot(rootInput);setPart('')}}>Read Maker slots</Button>
        {catalog.isError&&<p role="alert">{catalog.error.message}</p>}
        {catalog.data&&<><label>Published slot <select value={part} onChange={e=>setPart(e.target.value)}><option value="">Choose a matching slot</option>{catalog.data.slots.map(p=><option disabled={p.capacity!==slot.capacity} key={p.part_key} value={p.part_key}>{p.part_key} · {p.capacity} positions</option>)}</select></label>
          <Button disabled={!candidate} onClick={()=>candidate&&prepare({kind:'adopt',key:slot.key,root:catalog.data.root,registry:catalog.data.registry,definitions:catalog.data.definitions,part:candidate.part_key,coinType:catalog.data.coinType})}>Adopt specification</Button></>}</div>}
      {slot&&(spec||publication)&&<div className="space-y-2"><h4>Compatible wallet Items</h4>
        {wallet.isFetching&&<p role="status">Checking this wallet’s equipment…</p>}{wallet.isError&&<p role="alert">{wallet.error.message}</p>}
        {wallet.data&&!wallet.data.choices.length&&<p>No matching Items on this wallet page.</p>}
        {wallet.data?.choices.map(i=><div className="break-all" key={i.id}>{i.style} · {i.id} <Button onClick={()=>prepare(spec?{kind:'deposit',key:slot.key,registry:spec.registry,product:i.product,item:i.id}:{kind:'deposit_original',key:slot.key,product:i.product,item:i.id})}>Move to wardrobe</Button></div>)}
        {wallet.data?.hasNextPage&&<Button onClick={()=>setCursor(wallet.data?.cursor??undefined)}>Next wallet page</Button>}
        {Number(slot.capacity)>1&&<label>Position <select value={position} onChange={e=>setPosition(Number(e.target.value))}>{Array.from({length:Number(slot.capacity)},(_,i)=><option key={i} value={i}>{i+1}</option>)}</select></label>}
        {current?.items.filter(i=>i.slot===slot.key).map(i=><div key={i.id} className="space-x-2"><strong>{i.style}</strong>
          {i.worn===null?<Button onClick={()=>prepare(spec?{kind:'wear',item:i.id,product:i.product,registry:spec.registry,position}:{kind:'wear_original',item:i.id,product:i.product,position})}>Wear</Button>
            :<Button onClick={()=>prepare({kind:'unequip',item:i.id})}>Remove to wardrobe</Button>}
          <Button onClick={()=>prepare({kind:'withdraw',item:i.id})}>Return to wallet</Button></div>)}</div>}
      <details open={!current}><summary>{current?'Add a local slot':'Enable wardrobe'}</summary><div className="grid gap-2 py-2">
        {!current&&<><Button onClick={()=>void useOriginal()}>Use this Soul’s original artwork</Button>
          <label>Original PNG <input type="file" accept="image/png" onChange={e=>{if(e.target.files?.[0])void useOriginal(e.target.files[0])}}/></label>
          {art&&<p>Base artwork · {art.width} × {art.height} px</p>}</>}
        <label>Slot name <input value={key} maxLength={128} onChange={e=>setKey(e.target.value)}/></label>
        <label>Aligned reference PNG <input type="file" accept="image/png" onChange={e=>void upload(e.target.files?.[0],setReference)}/></label>
        {reference&&<p>{reference.width} × {reference.height} px</p>}
        <label>Positions <select value={cap} onChange={e=>setCap(Number(e.target.value))}>{[1,2,3].map(n=><option key={n}>{n}</option>)}</select></label>
        <label><input type="checkbox" checked={required} onChange={e=>setRequired(e.target.checked)}/> Keep a built-in default in position 1</label>
        {required&&<label>Aligned default PNG <input type="file" accept="image/png" onChange={e=>void upload(e.target.files?.[0],setDefaultAsset)}/></label>}
        <small>Only SHA-256 fingerprints are recorded on chain. Keep the original files with your artwork.</small>
        <Button disabled={!key.trim()||!reference||required&&(!defaultAsset||defaultAsset.width!==reference.width||defaultAsset.height!==reference.height)||!current&&(!art||art.width!==reference?.width||art.height!==reference?.height||!soul.currentKioskCapOnChainId)} onClick={()=>{
          if(!reference)return
          const params={key:key.trim(),reference:reference.hash,capacity:cap,...(required&&defaultAsset?{defaultAsset:defaultAsset.hash}:{})}
          if(current)prepare({kind:'add_slot',...params})
          else if(art&&soul.currentKioskCapOnChainId)prepare({kind:'enable',...params,layers:art.hash,kiosk:soul.currentKioskId,cap:soul.currentKioskCapOnChainId})
        }}>{current?'Review new slot':'Review permanent enablement'}</Button>
      </div></details>
      {review&&<div role="group" aria-label="Wardrobe transaction review" className="space-y-2"><p>{({enable:'Permanently enable this wardrobe',adopt_original:'Permanently adopt this published original OC specification',publish_original_slot:'Publish the reference for anyone to make equipment',deposit_original:'Move this original-slot Item into Soul custody',wear_original:'Wear this original-slot Item',adopt:'Permanently adopt the selected specification',add_slot:'Add the selected slot',deposit:'Move this Item into Soul custody',withdraw:'Return this original instance to the wallet',wear:'Wear this instance at the selected position',unequip:'Remove this Item to Soul storage'})[review.kind]}</p>
        <p className="break-all text-xs">{'item' in review?review.item:'key' in review?review.key:''} {review.kind==='adopt_original'?' · '+review.publication+' · '+review.width+' × '+review.height+' px':''} · Soul {soul.onChainId} · revision {reviewRevision}</p>
        <Button disabled={busy} onClick={()=>void submit()}>Confirm with wallet</Button> <Button disabled={busy} onClick={()=>setReview(undefined)}>Cancel</Button></div>}
    </>}
    {note&&<p role="status" className="break-all">{note}</p>}
  </section>
}


export function DirectWardrobeHistory({soul,digest}:{soul:ChainSoulDetail;digest?:string|null}){
  const {suiGrpcClient}=useWalletSign()
  const [input,setInput]=useState(''),[checked,setChecked]=useState('')
  const id=digest||checked
  const history=useQuery({queryKey:['direct-sale-receipt',soul.onChainId,soul.stateOnChainId,id],enabled:!!id,retry:false,
    queryFn:()=>directSaleReceipt(suiGrpcClient,{digest:id!,soul:soul.onChainId,state:soul.stateOnChainId,original:soul.originalPackageId})})
  return <details className="space-y-2 rounded-lg border border-border p-3 text-sm" open={digest?true:undefined}><summary>Original wardrobe sale receipt</summary>
    {!digest && <><label>Sale transaction digest <input value={input} onChange={e=>setInput(e.target.value)}/></label>
      <Button disabled={!/^[1-9A-HJ-NP-Za-km-z]{42,45}$/.test(input)} onClick={()=>setChecked(input)}>Read original delivery</Button></>}
    {id&&history.isFetching&&<p role="status">Checking original sale effects…</p>}
    {history.isError&&<p role="alert">{history.error.message}</p>}
    {history.data===null&&<p>This transaction has no uploaded-wardrobe delivery for this Soul.</p>}
    {history.data&&<div className="break-all"><p>Listing {history.data.listing} · wardrobe revision {history.data.contents.revision}</p>
      <p>Seller {history.data.seller} · Buyer {history.data.buyer}</p>
      {history.data.contents.items.length?history.data.contents.items.map(i=><p key={i.id}>{i.style} · {i.id} · {i.slot} · {i.worn===null?'Stored':'Worn in position '+(Number(i.worn)+1)}</p>):<p>The wardrobe was empty at sale.</p>}</div>}
  </details>
}
