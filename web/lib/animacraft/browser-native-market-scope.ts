import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { normalizeStructTag } from '@mysten/sui/utils'
import { EquipmentReadSet } from './native-equipment'
import { boundedNativeMarketClient, type BrowserNativeMarketConfig } from './browser-native-market-read'
import { createNativeReceiveClient, decodeNativeBcs, NativeReceiveError, NativeSoulStateBcs,
  readNativeReceiveTarget, receiveId } from './native-receive'
import { readNativeMarketBuyTarget } from './native-market-buy-snapshot'
import { getBrowserNativeMarketReleases, type BrowserNativeMarketRelease } from './browser-native-market-releases'
import { MAINNET_GENESIS_DIGEST } from './mainnet-chain'

export type { BrowserNativeMarketRelease } from './browser-native-market-releases'

function check(value: unknown, message: string): asserts value {
  if (!value) throw new NativeReceiveError('NATIVE_MARKET_SCOPE_UNAVAILABLE', message, 503)
}

/** Route new intents using the actual shared SoulState and an explicitly
 * admitted release. The caller supplies its captured public release registry. */
export async function resolveBrowserNativeMarketConfig(input: {
  soulId: string
  stateId: string
  releases?: readonly BrowserNativeMarketRelease[]
  signal?: AbortSignal
}, dependencies: { client?: (signal: AbortSignal) => SuiGrpcClient } = {}): Promise<BrowserNativeMarketConfig> {
  const { signal: callerSignal, ...request } = input
  const value = structuredClone({ ...request, releases:request.releases ?? getBrowserNativeMarketReleases() })
  receiveId(value.soulId)
  receiveId(value.stateId)
  const signal = callerSignal ? AbortSignal.any([callerSignal, AbortSignal.timeout(25000)]) : AbortSignal.timeout(25000)
  const client = boundedNativeMarketClient((dependencies.client ?? createNativeReceiveClient)(signal), signal)
  check((await client.core.getChainIdentifier()).chainIdentifier === MAINNET_GENESIS_DIGEST, 'Mainnet RPC identity mismatch')
  const { response } = await client.ledgerService.getObject({ objectId: value.stateId,
    readMask: { paths: ['object_id', 'version', 'digest', 'owner', 'object_type', 'contents'] } })
  const object = response.object
  check(object?.objectId === value.stateId && object.objectType, 'Exact SoulState is unavailable')
  const type = normalizeStructTag(object.objectType)
  check(Array.isArray(value.releases), 'Admitted market releases are unavailable')
  const candidates = value.releases.filter(release => release.stateTypeOrigin === type
    && (release.soulId === undefined || release.soulId === value.soulId)
    && (release.stateId === undefined || release.stateId === value.stateId))
  check(candidates.length === 1, 'A unique admitted market release for this Soul is required')
  const release = candidates[0]
  const target = readNativeReceiveTarget({ NEXT_PUBLIC_SUI_NETWORK: 'mainnet',
    NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID: release.target.soulidityOriginalPackageId,
    NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID: release.target.soulidityCallablePackageId,
    NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON: JSON.stringify(release.target) })
  check(type === `${target.soulidityOriginalPackageId}::soul::SoulState`, 'SoulState type differs from the admitted release')
  const reads = new EquipmentReadSet(client)
  const state = decodeNativeBcs(NativeSoulStateBcs, reads.accept(object, value.stateId, type, 3))
  check(state.id === value.stateId && state.soul_id === value.soulId, 'Soul and SoulState scope mismatch')
  const buyTarget = readNativeMarketBuyTarget(target, {
    NEXT_PUBLIC_SOULIDITY_MARKET_CONFIG_V2_PACKAGE_ID: target.soulidityOriginalPackageId,
    NEXT_PUBLIC_SOULIDITY_MARKET_CONFIG_V2_ID: release.buyTarget.marketConfigV2Id,
    NEXT_PUBLIC_SOULIDITY_KIOSK_REGISTRY_ID: release.buyTarget.kioskRegistryId,
    NEXT_PUBLIC_SOULIDITY_SOUL_TRANSFER_POLICY_ID: release.buyTarget.soulTransferPolicyId,
    NEXT_PUBLIC_KIOSK_PACKAGE_ID: release.buyTarget.kioskPackageId,
    NEXT_PUBLIC_SOULIDITY_PAYMENT_COIN_TYPE: release.buyTarget.paymentCoinType,
  })
  await reads.verify()
  signal.throwIfAborted()
  return Object.freeze({ target:Object.freeze(target), buyTarget:Object.freeze(buyTarget) })
}
