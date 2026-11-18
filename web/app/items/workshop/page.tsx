'use client'
import {useEffect,useRef,useState} from 'react'
import {useSearchParams} from 'next/navigation'
import {useQuery} from '@tanstack/react-query'
import {assertSuiTxSucceeded} from '@soulidity/sdk'
import {Button} from '@/components/ui/button'
import {useWalletSign} from '@/lib/hooks/use-wallet-sign'
import {useUploadCostReview} from '@/components/upload/upload-cost-review'
import {acknowledgeWalrusSingleBlobUpload,uploadSoulPayload} from '@/lib/upload/client-upload'
import {LEGACY_SOUL_AGGREGATOR} from '@/lib/soulidity/browser-legacy-soul-read'
import {createdWorkshopObject,originalWorkshopScope,originalWorkshopTransaction,readOriginalSlot,readOriginalProduct,verifyOriginalWalletItem,u64,type WorkshopAction} from '@/lib/soulidity/original-item-workshop'

const inputClass='block w-full rounded-md border bg-background p-2'
const hex=(bytes:ArrayLike<number>)=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')
const err=(e:unknown)=>e instanceof Error?e.message:'The operation could not be completed.'
const artLimit=32*1024*1024
async function inspectPng(blob:Blob,width:number,height:number){
  if(blob.size<24||blob.size>artLimit)throw Error('Choose a PNG under 32 MB.')
  const bytes=await blob.arrayBuffer(),header=new DataView(bytes)
  if(header.getUint32(0)!==0x89504e47||header.getUint32(4)!==0x0d0a1a0a||header.getUint32(16)!==width||header.getUint32(20)!==height)throw Error('The PNG must use the public slot’s full canvas.')
  const image=await createImageBitmap(blob)
  try{if(image.width!==width||image.height!==height)throw Error('The PNG canvas does not match.')}
  finally{image.close()}
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)))
}

