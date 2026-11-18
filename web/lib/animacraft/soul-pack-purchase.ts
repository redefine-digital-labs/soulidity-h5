import { readPackGiftReceipt,packGiftIssuedBcs,type NativePackGift,type NativeGiftReceipt } from './native-pack-gift'
import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions'
import { fromBase64, toBase64, toBase58, normalizeSuiAddress } from '@mysten/sui/utils'
import { verifyTransactionSignature } from '@mysten/sui/verify'
import { blake2b } from '@noble/hashes/blake2.js'
import { profileReadStep } from '@soulidity/sdk'
import { marketBuyCanonical, marketBuyDigest, marketBuyUint64 } from './market-buy-operation'
import type { MarketBuyPaymentCoin } from './market-buy-types'
import { selectMarketPaymentCoins, recheckMarketPaymentCoins } from './market-payment-coins'
import { validateListingTransactionBytes } from './listing-transaction-validation'
import { readNativeReceiveTarget, receiveId, decodeNativeBcs, type NativeReceiveTarget } from './native-receive'
import { EquipmentReadSet } from './native-equipment'
import { EquipmentProtocolBcs } from './native-equipment-source-bcs'
import { equipmentProtocolCommitment } from './native-equipment-source'
import { readNativeSourceAuthority } from './native-source-authority'
import { readSoulPackRelease, readSoulPackTarget, readSoulPackPass, type SoulPackReleaseSnapshot, type SoulPackTargetSnapshot } from './soul-pack-read'
import { validateMarketCancelCheckpoint, type MarketCancelCheckpoint } from './market-cancel-checkpoint'
import { MAINNET_GENESIS_DIGEST } from './mainnet-chain'

export interface SoulPackPurchasePlan {
  target: NativeReceiveTarget
  wallet: string
  soulId: string
  stateId: string
  ownershipEpoch: string
  equipmentId: string
  equipmentRevision: string
  releaseId: string
  rootId: string
  rootVersion: string
  rootCommitment: number[]
  releaseCommitment: number[]
  registryId: string
  packTreasuryId: string
  protocolTreasuryId: string
  paymentCoinType: string
  priceAtomic: string
  gift?:NativePackGift
  expiresAtMs: string
}
export interface SoulPackPurchaseRecord {
  schema: 'soulidity.soul-pack-purchase.v1'
  plan: SoulPackPurchasePlan
  paymentCoins: MarketBuyPaymentCoin[]
  bytes: string
  digest: string
  expirationEpoch: string
  gasBudgetMist: string
  simulatedNetGasMist: string
  phase: 'PREPARED' | 'SIGNING' | 'SIGNED' | 'SUCCEEDED' | 'FAILED' | 'RETIRED'
  signature: string | null
  passId: string | null
  giftReceipt?:NativeGiftReceipt
  retirement?: MarketCancelCheckpoint
}
function check(value: unknown, message: string): asserts value { if (!value) throw new Error(message) }
const same = (a: unknown, b: unknown) => marketBuyCanonical(a) === marketBuyCanonical(b)
const clockId = normalizeSuiAddress('0x6')
const terminal = (record: SoulPackPurchaseRecord) => ['SUCCEEDED', 'FAILED', 'RETIRED'].includes(record.phase)
export const soulPackPurchaseKey = (wallet: string, releaseId: string, soulId: string) =>
  `soulidity.soul-pack-purchase:mainnet:${receiveId(wallet)}:${receiveId(releaseId)}:${receiveId(soulId)}`

export function buildSoulPackPurchaseTransaction(plan: SoulPackPurchasePlan, coins: MarketBuyPaymentCoin[]) {
  const free = !!plan.gift && plan.priceAtomic==='0'
  check(free ? !coins.length : coins.length>0,'Verified Pack payment coins required.')
  const tx = new Transaction()
  function payment() {
    if (free) return tx.moveCall({target:'0x2::coin::zero',typeArguments:[plan.paymentCoinType]})
    const first = tx.object(coins[0].objectId)
    if (coins.length>1) tx.mergeCoins(first,coins.slice(1).map(c=>tx.object(c.objectId)))
    return tx.splitCoins(first,[tx.pure.u64(plan.priceAtomic)])[0]
  }
  const exactPayment=payment()
  tx.moveCall({target:`${plan.target.soulidityCallablePackageId}::animacraft_pack_adapter_v1::${plan.gift?'purchase_soul_pack_with_gift_v1':'purchase_soul_pack_v1'}`,
    typeArguments:[plan.paymentCoinType],arguments:[...[plan.stateId,plan.equipmentId,plan.releaseId,plan.registryId,plan.packTreasuryId,
      plan.rootId,plan.target.protocolConfigId,plan.protocolTreasuryId,...(plan.gift?[plan.gift.product]:[])].map(id=>tx.object(id)),
      exactPayment,tx.pure.u64(plan.priceAtomic),tx.pure.u64(plan.expiresAtMs),tx.object(clockId)]})
  return tx
}

