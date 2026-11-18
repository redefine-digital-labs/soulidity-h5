import { Transaction } from '@mysten/sui/transactions'
import { fromHex, toHex } from '@mysten/sui/utils'
import { blake2b } from '@noble/hashes/blake2.js'
import { validateAnimacraftSoulDeliveryManifest, type AnimacraftSoulDeliveryManifestV1 } from '../animacraft-soul-delivery'
import type { AnimacraftV8SoulListingScope, AnimacraftV8SoulPurchase } from './animacraft-market-v8'
import { buildExactPaymentCoin } from './buy'
import { buildBuyerKioskArgs, finishBuyerKioskArgs } from './shared'

export interface AnimacraftSoulWardrobeListingV1 extends AnimacraftV8SoulListingScope {
  protocolConfigId: string
  definitionRegistryId: string
  priceAtomic: bigint
  delivery: AnimacraftSoulDeliveryManifestV1
}
export interface AnimacraftSoulWardrobeCancellationV1 {
  soulidityCallablePackageId: string
  protocolConfigId: string
  currentKioskId: string
  currentKioskCapOnChainId: string
  soulStateId: string
  listingId: string
  equipmentId: string
}
function check(value: unknown, message: string): asserts value {
  if (!value) throw new Error(`Wardrobe market: ${message}`)
}
function id(value: unknown): asserts value is string {
  check(typeof value === 'string' && /^0x[0-9a-f]{64}$/.test(value) && !/^0x0+$/.test(value), 'canonical nonzero ID required')
}
function amount(value: unknown): asserts value is bigint {
  check(typeof value === 'bigint' && value > 0n && value <= (1n << 64n) - 1n, 'positive exact u64 price required')
}
function commitment(value: unknown): asserts value is string {
  check(typeof value === 'string' && /^[0-9a-f]{64}$/.test(value), 'exact 32-byte commitment required')
}
function call(packageId: string, name: string): `${string}::${string}::${string}` {
  return `${packageId}::market::${name}`
}

export function appendListAnimacraftSoulWardrobeV1(tx: Transaction, input: AnimacraftSoulWardrobeListingV1): void {
  const value = structuredClone(input)
  const delivery = validateAnimacraftSoulDeliveryManifest(value.delivery)
  for (const key of ['soulidityCallablePackageId', 'marketConfigV2Id', 'kioskRegistryId',
    'soulTransferPolicyId', 'kioskPackageId'] as const) id(value.target[key])
  for (const field of ['protocolConfigId', 'definitionRegistryId', 'soulStateId', 'provenanceBindingId',
    'currentKioskId', 'currentKioskCapOnChainId'] as const) id(value[field])
  amount(value.priceAtomic)
  check(delivery.stateId === value.soulStateId, 'delivery belongs to another SoulState')
  const runtime = value.target
  tx.moveCall({ target: call(runtime.soulidityCallablePackageId, 'ensure_personal_kiosk_registered_v2'), arguments: [
    tx.object(runtime.marketConfigV2Id), tx.object(runtime.kioskRegistryId), tx.object(value.currentKioskCapOnChainId),
  ] })
  const listing = tx.moveCall({ target: call(runtime.soulidityCallablePackageId, 'list_animacraft_wardrobe_fixed_price_v1'), arguments: [
    tx.object(runtime.marketConfigV2Id), tx.object(runtime.kioskRegistryId), tx.object(value.provenanceBindingId),
    tx.object(value.protocolConfigId), tx.object(value.definitionRegistryId), tx.object(delivery.wardrobeId),
    tx.object(value.currentKioskId), tx.object(value.currentKioskCapOnChainId), tx.object(value.soulStateId),
    tx.pure.u64(value.priceAtomic), tx.pure.vector('u8', fromHex(delivery.deliveryCommitment)),
  ] })
  tx.moveCall({ target: call(runtime.soulidityCallablePackageId, 'finalize_soul_listing'), arguments: [listing] })
}

/** Listing freezes the same equipment and custody manifest in the native ABI. */
export function buildListAnimacraftSoulWardrobeV1Tx(input: AnimacraftSoulWardrobeListingV1): Transaction {
  const tx = new Transaction()
  appendListAnimacraftSoulWardrobeV1(tx, input)
  return tx
}

export function appendCancelAnimacraftSoulWardrobeV1(tx: Transaction, input: AnimacraftSoulWardrobeCancellationV1): void {
  const value = structuredClone(input)
  for (const key of ['soulidityCallablePackageId', 'protocolConfigId', 'currentKioskId', 'currentKioskCapOnChainId',
    'soulStateId', 'listingId', 'equipmentId'] as const) id(value[key])
  tx.moveCall({ target: call(value.soulidityCallablePackageId, 'cancel_animacraft_wardrobe_listing_v1'), arguments: [
    tx.object(value.currentKioskId), tx.object(value.currentKioskCapOnChainId), tx.object(value.soulStateId),
    tx.object(value.listingId), tx.object(value.equipmentId), tx.object(value.protocolConfigId),
  ] })
}

