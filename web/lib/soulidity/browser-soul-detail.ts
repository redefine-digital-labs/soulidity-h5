import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { fromBase58, toBase64, toHex } from '@mysten/sui/utils'
import {
  getPersonalKioskCapTypePackageAddress, OFFICIAL_MAINNET_PERSONAL_KIOSK_CAP_TYPE_PACKAGE_ID, profileReadStep, readSoulPublicSnapshotBySoulId,
  readSoulDetailState, readSoulPublicListing, SOUL_PUBLIC_MAX_SOUL_BYTES, SOUL_PUBLIC_USDC_TYPE,
} from '@soulidity/sdk'
import { getBrowserNativeReceiveTarget } from '@/lib/animacraft/browser-native-config'
import { createNativeReceiveClient, receiveId, type NativeReceiveTarget } from '@/lib/animacraft/native-receive'
import { MAINNET_GENESIS_DIGEST } from '@/lib/animacraft/mainnet-chain'
import { collectionCommandRaw } from '../collections/collection-command-plan'
import { historicalMoveObjectType } from '../sui/historical-object'
import { readBrowserSoulCustody, type BrowserSoulListingScan } from './browser-soul-custody'
import { resolveBrowserNativeListingDeployment } from './browser-native-listing-authority'
import { assertLegacySoulReadTarget, attestLegacySoulReadPackage, getBrowserLegacySoulReadTarget, LEGACY_SOUL_KIND_REGISTRY,
  LEGACY_SOUL_KIOSK_REGISTRY, LEGACY_SOUL_MARKET_CONFIG, LEGACY_SOUL_PACKAGE } from './browser-legacy-soul-read'
import { composeChainSoulDetail } from './soul-detail-model'

export interface BrowserSoulDetailConfig {
  native: NativeReceiveTarget
  legacyReadOnly?: true
  chainIdentifier: string; marketConfigId: string; kindRegistryId: string; kioskRegistryId: string
  personalKioskTypePackageId: string; paymentCoinType: string; discoveryEndpoint: string | null
}

export type SoulDetailMarketPolicy = 'required' | 'optional'

/** Exact public fields of the one release. No checked-in deployment manifest,
 * server env, SQL, local receipt, or old package is a fallback for a deep link. */
export function getBrowserSoulDetailConfig(marketPolicy: SoulDetailMarketPolicy = 'required'): BrowserSoulDetailConfig {
  const config = {
    native: getBrowserNativeReceiveTarget(),
    chainIdentifier: toHex(fromBase58(MAINNET_GENESIS_DIGEST).subarray(0, 4)),
    marketConfigId: process.env.NEXT_PUBLIC_SOULIDITY_MARKET_CONFIG_V2_ID ?? '',
    kindRegistryId: receiveId(process.env.NEXT_PUBLIC_SOULIDITY_KIND_REGISTRY_ID),
    kioskRegistryId: receiveId(process.env.NEXT_PUBLIC_SOULIDITY_KIOSK_REGISTRY_ID),
    personalKioskTypePackageId: getPersonalKioskCapTypePackageAddress(),
    paymentCoinType: process.env.NEXT_PUBLIC_SOULIDITY_PAYMENT_COIN_TYPE ?? '',
    discoveryEndpoint: process.env.NEXT_PUBLIC_SUI_GRAPHQL_URL ?? null,
  }
  if (marketPolicy === 'required') assertMarketConfig(config)
  return config
}

function assertMarketConfig(config: BrowserSoulDetailConfig) {
  receiveId(config.marketConfigId)
  if (config.paymentCoinType !== SOUL_PUBLIC_USDC_TYPE) throw new Error('SOUL_DETAIL_PAYMENT_TYPE_INVALID')
}

function legacyDetailConfig(target: NativeReceiveTarget): BrowserSoulDetailConfig {
  assertLegacySoulReadTarget(target)
  return { native: target, legacyReadOnly: true, chainIdentifier: toHex(fromBase58(MAINNET_GENESIS_DIGEST).subarray(0, 4)),
    kindRegistryId: LEGACY_SOUL_KIND_REGISTRY, kioskRegistryId: LEGACY_SOUL_KIOSK_REGISTRY, marketConfigId: LEGACY_SOUL_MARKET_CONFIG,
    personalKioskTypePackageId: OFFICIAL_MAINNET_PERSONAL_KIOSK_CAP_TYPE_PACKAGE_ID, paymentCoinType: SOUL_PUBLIC_USDC_TYPE,
    discoveryEndpoint: process.env.NEXT_PUBLIC_SUI_GRAPHQL_URL ?? null }
}

export function getBrowserLegacySoulDetailConfig() {
  const target = getBrowserLegacySoulReadTarget()
  return target ? legacyDetailConfig(target) : null
}

type ReleaseRoute = { config: BrowserSoulDetailConfig | null; error: string | null }
export type BrowserSoulDetailRoutes = {
  currentTypeOrigin: string | null
  current: ReleaseRoute
  legacy: ReleaseRoute
}