export function validateSoulPackPurchase(value: unknown): SoulPackPurchaseRecord {
  const record = structuredClone(value) as SoulPackPurchaseRecord, plan = record?.plan
  check(record?.schema === 'soulidity.soul-pack-purchase.v1' && plan, 'Unsupported Pack recovery schema.')
  plan.target = readNativeReceiveTarget({ NEXT_PUBLIC_SUI_NETWORK: 'mainnet',
    NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID: plan.target?.soulidityOriginalPackageId,
    NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID: plan.target?.soulidityCallablePackageId,
    NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON: JSON.stringify(plan.target) })
  for (const id of [plan.wallet, plan.soulId, plan.stateId, plan.equipmentId, plan.releaseId, plan.rootId,
    plan.registryId, plan.packTreasuryId, plan.protocolTreasuryId]) receiveId(id)
  for (const n of [plan.ownershipEpoch, plan.equipmentRevision, plan.rootVersion, plan.priceAtomic, plan.expiresAtMs,
    record.expirationEpoch, record.gasBudgetMist]) check(marketBuyUint64(n), 'Invalid Pack integer.')
  if (plan.gift) {
    receiveId(plan.gift.product)
    check(marketBuyUint64(plan.gift.product_epoch) && marketBuyUint64(plan.gift.pack_epoch)
      && typeof plan.gift.style_key==='string' && plan.gift.style_key.length>0,'Invalid fixed gift Style')
  }
  const free = !!plan.gift && plan.priceAtomic === '0'
  check((free || BigInt(plan.priceAtomic) > 0n) && BigInt(plan.priceAtomic) <= 1_000_000_000_000n
    && BigInt(record.gasBudgetMist) > 0n && /^-?(0|[1-9][0-9]*)$/.test(record.simulatedNetGasMist), 'Invalid Pack payment or Gas.')
  for (const hash of [plan.rootCommitment, plan.releaseCommitment]) check(Array.isArray(hash) && hash.length === 32
    && hash.every(byte => Number.isInteger(byte) && byte >= 0 && byte <= 255), 'Invalid Pack content commitment.')
  check(Array.isArray(record.paymentCoins) && (free ? record.paymentCoins.length===0 : record.paymentCoins.length>0) && record.paymentCoins.length <= 32
    && new Set(record.paymentCoins.map(coin => coin.objectId)).size === record.paymentCoins.length, 'Invalid Pack payment references.')
  for (const coin of record.paymentCoins) {
    receiveId(coin.objectId)
    check(marketBuyUint64(coin.version) && BigInt(coin.version) > 0n && marketBuyDigest(coin.digest)
      && marketBuyUint64(coin.balanceAtomic), 'Invalid Pack payment coin.')
  }
  const balance = record.paymentCoins.reduce((total, coin) => total + BigInt(coin.balanceAtomic), 0n)
  check(balance >= BigInt(plan.priceAtomic) && balance <= 18446744073709551615n, 'Pack payment coin balance mismatch.')
  check(['PREPARED', 'SIGNING', 'SIGNED', 'SUCCEEDED', 'FAILED', 'RETIRED'].includes(record.phase)
    && (record.signature === null || typeof record.signature === 'string' && record.signature.length > 0 && record.signature.length <= 32768)
    && (record.phase !== 'SIGNED' || record.signature !== null)
    && (!['PREPARED', 'SIGNING'].includes(record.phase) || record.signature === null), 'Invalid Pack recovery phase.')
  check(record.passId === null || typeof record.passId === 'string' && !!receiveId(record.passId), 'Invalid Pack receipt ID.')
  check(record.phase !== 'SUCCEEDED' || record.passId !== null, 'Verified Pack receipt required.')
  if (record.giftReceipt) {
    receiveId(record.giftReceipt.item)
    check(record.phase==='SUCCEEDED' && record.passId===record.giftReceipt.pass && plan.gift
      && record.giftReceipt.product===plan.gift.product && record.giftReceipt.style_key===plan.gift.style_key,'Saved Pack gift receipt mismatch')
  }
  if (plan.gift && record.phase==='SUCCEEDED') check(record.giftReceipt,'Verified gift receipt required')
  check((record.phase === 'RETIRED') === Boolean(record.retirement), 'Pack retirement checkpoint required.')
  if (record.retirement) validateMarketCancelCheckpoint(record.retirement, record.expirationEpoch)
  const owned = new Set(record.paymentCoins.map(coin => coin.objectId))
  validateListingTransactionBytes(record, { owner: plan.wallet,
    expected: buildSoulPackPurchaseTransaction(plan, record.paymentCoins), owned,
    mutable: new Set([plan.equipmentId, plan.releaseId, plan.packTreasuryId, plan.protocolTreasuryId,...(plan.gift?[plan.gift.product]:[])]), forbidden: [plan.soulId] })
  const data = Transaction.from(fromBase64(record.bytes)).getData()
  check(data.gasData.budget === record.gasBudgetMist, 'Reviewed Pack Gas budget changed.')
  for (const coin of record.paymentCoins) {
    const ref = data.inputs.find(input => input.Object?.ImmOrOwnedObject?.objectId === coin.objectId)?.Object?.ImmOrOwnedObject
    check(ref?.version === coin.version && ref.digest === coin.digest, 'Pack payment reference changed.')
  }
  return record
}