export function buildCancelAnimacraftSoulWardrobeV1Tx(input: AnimacraftSoulWardrobeCancellationV1): Transaction {
  const tx = new Transaction()
  appendCancelAnimacraftSoulWardrobeV1(tx, input)
  return tx
}

export function buildRepriceAnimacraftSoulWardrobeV1Tx(input: AnimacraftSoulWardrobeListingV1 & { listingId: string }): Transaction {
  const value = structuredClone(input)
  id(value.listingId)
  const tx = new Transaction()
  appendCancelAnimacraftSoulWardrobeV1(tx, { ...value,
    soulidityCallablePackageId: value.target.soulidityCallablePackageId, equipmentId: value.delivery.wardrobeId })
  appendListAnimacraftSoulWardrobeV1(tx, value)
  return tx
}

export function buildBuyAnimacraftSoulWardrobeV1Tx(input: AnimacraftV8SoulPurchase & {
  protocolConfigId: string
  delivery: AnimacraftSoulDeliveryManifestV1
  quoteCommitment: string
}): Transaction {
  const value = structuredClone(input)
  const delivery = validateAnimacraftSoulDeliveryManifest(value.delivery)
  for (const key of ['soulidityCallablePackageId', 'marketConfigV2Id', 'kioskRegistryId',
    'soulTransferPolicyId', 'kioskPackageId'] as const) id(value.target[key])
  for (const field of ['protocolConfigId', 'soulStateId', 'provenanceBindingId', 'listingId', 'sellerKioskId'] as const) id(value[field])
  amount(value.priceAtomic)
  commitment(value.quoteCommitment)
  check(value.soulStateId === delivery.stateId, 'delivery belongs to another SoulState')
  check((value.buyerKioskId == null) === (value.buyerKioskCapOnChainId == null), 'buyer Kiosk and cap must be provided together')
  if (value.buyerKioskId != null) {
    id(value.buyerKioskId)
    id(value.buyerKioskCapOnChainId)
    check(value.buyerKioskId !== value.sellerKioskId, 'buyer and seller Kiosks must differ')
  }
  check(Array.isArray(value.paymentCoinObjectIds) && value.paymentCoinObjectIds.length > 0
    && new Set(value.paymentCoinObjectIds).size === value.paymentCoinObjectIds.length, 'distinct payment Coins required')
  value.paymentCoinObjectIds.forEach(id)
  const runtime = value.target
  const tx = new Transaction()
  const buyer = buildBuyerKioskArgs(tx, { buyerKioskId: value.buyerKioskId, buyerKioskCapOnChainId: value.buyerKioskCapOnChainId,
    runtime: { packageId: runtime.soulidityCallablePackageId, marketConfigId: runtime.marketConfigV2Id,
      kioskRegistryId: runtime.kioskRegistryId, kioskPackageId: runtime.kioskPackageId } })
  const payment = buildExactPaymentCoin(tx, value.paymentCoinObjectIds, value.priceAtomic)
  tx.moveCall({ target: call(runtime.soulidityCallablePackageId, 'buy_animacraft_wardrobe_fixed_price_quoted_v1'), arguments: [
    tx.object(runtime.marketConfigV2Id), tx.object(runtime.kioskRegistryId), tx.object(runtime.soulTransferPolicyId),
    tx.object(value.provenanceBindingId), tx.object(value.protocolConfigId), tx.object(delivery.wardrobeId),
    tx.object(value.sellerKioskId), buyer.buyerKiosk, buyer.buyerKioskCap, tx.object(value.soulStateId), tx.object(value.listingId),
    tx.pure.vector('u8', fromHex(delivery.deliveryCommitment)), tx.pure.vector('u8', fromHex(value.quoteCommitment)), payment,
  ] })
  finishBuyerKioskArgs(tx, buyer)
  return tx
}

export function animacraftWardrobeSaleQuoteCommitmentV1(input: {
  configBcs: Uint8Array; provenanceBcs: Uint8Array; stateBcs: Uint8Array; listingBcs: Uint8Array
  deliveryBcs: Uint8Array; equipmentBcs: Uint8Array
}): string {
  const parts = [new TextEncoder().encode('soulidity.animacraft-wardrobe-sale-quote.v1'), input.configBcs,
    input.provenanceBcs, input.stateBcs, input.listingBcs, input.deliveryBcs, input.equipmentBcs]
  check(parts.every(part => part instanceof Uint8Array && part.length > 0), 'exact nonempty quote BCS required')
  const bytes = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let offset = 0
  for (const part of parts) {
    bytes.set(part, offset)
    offset += part.length
  }
  return toHex(blake2b(bytes, { dkLen: 32 }))
}