export default function OriginalItemWorkshop(){
  const params=useSearchParams()
  const {suiGrpcClient,suiWallet,getWalletAddress,signTransaction,signAndExecute}=useWalletSign()
  const {requestUploadCostApproval}=useUploadCostReview()
  const actor=suiWallet?.address||''
  const [input,setInput]=useState(params.get('slot')||''),[source,setSource]=useState(params.get('slot')||'')
  const [productId,setProductId]=useState(params.get('product')||''),[lookup,setLookup]=useState(params.get('product')||'')
  const linkedItem=params.get('slot')===source&&params.get('product')===productId&&/^0x[0-9a-f]{64}$/.test(params.get('item')||'')?params.get('item')!:''
  const [item,setItem]=useState(linkedItem),[recipient,setRecipient]=useState(''),[style,setStyle]=useState(''),[cap,setCap]=useState('1')
  const [file,setFile]=useState<File|null>(null),[asset,setAsset]=useState<{blob:string;sha:number[];owner:string;slot:string}|null>(null)
  const [preview,setPreview]=useState(''),[reference,setReference]=useState(''),[referenceError,setReferenceError]=useState('')
  const [price,setPrice]=useState(''),[result,setResult]=useState(''),[listing,setListing]=useState(''),[busy,setBusy]=useState(false)
  const flight=useRef(false)
  const auth=useQuery({queryKey:['original-slot-release'],queryFn:()=>originalWorkshopScope(suiGrpcClient),retry:false})
  const slot=useQuery({queryKey:['original-slot-publication',source,auth.data?.callable],enabled:!!auth.data&&!!source,queryFn:()=>readOriginalSlot(suiGrpcClient,auth.data!,source),retry:false})
  const product=useQuery({queryKey:['original-slot-design',source,productId,auth.data?.callable],enabled:!!auth.data&&!!slot.data&&!!productId,queryFn:()=>readOriginalProduct(suiGrpcClient,auth.data!,productId,source),retry:false})
  const spec=slot.data, design=product.data
  useEffect(()=>{setAsset(null);setItem(linkedItem);setListing('');setRecipient('')},[actor,source,linkedItem])
  useEffect(()=>{if(!file){setPreview('');return}const url=URL.createObjectURL(file);setPreview(url);return()=>URL.revokeObjectURL(url)},[file])
  useEffect(()=>{
    const abort=new AbortController();let url=''
    setReference('');setReferenceError('')
    if(spec)(async()=>{
      if(!/^[a-zA-Z0-9_-]{43}$/.test(spec.reference_blob))throw Error('The published reference has no supported Walrus blob ID.')
      const r=await fetch(LEGACY_SOUL_AGGREGATOR+'/v1/blobs/'+spec.reference_blob,{signal:abort.signal})
      if(!r.ok||Number(r.headers.get('content-length'))>artLimit)throw Error('The public reference is unavailable.')
      const blob=await r.blob()
      if(hex(await inspectPng(blob,spec.width,spec.height))!==hex(spec.reference_sha256))throw Error('The reference PNG differs from its published digest.')
      if(!abort.signal.aborted){url=URL.createObjectURL(blob);setReference(url)}
    })().catch(e=>{if(!abort.signal.aborted)setReferenceError(err(e))})
    return()=>{abort.abort();if(url)URL.revokeObjectURL(url)}
  },[spec])
  const active=!!actor&&!!auth.data?.enabled&&!busy
  async function once(action:()=>Promise<void>){
    if(flight.current)return
    flight.current=true;setBusy(true);setResult('')
    try{await action()}catch(e){setResult(err(e))}finally{flight.current=false;setBusy(false)}
  }
  async function upload(){
    if(!file||!spec||!auth.data?.enabled||!actor)return
    const owner=actor
    const assertOwner=()=>{if(getWalletAddress()!==owner)throw Error('Reconnect the wallet used for this upload.')}
    const sha=await inspectPng(file,spec.width,spec.height);assertOwner()
    const tx=await uploadSoulPayload({file,uploadType:'public',kind:'persona-sprite',walletAddress:owner,
      operationScope:'original-slot-style/'+spec.id+'/'+hex(sha),attachment:null,
      execution:{client:suiGrpcClient,getAddress:getWalletAddress,sign:async t=>{assertOwner();return signTransaction(t)}},
      confirmQuote:async quote=>{assertOwner();return requestUploadCostApproval(quote)}})
    assertOwner()
    if(tx.contentHash.replace(/^0x/,'').toLowerCase()!==hex(sha))throw Error('The certified upload differs from the selected PNG.')
    setAsset({blob:tx.blobId,sha,owner,slot:spec.id})
    if(tx.recoveryKey)await acknowledgeWalrusSingleBlobUpload({recoveryKey:tx.recoveryKey,certifyDigest:tx.certifyTxDigest})
    setResult('PNG ready. Review the Style and edition before publishing.')
  }
  async function send(action:WorkshopAction){
    if(!actor||!auth.data||!spec)return
    const scope=await originalWorkshopScope(suiGrpcClient)
    await readOriginalSlot(suiGrpcClient,scope,spec.id)
    if(action.kind!=='create'){
      const p=await readOriginalProduct(suiGrpcClient,scope,action.product,spec.id)
      if(action.kind==='list')await verifyOriginalWalletItem(suiGrpcClient,scope,action.item,actor,p)
      if(action.kind==='issue'&&(p.author!==actor||(p.cap!=='0'&&BigInt(p.issued)>=BigInt(p.cap))))throw Error('This wallet cannot issue another copy.')
    }
    if(getWalletAddress()!==actor)throw Error('Wallet changed. Review again.')
    const receipt=await signAndExecute(originalWorkshopTransaction(scope,actor,action))
    assertSuiTxSucceeded(receipt,'Item workshop')
    const digest=receipt.digest
    try{
      if(action.kind==='create'){
        const id=createdWorkshopObject(receipt,scope.product)
        await readOriginalProduct(suiGrpcClient,scope,id,spec.id)
        setProductId(id);setLookup(id)
        window.history.replaceState(null,'','?'+new URLSearchParams({slot:spec.id,product:id}))
      }else if(action.kind==='issue'){
        const id=createdWorkshopObject(receipt,scope.item)
        if(action.recipient===actor)setItem(id)
        await product.refetch();setResult('Issued '+id+' to '+action.recipient+' · '+digest);return
      }else setListing(createdWorkshopObject(receipt,scope.listing+'<'+scope.coin+'>'))
      setResult('Confirmed · '+digest)
    }catch(e){throw Error('Transaction confirmed · '+digest+'. Check its created objects before retrying. '+err(e))}
  }
  function loadSlot(){
    let id=input.trim()
    if(id.startsWith('https://')){try{id=new URL(id).searchParams.get('slot')||''}catch{setResult('Use a published slot link or ID.');return}}
    setSource(id);setProductId('');setLookup('');setFile(null);setListing('');setResult('')
    window.history.replaceState(null,'','?'+new URLSearchParams({slot:id}))
  }
  return <main className="mx-auto max-w-2xl space-y-5 p-5"><h1 className="text-2xl font-semibold">Item Workshop</h1>
    <label className="block">Public OC slot link or ID<input className={inputClass} value={input} onChange={e=>setInput(e.target.value)} disabled={busy}/></label>
    <Button onClick={loadSlot} disabled={!input||busy}>Open slot</Button>
    {(auth.error||slot.error||product.error)&&<p role="alert">{err(auth.error||slot.error||product.error)}</p>}
    {spec&&<section className="space-y-3"><h2 className="text-xl font-semibold">{spec.key}</h2>
      <p>{spec.width} × {spec.height} px · {spec.capacity} positions · {spec.required?'Required':'Optional'}</p>
      {referenceError&&<p role="status">{referenceError}</p>}
      {reference&&<div className="relative max-w-64"><img src={reference} alt="Authorized public alignment reference" className="w-full"/>{preview&&<img src={preview} alt="Style over the slot reference" className="absolute inset-0 w-full"/>}</div>}
      <label className="block">Aligned Style PNG<input className={inputClass} type="file" accept="image/png" disabled={busy} onChange={e=>{setFile(e.target.files?.[0]||null);setAsset(null)}}/></label>
      <Button disabled={!file||!active} onClick={()=>once(upload)}>Upload public PNG</Button>
      <label className="block">Fixed Style<input className={inputClass} value={style} onChange={e=>setStyle(e.target.value)} disabled={busy}/></label>
      <label className="block">Edition limit (0 for unlimited)<input className={inputClass} inputMode="numeric" value={cap} onChange={e=>setCap(e.target.value)} disabled={busy}/></label>
      <Button disabled={!active||asset?.owner!==actor||asset?.slot!==source||!style.trim()||!u64(cap)} onClick={()=>asset&&once(()=>send({kind:'create',slot:source,style:style.trim(),blob:asset.blob,sha:asset.sha,width:spec.width,height:spec.height,cap}))}>Publish fixed Style</Button>
      <label className="block">Open an existing design<input className={inputClass} value={lookup} onChange={e=>setLookup(e.target.value)} disabled={busy}/></label>
      <Button variant="outline" disabled={busy||!lookup} onClick={()=>{setProductId(lookup.trim());setItem('');setListing('')}}>Open design</Button>
    </section>}
    {design&&<section className="space-y-3"><h2 className="text-xl font-semibold">{design.style}</h2><p>{design.issued} issued · {design.cap==='0'?'Unlimited':design.cap+' total'}</p>
      {design.author===actor&&<><label className="block">Deliver to wallet<input className={inputClass} value={recipient||actor} onChange={e=>setRecipient(e.target.value)} disabled={busy}/></label>
      <Button disabled={!active||(design.cap!=='0'&&BigInt(design.issued)>=BigInt(design.cap))} onClick={()=>once(()=>send({kind:'issue',slot:source,product:design.id,recipient:recipient||actor}))}>Issue one Item</Button></>}
      <label className="block">Item in your wallet<input className={inputClass} value={item} onChange={e=>setItem(e.target.value)} disabled={busy}/></label>
      <label className="block">Sale price in atomic units<input className={inputClass} inputMode="numeric" value={price} onChange={e=>setPrice(e.target.value)} disabled={busy}/></label>
      {auth.data&&<p className="break-all">{auth.data.coin} · Platform fee 2.5%{u64(price)&&BigInt(price)>=40n?' · Seller receives '+(BigInt(price)-BigInt(price)*250n/10000n).toString()+' atomic units':''}</p>}
      <Button disabled={!active||!auth.data?.market||!item||!u64(price)||BigInt(price)<40n} onClick={()=>once(()=>send({kind:'list',product:design.id,item:item.trim(),price}))}>List this Item</Button>
    </section>}
    {listing&&<a className="underline" href={'/market?view=equipment&originalListing='+encodeURIComponent(listing)}>Open and share listing</a>}
    {result&&<p className="break-all" role="status">{result}</p>}
  </main>
}