export function createSoulPackPurchaseStore(storage: Storage) {
  return {
    read(key: string) { const text = storage.getItem(key); return text === null ? null : validateSoulPackPurchase(JSON.parse(text)) },
    write(key: string, value: SoulPackPurchaseRecord) {
      const record = validateSoulPackPurchase(value)
      check(key === soulPackPurchaseKey(record.plan.wallet, record.plan.releaseId, record.plan.soulId), 'Pack recovery scope changed.')
      const text = JSON.stringify(record); storage.setItem(key, text)
      check(storage.getItem(key) === text, 'Pack recovery could not be saved.')
    },
    archive(key: string, value: SoulPackPurchaseRecord) {
      check(terminal(value), 'Query the original Pack transaction before replacing it.')
      const record = validateSoulPackPurchase(value), archive = `${key}:history:${record.digest}`
      check(key === soulPackPurchaseKey(record.plan.wallet, record.plan.releaseId, record.plan.soulId), 'Pack history scope changed.')
      storage.setItem(archive, JSON.stringify(record))
      check(storage.getItem(archive) === JSON.stringify(record), 'Pack history could not be saved.')
    },
  }
}

/** Preparation produces a reviewable exact packet. It never opens a wallet or
 * submits. Recovery uses the saved plan and digest, including older callables. */
