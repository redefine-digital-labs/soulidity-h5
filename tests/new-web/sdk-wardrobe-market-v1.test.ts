import { expect, it } from 'vitest'
import { bcs } from '@mysten/sui/bcs'
import { fromBase64 } from '@mysten/sui/utils'
import { Inputs, Transaction } from '@mysten/sui/transactions'
import { animacraftSoulDeliveryCommitment, type AnimacraftSoulDeliveryManifestV1 } from '../../packages/soulidity-sdk/src/animacraft-soul-delivery'
import { buildListAnimacraftSoulWardrobeV1Tx, buildCancelAnimacraftSoulWardrobeV1Tx,
  buildRepriceAnimacraftSoulWardrobeV1Tx, buildBuyAnimacraftSoulWardrobeV1Tx,
  animacraftWardrobeSaleQuoteCommitmentV1 } from '../../packages/soulidity-sdk/src/tx/animacraft-wardrobe-market-v1'
const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
function fixture() {
  const contents = { schema:'soulidity.animacraft-soul-delivery.v1' as const, soulId:id(1), stateId:id(2), wardrobeId:id(3),
    makerAccessPassId:id(4), owner:id(5), ownershipEpoch:'1', wardrobeRevision:'8', equipmentRevision:'9',
    equipmentCommitment:'ef'.repeat(32), passes:[], items:[], selections:[] }
  const delivery: AnimacraftSoulDeliveryManifestV1 = { ...contents, deliveryCommitment:animacraftSoulDeliveryCommitment(contents) }
  const target = { soulidityCallablePackageId:id(20), marketConfigV2Id:id(21), kioskRegistryId:id(22),
    soulTransferPolicyId:id(23), kioskPackageId:id(24) }
  const listing = { target, protocolConfigId:id(25), definitionRegistryId:id(26), soulStateId:id(2),
    provenanceBindingId:id(27), currentKioskId:id(28), currentKioskCapOnChainId:id(29), priceAtomic:10001n, delivery }
  const cancellation = { soulidityCallablePackageId:id(20), protocolConfigId:id(25), currentKioskId:id(28),
    currentKioskCapOnChainId:id(29), soulStateId:id(2), listingId:id(30), equipmentId:id(3) }
  const purchase = { target, protocolConfigId:id(25), soulStateId:id(2), provenanceBindingId:id(27), listingId:id(30),
    sellerKioskId:id(28), buyerKioskId:id(31), buyerKioskCapOnChainId:id(32), priceAtomic:10001n,
    paymentCoinObjectIds:[id(33)], delivery, quoteCommitment:'ab'.repeat(32) }
  return { listing, cancellation, purchase }
}
const calls = (tx: Transaction) => tx.getData().commands.flatMap(command => command.MoveCall ? [command.MoveCall] : [])
async function roundtrip(tx: Transaction) {
  const resolver = async (data: any, _options: unknown, next: () => Promise<void>) => {
    data.inputs = data.inputs.map((input: any) => input.UnresolvedObject
      ? Inputs.SharedObjectRef({objectId:input.UnresolvedObject.objectId, initialSharedVersion:'1', mutable:true}) : input)
    await next()
  }
  const bytes = await tx.build({ onlyTransactionKind:true, client:{core:{resolveTransactionPlugin:() => resolver}} as any })
  expect(await Transaction.fromKind(bytes).build({onlyTransactionKind:true})).toEqual(bytes)
}
it('lists the retained wardrobe and freezes the exact Runtime manifest without removal commands', async () => {
  const f = fixture(), tx = buildListAnimacraftSoulWardrobeV1Tx(f.listing)
  expect(calls(tx).map(call => call.function)).toEqual(['ensure_personal_kiosk_registered_v2',
    'list_animacraft_wardrobe_fixed_price_v1', 'finalize_soul_listing'])
  const input = tx.getData().inputs[(calls(tx)[1].arguments[10] as any).Input].Pure!.bytes
  expect(bcs.vector(bcs.u8()).parse(fromBase64(input))).toEqual(Array.from(Buffer.from(f.listing.delivery.deliveryCommitment, 'hex')))
  await roundtrip(tx)
})
it('cancels without a fee config and atomically reprices into a fresh listing', async () => {
  const f = fixture(), cancel = buildCancelAnimacraftSoulWardrobeV1Tx(f.cancellation)
  expect(calls(cancel).map(call => call.function)).toEqual(['cancel_animacraft_wardrobe_listing_v1'])
  expect(calls(cancel)[0].arguments).toHaveLength(6)
  const reprice = buildRepriceAnimacraftSoulWardrobeV1Tx({...f.listing,listingId:id(30)})
  expect(calls(reprice).map(call => call.function)).toEqual(['cancel_animacraft_wardrobe_listing_v1',
    'ensure_personal_kiosk_registered_v2','list_animacraft_wardrobe_fixed_price_v1','finalize_soul_listing'])
  await roundtrip(reprice)
})
it('buys with exact delivery and quote commitments for the same Soul', async () => {
  const f = fixture(), tx = buildBuyAnimacraftSoulWardrobeV1Tx(f.purchase)
  const call = calls(tx).at(-1)!
  expect(call.function).toBe('buy_animacraft_wardrobe_fixed_price_quoted_v1')
  expect(call.arguments).toHaveLength(14)
  await roundtrip(tx)
  await roundtrip(buildBuyAnimacraftSoulWardrobeV1Tx({...f.purchase,buyerKioskId:null,buyerKioskCapOnChainId:null}))
})
it.each(['state','delivery','quote','amount','kiosk','coins'])('rejects invalid wardrobe purchase %s', problem => {
  const f = fixture(), input = f.purchase
  if (problem === 'state') input.soulStateId = id(99)
  if (problem === 'delivery') input.delivery.deliveryCommitment = '00'.repeat(32)
  if (problem === 'quote') input.quoteCommitment = ''
  if (problem === 'amount') input.priceAtomic = 0n
  if (problem === 'kiosk') input.buyerKioskId = input.sellerKioskId
  if (problem === 'coins') input.paymentCoinObjectIds.push(input.paymentCoinObjectIds[0])
  expect(() => buildBuyAnimacraftSoulWardrobeV1Tx(input)).toThrow()
})
it('binds every exact BCS input in the wardrobe quote', () => {
  const input = { configBcs:new Uint8Array([1]),provenanceBcs:new Uint8Array([2]),stateBcs:new Uint8Array([3]),
    listingBcs:new Uint8Array([4]),deliveryBcs:new Uint8Array([5]),equipmentBcs:new Uint8Array([6]) }
  const quote = animacraftWardrobeSaleQuoteCommitmentV1(input)
  for (const key of Object.keys(input)) expect(animacraftWardrobeSaleQuoteCommitmentV1({...input,[key]:new Uint8Array([99])})).not.toBe(quote)
})
