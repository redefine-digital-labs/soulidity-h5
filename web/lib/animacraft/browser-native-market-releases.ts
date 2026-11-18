import { normalizeStructTag, parseStructTag } from '@mysten/sui/utils'
import { readNativeReceiveTarget, receiveId, type NativeReceiveTarget } from './native-receive'
import { readNativeMarketBuyTarget, type NativeMarketBuyTarget } from './native-market-buy-snapshot'

export interface BrowserNativeMarketRelease {
  stateTypeOrigin: string
  target: NativeReceiveTarget
  buyTarget: NativeMarketBuyTarget
  soulId?: string
  stateId?: string
}
function check(value: unknown, message: string): asserts value { if (!value) throw new Error(message) }
function keys(value: unknown, expected: string[]): asserts value is Record<string, any> {
  check(value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).sort().join(',') === [...expected].sort().join(','), 'Invalid approved native Market release fields.')
}
function freeze<T>(value: T): T {
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value) }
  return value
}

/** The Create tuple never supplies an implicit market release. Approved market
 * scopes are independently pinned and later resolved against real SoulState. */
export function getBrowserNativeMarketReleases(input = {
  network: process.env.NEXT_PUBLIC_SUI_NETWORK,
  json: process.env.NEXT_PUBLIC_SOULIDITY_NATIVE_MARKET_RELEASES_JSON,
}): readonly BrowserNativeMarketRelease[] {
  if (!input.json) return Object.freeze([])
  check(input.network === 'mainnet', 'Approved native Market releases require mainnet.')
  const document = JSON.parse(input.json)
  keys(document, ['schema', 'releases'])
  check(document.schema === 'soulidity.native-market-releases.v1' && Array.isArray(document.releases), 'Invalid native Market release schema.')
  const releases: BrowserNativeMarketRelease[] = []
  for (const entry of document.releases) {
    const scoped = Object.hasOwn(entry, 'soulId') || Object.hasOwn(entry, 'stateId')
    keys(entry, ['stateTypeOrigin', 'target', 'buyTarget', ...(scoped ? ['soulId', 'stateId'] : [])])
    const target = readNativeReceiveTarget({ NEXT_PUBLIC_SUI_NETWORK: input.network,
      NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID: entry.target?.soulidityOriginalPackageId,
      NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID: entry.target?.soulidityCallablePackageId,
      NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON: JSON.stringify(entry.target) })
    const state = parseStructTag(entry.stateTypeOrigin)
    check(normalizeStructTag(entry.stateTypeOrigin) === entry.stateTypeOrigin && state.module === 'soul'
      && state.name === 'SoulState' && state.typeParams.length === 0 && state.address === target.soulidityOriginalPackageId,
    'Native Market state type does not match its configured lineage.')
    keys(entry.buyTarget, ['marketConfigV2Id', 'kioskRegistryId', 'soulTransferPolicyId', 'kioskPackageId', 'paymentCoinType'])
    const buyTarget = readNativeMarketBuyTarget(target, {
      NEXT_PUBLIC_SOULIDITY_MARKET_CONFIG_V2_PACKAGE_ID: target.soulidityOriginalPackageId,
      NEXT_PUBLIC_SOULIDITY_MARKET_CONFIG_V2_ID: entry.buyTarget.marketConfigV2Id,
      NEXT_PUBLIC_SOULIDITY_KIOSK_REGISTRY_ID: entry.buyTarget.kioskRegistryId,
      NEXT_PUBLIC_SOULIDITY_SOUL_TRANSFER_POLICY_ID: entry.buyTarget.soulTransferPolicyId,
      NEXT_PUBLIC_KIOSK_PACKAGE_ID: entry.buyTarget.kioskPackageId,
      NEXT_PUBLIC_SOULIDITY_PAYMENT_COIN_TYPE: entry.buyTarget.paymentCoinType,
    })
    const release: BrowserNativeMarketRelease = { stateTypeOrigin: entry.stateTypeOrigin, target, buyTarget,
      ...(scoped ? { soulId: receiveId(entry.soulId), stateId: receiveId(entry.stateId) } : {}) }
    check(!releases.some(previous => previous.stateTypeOrigin === release.stateTypeOrigin
      && (!previous.soulId || !release.soulId || previous.soulId === release.soulId || previous.stateId === release.stateId)),
    'Approved native Market release scopes overlap.')
    releases.push(release)
  }
  return freeze(releases)
}