export function createSoulPackPurchaseAdapter(params: {
  client: SuiGrpcClient
  getWallet: () => string | null
  sign: (tx: Transaction) => Promise<{ bytes: string; signature: string }>
}) {
  const { client } = params
  const bounded = <T>(work: () => PromiseLike<T>) => profileReadStep(AbortSignal.timeout(45000), work)
  const wallet = (expected: string) => check(params.getWallet() === expected, 'Reconnect the wallet that prepared this Pack purchase.')
  async function prepare(pack: SoulPackReleaseSnapshot, selected: SoulPackTargetSnapshot) {
    wallet(selected.owner)
    check(pack.target.soulPackWritesEnabled === true, 'Soul-bound Pack signing is awaiting the verified production release.')
    const freshPack = await bounded(() => readSoulPackRelease(client, pack.target, pack.release.id))
    const freshSoul = await bounded(() => readSoulPackTarget(client, freshPack, {
      soulId: selected.soulId, stateId: selected.stateId, wallet: selected.owner }))
    check(same(freshPack, pack) && same(freshSoul, selected), 'The Pack, Soul or quote changed. Refresh before preparing.')
    check(freshPack.policy === 'soul-bound' && freshPack.active && freshSoul.compatible && !freshSoul.listed
      && freshSoul.equipmentId && freshSoul.revision !== null && !freshSoul.pass && freshSoul.sourceCurrent,
    'The selected Soul cannot purchase this Pack in its current state.')
    const reads = new EquipmentReadSet(client), authority = await bounded(() => readNativeSourceAuthority(client, pack.target))
    check(authority.native?.package?.modules.some(module => module.name === 'animacraft_pack_adapter_v1'), 'Soul-bound Pack adapter is unavailable.')
    const protocol = decodeNativeBcs(EquipmentProtocolBcs, await reads.read(pack.target.protocolConfigId,
      authority.origin('core', 'protocol_config_v8', 'ProtocolConfigV8'), 3))
    check(protocol.enabled && protocol.treasury_id && same(protocol.commitment, equipmentProtocolCommitment(protocol)), 'Current Pack protocol configuration unavailable.')
    const clock = decodeNativeBcs(bcs.struct('Clock', { id: bcs.Address, timestamp_ms: bcs.u64() }),
      await reads.read(clockId, '0x2::clock::Clock', 3))
    check(clock.id === clockId, 'Current chain clock unavailable.')
    const plan: SoulPackPurchasePlan = { target: structuredClone(pack.target), wallet: selected.owner,
      soulId: selected.soulId, stateId: selected.stateId, ownershipEpoch: selected.ownershipEpoch,
      equipmentId: freshSoul.equipmentId, equipmentRevision: freshSoul.revision,
      rootId: pack.root.id, rootVersion: pack.release.root_version, rootCommitment: [...pack.release.root_content_commitment],
      releaseId: pack.release.id, releaseCommitment: [...pack.release.content_commitment], registryId: pack.registry.id,
      packTreasuryId: pack.release.treasury_id, protocolTreasuryId: protocol.treasury_id,
      paymentCoinType: pack.paymentCoinType, priceAtomic: pack.release.access_price_atomic,
      ...(pack.gift?{gift:pack.gift}:{}), expiresAtMs: String(BigInt(clock.timestamp_ms) + 15n * 60n * 1000n) }
    const coins = plan.gift && plan.priceAtomic==='0' ? [] : await selectMarketPaymentCoins(client, { owner: plan.wallet, paymentCoinType: plan.paymentCoinType, priceAtomic: plan.priceAtomic })
    const tx = buildSoulPackPurchaseTransaction(plan, coins)
    const data = tx.getData()
    const pinned = Transaction.from(JSON.stringify({ ...data, inputs: data.inputs.map(input => {
      const coin = coins.find(coin => coin.objectId === input.UnresolvedObject?.objectId)
      return coin ? { Object: { ImmOrOwnedObject: { objectId: coin.objectId, version: coin.version, digest: coin.digest } } } : input
    }) }))
    const { response } = await client.ledgerService.getEpoch({ readMask: { paths: ['epoch'] } })
    check(response.epoch?.epoch !== undefined, 'Current epoch unavailable.')
    const expirationEpoch = String(response.epoch.epoch + 1n)
    pinned.setSender(plan.wallet); pinned.setExpiration({ Epoch: expirationEpoch })
    const bytes = await bounded(() => pinned.build({ client }))
    const record = { schema: 'soulidity.soul-pack-purchase.v1' as const, plan, paymentCoins: coins, bytes: toBase64(bytes),
      digest: TransactionDataBuilder.getDigestFromBytes(bytes), expirationEpoch,
      gasBudgetMist: String(Transaction.from(bytes).getData().gasData.budget), simulatedNetGasMist: '0',
      phase: 'PREPARED' as const, signature: null, passId: null }
    record.simulatedNetGasMist = await simulate(record)
    await recheckMarketPaymentCoins(client, { owner: plan.wallet, paymentCoinType: plan.paymentCoinType }, coins)
    wallet(plan.wallet)
    return validateSoulPackPurchase(record)
  }
  async function simulate(record: SoulPackPurchaseRecord) {
    const { response } = await bounded(() => client.transactionExecutionService.simulateTransaction({
      transaction: { bcs: { value: fromBase64(record.bytes) } }, checks: 0, doGasSelection: false,
      readMask: { paths: ['transaction.transaction.bcs', 'transaction.effects.status', 'transaction.effects.gas_used'] },
    }))
    const result = response.transaction, gas = result?.effects?.gasUsed
    check(result?.transaction?.bcs?.value && toBase64(result.transaction.bcs.value) === record.bytes
      && result.effects?.status?.success === true && gas && gas.computationCost !== undefined
      && gas.storageCost !== undefined && gas.storageRebate !== undefined, 'Exact Pack simulation failed.')
    return String(gas.computationCost + gas.storageCost - gas.storageRebate)
  }
  async function preflight(record: SoulPackPurchaseRecord) {
    validateSoulPackPurchase(record); wallet(record.plan.wallet)
    check(record.plan.target.soulPackWritesEnabled, 'Pack signing is unavailable for this saved release.')
    const pack = await bounded(() => readSoulPackRelease(client, record.plan.target, record.plan.releaseId))
    const selected = await bounded(() => readSoulPackTarget(client, pack, {
      soulId: record.plan.soulId, stateId: record.plan.stateId, wallet: record.plan.wallet }))
    check(pack.active && pack.policy === 'soul-bound' && selected.compatible && !selected.listed && !selected.pass
      && selected.sourceCurrent && selected.ownershipEpoch === record.plan.ownershipEpoch
      && selected.equipmentId === record.plan.equipmentId && selected.revision === record.plan.equipmentRevision
      && pack.release.access_price_atomic === record.plan.priceAtomic
      && pack.root.id === record.plan.rootId && pack.release.root_version === record.plan.rootVersion
      && pack.registry.id === record.plan.registryId && pack.release.treasury_id === record.plan.packTreasuryId
      && pack.paymentCoinType === record.plan.paymentCoinType
      && same(pack.gift??null,record.plan.gift??null)
      && same(pack.release.root_content_commitment, record.plan.rootCommitment)
      && same(pack.release.content_commitment, record.plan.releaseCommitment), 'The Soul, Pack or exact quote changed. Query the original transaction.')
    await recheckMarketPaymentCoins(client, { owner: record.plan.wallet, paymentCoinType: record.plan.paymentCoinType }, record.paymentCoins)
    await simulate(record); wallet(record.plan.wallet)
  }
  return { prepare, preflight, query: (record: SoulPackPurchaseRecord) => querySoulPackPurchase(client, record),
    async sign(record: SoulPackPurchaseRecord) {
      check(['PREPARED', 'SIGNING'].includes(record.phase), 'Query the original Pack transaction before signing.')
      await preflight(record)
      const signed = await params.sign(Transaction.from(fromBase64(record.bytes)))
      check(signed.bytes === record.bytes, 'Wallet changed the reviewed Pack bytes.')
      await verifyTransactionSignature(fromBase64(record.bytes), signed.signature, { address: record.plan.wallet, client })
      return signed
    },
    async submit(record: SoulPackPurchaseRecord) {
      check(record.phase === 'SIGNED' && record.signature, 'A saved holder signature is required.')
      await preflight(record)
      await verifyTransactionSignature(fromBase64(record.bytes), record.signature, { address: record.plan.wallet, client })
      return bounded(() => client.core.executeTransaction({ transaction: fromBase64(record.bytes), signatures: [record.signature!] }))
    },
  }
}