function selectSoulDetailRoute(objectType: string, routes: BrowserSoulDetailRoutes) {
  const { current, legacy } = routes
  if (objectType === LEGACY_SOUL_PACKAGE + '::soul::Soul') {
    if (!legacy.config) throw new Error(legacy.error ?? 'Historical Soul reading is unavailable for this release.')
    if (!legacy.config.legacyReadOnly) throw new Error('Historical Soul profile must be read-only.')
    return legacy.config
  }
  const currentOrigin = current.config?.native.soulidityOriginalPackageId ?? routes.currentTypeOrigin
  if (currentOrigin === null || objectType !== currentOrigin + '::soul::Soul') {
    throw new Error('This Soul belongs to a package that this release does not support.')
  }
  if (!current.config) throw new Error(current.error ?? 'Current Soul reading is unavailable for this release.')
  if (current.config.legacyReadOnly) throw new Error('Current Soul profile cannot use the historical read-only release.')
  return current.config
}

type Dependencies = {
  client?: (signal: AbortSignal) => SuiGrpcClient
  asset?: typeof readSoulPublicSnapshotBySoulId
  state?: typeof readSoulDetailState
  custody?: typeof readBrowserSoulCustody
  nativeListing?: typeof resolveBrowserNativeListingDeployment
  listing?: typeof readSoulPublicListing
}

/** Direct browser read composition. Each component verifies canonical raw BCS
 * and its own stable readset. The final exact public-state reread detects a
 * transfer/change between components. This is not an atomic global checkpoint.
 * Workbench callers can keep verified custody and content if the separate
 * Market evidence is unavailable. Market callers require both readsets. */
export async function readBrowserSoulDetail(params: {
  soulId: string; viewerAddress: string | null
  signal?: AbortSignal; getViewerAddress?: () => string | null
  marketPolicy?: SoulDetailMarketPolicy
  /** Shared, fully verified discovery token from the current Market scan.
   * Retain its identity: the custody reader validates its issuing scan. */
  listingScan?: BrowserSoulListingScan
} & ({ config: BrowserSoulDetailConfig; legacyTarget?: NativeReceiveTarget; routes?: never }
  | { routes: BrowserSoulDetailRoutes; config?: never; legacyTarget?: never }), dependencies: Dependencies = {}) {
  const soulId = receiveId(params.soulId), viewerAddress = params.viewerAddress === null ? null : receiveId(params.viewerAddress)
  const routes = params.routes ? structuredClone(params.routes) : null
  let config = params.config ? structuredClone(params.config) : null, listingScan = params.listingScan
  const legacy = params.legacyTarget ? structuredClone(params.legacyTarget) : null
  const optionalMarket = params.marketPolicy === 'optional'
  const signal = params.signal ? AbortSignal.any([params.signal, AbortSignal.timeout(45000)]) : AbortSignal.timeout(45000)
  const assertScope = () => {
    signal.throwIfAborted()
    if (params.getViewerAddress && params.getViewerAddress() !== viewerAddress) throw new Error('SOUL_DETAIL_VIEWER_CHANGED')
  }
  assertScope()
  const client = (dependencies.client ?? createNativeReceiveClient)(signal)
  if (routes) {
    const chain = await profileReadStep(signal, () => client.core.getChainIdentifier())
    if (chain.chainIdentifier !== MAINNET_GENESIS_DIGEST) throw new Error('SOUL_DETAIL_WRONG_CHAIN')
    assertScope()
    const { response: { object } } = await profileReadStep(signal, () => client.ledgerService.getObject({ objectId: soulId,
      readMask: { paths: ['object_id', 'object_type', 'version', 'digest', 'bcs'] } }, { abort: signal }))
    assertScope()
    const bytes = object?.bcs?.value
    if (object?.objectId !== soulId || typeof object.version !== 'bigint' || !object.digest
      || !(bytes instanceof Uint8Array) || bytes.length > SOUL_PUBLIC_MAX_SOUL_BYTES + 4096) throw new Error('SOUL_DETAIL_OBJECT_UNAVAILABLE')
    const { data: { Move: move } } = collectionCommandRaw({ objectId: soulId, version: String(object.version), digest: object.digest, bcs: toBase64(bytes) })
    const type = move && historicalMoveObjectType(move.type)
    if (!type || type !== object.objectType) throw new Error('SOUL_DETAIL_OBJECT_TYPE_MISMATCH')
    config = selectSoulDetailRoute(type, routes)
  } else if (legacy || (optionalMarket && !config?.legacyReadOnly)) {
    if (legacy) assertLegacySoulReadTarget(legacy)
    const { response: { object } } = await profileReadStep(signal, () => client.ledgerService.getObject({ objectId: soulId,
      readMask: { paths: ['object_id', 'object_type'] } }, { abort: signal }))
    assertScope()
    if (object?.objectId !== soulId) throw new Error('SOUL_DETAIL_OBJECT_UNAVAILABLE')
    const objectType = object.objectType
    if (!objectType?.endsWith('::soul::Soul')) throw new Error('This object is not a supported Soul type.')
    if (legacy && objectType === `${LEGACY_SOUL_PACKAGE}::soul::Soul`) {
      config = legacyDetailConfig(legacy)
    } else if (objectType !== `${config?.native.soulidityOriginalPackageId}::soul::Soul`) {
      throw new Error('This Soul belongs to a package that this release does not support.')
    }
  }
  if (!config) throw new Error('Soul release configuration unavailable')
  const selectedConfig = config
  if (selectedConfig.legacyReadOnly) {
    if (routes && !optionalMarket) throw new Error('This Soul uses the historical read-only release.')
    assertLegacySoulReadTarget(selectedConfig.native)
    await profileReadStep(signal, () => attestLegacySoulReadPackage(client, signal))
    listingScan = undefined
  }
  const deployment = { originalPackageId: selectedConfig.native.soulidityOriginalPackageId, chainIdentifier: selectedConfig.chainIdentifier }
  const assetReader = dependencies.asset ?? readSoulPublicSnapshotBySoulId
  const asset = await profileReadStep(signal, () => assetReader({ client, deployment, soulId, signal }))
  assertScope()
  const expectedState = { version: asset.stateVersion, digest: asset.stateDigest }
  const readCustody = (readSignal: AbortSignal, lookupListing: boolean, viewer: string | null) =>
    profileReadStep(readSignal, () => (dependencies.custody ?? readBrowserSoulCustody)({ client,
      deployment: { ...deployment, kioskRegistryId: selectedConfig.kioskRegistryId, personalKioskTypePackageId: selectedConfig.personalKioskTypePackageId },
      snapshot: asset, viewer,
      ...(!lookupListing ? { lookupListing: false as const } : listingScan ? { listingScan } : {}),
      ...(selectedConfig.discoveryEndpoint === null ? {} : { discovery: { endpoint: selectedConfig.discoveryEndpoint, pageSize: 50, maxPages: 40, maxObjects: 2000 } }),
      signal: readSignal }))
  const resolveNative = (readSignal: AbortSignal) => profileReadStep(readSignal,
    () => (dependencies.nativeListing ?? resolveBrowserNativeListingDeployment)({ client, target: selectedConfig.native, snapshot: asset, signal: readSignal }))
  const [state, custody, native] = await Promise.all([
    profileReadStep(signal, () => (dependencies.state ?? readSoulDetailState)({ client,
      deployment: { ...deployment, kindRegistryId: selectedConfig.kindRegistryId }, stateId: asset.stateId, expectedState,
      viewerAddresses: viewerAddress === null ? [] : [viewerAddress], signal })),
    readCustody(signal, !selectedConfig.legacyReadOnly && !optionalMarket, viewerAddress),
    selectedConfig.legacyReadOnly || optionalMarket ? undefined : resolveNative(signal),
  ])
  assertScope()
  const assertCustody = (value: typeof custody) => {
    if (value.stateVersion !== asset.stateVersion || value.stateDigest !== asset.stateDigest) throw new Error('SOUL_DETAIL_CUSTODY_CHANGED')
  }
  assertCustody(custody)
  async function readMarket(readSignal: AbortSignal) {
    assertMarketConfig(selectedConfig)
    const [listingAuthority, marketCustody] = await Promise.all([
      optionalMarket ? resolveNative(readSignal) : native,
      optionalMarket && asset.listedIndividually ? readCustody(readSignal, true, null) : custody,
    ])
    assertScope()
    assertCustody(marketCustody)
    return profileReadStep(readSignal, () => (dependencies.listing ?? readSoulPublicListing)({ client,
      deployment: { ...deployment, marketConfigId: selectedConfig.marketConfigId, paymentCoinType: selectedConfig.paymentCoinType,
        ...(listingAuthority ? { native: listingAuthority } : {}) },
      stateId: asset.stateId, listingId: marketCustody.listingId, expectedState, signal: readSignal }))
  }
  let listing: Awaited<ReturnType<typeof readMarket>> | null = null
  if (!selectedConfig.legacyReadOnly) {
    const marketSignal = optionalMarket ? AbortSignal.any([signal, AbortSignal.timeout(10000)]) : signal
    try {
      listing = await readMarket(marketSignal)
    } catch (error) {
      assertScope()
      if (!optionalMarket) throw error
    }
  }
  const finalAsset = await profileReadStep(signal, () => assetReader({ client, deployment, soulId, signal }))
  assertScope()
  if (JSON.stringify(finalAsset) !== JSON.stringify(asset)) throw new Error('SOUL_DETAIL_CHANGED_RETRY')
  return composeChainSoulDetail({ originalPackageId: deployment.originalPackageId, asset, state,
    ...(listing !== null ? { listing } : selectedConfig.legacyReadOnly
      ? { listing: null, legacyReadOnly: true } as const : { listing: null, marketUnavailable: true } as const),
    currentKioskCapId: custody.personalKioskCapId, viewerAddress })
}