const EventBcs = bcs.struct('Event', { package_id: bcs.Address, transaction_module: bcs.string(), sender: bcs.Address,
  type_: bcs.StructTag, contents: bcs.vector(bcs.u8()) })
const EventsBcs = bcs.struct('TransactionEvents', { data: bcs.vector(EventBcs) })
const IssuedBcs = bcs.struct('SoulPackPassIssuedV1', { pass_id: bcs.Address, soul_id: bcs.Address, soul_state_id: bcs.Address,
  release_id: bcs.Address, buyer: bcs.Address, paid_atomic: bcs.u64(), legacy_pass_id: bcs.option(bcs.Address), commitment: bcs.vector(bcs.u8()) })
export async function querySoulPackPurchase(client: SuiGrpcClient, value: SoulPackPurchaseRecord): Promise<
  { status: 'MISSING' | 'PENDING' | 'FAILED' } | { status: 'SUCCEEDED'; passId: string; checkpoint: string; giftReceipt?:NativeGiftReceipt }> {
  const record = validateSoulPackPurchase(value), plan = record.plan
  const signal = AbortSignal.timeout(45000)
  const { response: service } = await profileReadStep(signal, () => client.ledgerService.getServiceInfo({}))
  check(service.chainId === MAINNET_GENESIS_DIGEST, 'Mainnet Pack recovery required.')
  let found
  try { found = (await profileReadStep(signal, () => client.ledgerService.getTransaction({ digest: record.digest,
    readMask: { paths: ['digest', 'transaction.bcs', 'effects.bcs', 'effects.status', 'checkpoint', 'events'] } }))).response.transaction }
  catch (error) { if (error && typeof error === 'object' && 'code' in error && error.code === 'NOT_FOUND') return { status: 'MISSING' }; throw error }
  check(found?.digest === record.digest && found.transaction?.bcs?.value && toBase64(found.transaction.bcs.value) === record.bytes
    && found.effects?.bcs?.value, 'Original Pack transaction evidence mismatch.')
  const effects = decodeNativeBcs(bcs.TransactionEffects, found.effects.bcs.value)
  const result = effects.V2 ?? effects.V1
  check(result?.transactionDigest === record.digest && found.effects.status?.success === (result.status.$kind === 'Success'), 'Original Pack effects mismatch.')
  if (found.checkpoint === undefined) return { status: 'PENDING' }
  if (result.status.$kind === 'Failure') return { status: 'FAILED' }
  check(result.status.$kind === 'Success', 'Original Pack execution status unavailable.')
  const authority = await readNativeSourceAuthority(client, plan.target), eventType = parseEventOrigin(authority.rt('SoulPackPassIssuedV1'))
  const eventBytes = found.events?.bcs?.value
  check(eventBytes && eventBytes.length <= 65_536, 'Original Pack events unavailable.')
  const events = decodeNativeBcs(EventsBcs, eventBytes)
  const hash = toBase58(blake2b(new Uint8Array([...new TextEncoder().encode('TransactionEvents::'), ...eventBytes]), { dkLen: 32 }))
  check(found.events?.digest === hash && result.eventsDigest === hash, 'Pack events digest mismatch.')
  const matches = events.data.filter(event => event.type_.address === eventType && event.type_.module === 'runtime_v8'
    && event.type_.name === 'SoulPackPassIssuedV1' && event.type_.typeParams.length === 0)
  check(matches.length === 1, 'Unique original Pack issuance event required.')
  const event = matches[0], receipt = decodeNativeBcs(IssuedBcs, Uint8Array.from(event.contents))
  check(event.package_id === plan.target.runtime?.callablePackageId && event.transaction_module === 'runtime_v8'
    && event.sender === plan.wallet && receipt.soul_id === plan.soulId && receipt.soul_state_id === plan.stateId
    && receipt.release_id === plan.releaseId && receipt.buyer === plan.wallet && receipt.paid_atomic === plan.priceAtomic
    && receipt.legacy_pass_id === null, 'Original Pack issuance receipt mismatch.')
  const reads = new EquipmentReadSet(client), release = (await readSoulPackRelease(client, plan.target, plan.releaseId, reads)).release
  const pass = await readSoulPackPass(reads, { runtimeType: authority.rt, protocolConfigId: plan.target.protocolConfigId,
    soulId: plan.soulId, stateId: plan.stateId, release })
  check(pass && pass.id === receipt.pass_id && pass.buyer === plan.wallet && pass.paid_atomic === plan.priceAtomic
    && same(pass.commitment, receipt.commitment), 'Original Pack receipt and current Soul entitlement disagree.')
  const giftReceipt=await readPackGiftReceipt(reads,authority,plan.releaseId,plan.soulId,pass.id)
  if (plan.gift) {
    const giftOrigin=parseEventOrigin(authority.rt('PackGiftIssuedV1'))
    const gifts=events.data.filter(e=>e.type_.module==='runtime_v8' && e.type_.address===giftOrigin && e.type_.name==='PackGiftIssuedV1' && !e.type_.typeParams.length)
    check(gifts.length===1 && gifts[0].package_id===plan.target.runtime?.callablePackageId && gifts[0].transaction_module==='runtime_v8' && gifts[0].sender===plan.wallet,'Original gift issuance event unavailable')
    const issued=decodeNativeBcs(packGiftIssuedBcs,Uint8Array.from(gifts[0].contents))
    check(issued.soul_id===plan.soulId && issued.release===plan.releaseId && giftReceipt && same(issued.receipt,giftReceipt)
      && giftReceipt.product===plan.gift.product && giftReceipt.style_key===plan.gift.style_key,'Original gift event and receipt disagree')
  } else check(!giftReceipt,'Unexpected Pack gift receipt')
  await reads.verify()
  return { status: 'SUCCEEDED',...(giftReceipt?{giftReceipt}:{}), passId: pass.id, checkpoint: String(found.checkpoint) }
}
const parseEventOrigin = (type: string) => type.split('::')[0]
