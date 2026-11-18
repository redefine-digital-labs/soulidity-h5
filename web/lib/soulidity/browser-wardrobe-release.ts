import { readNativeReceiveTarget, receiveId } from '@/lib/animacraft/native-receive'
import { validateBrowserPrivateLoadoutConfig, type BrowserPrivateLoadoutConfig } from '@/lib/animacraft/browser-private-loadout'
import { validatePrivateLoadoutUploadConfig, type PrivateLoadoutUploadConfig } from '@/lib/animacraft/private-loadout-storage'
import { assertLegacySoulReadTarget, LEGACY_SOUL_PACKAGE } from './browser-legacy-soul-read'

export interface ScopedPrivateLoadouts {
  config: BrowserPrivateLoadoutConfig
  upload: Readonly<PrivateLoadoutUploadConfig> | null
  originalPaidThroughCheckpoint?: string
  portableHandoffSigningEnabled?: true
}

/** Add wardrobe support for one separately verified Maker under the historical
 * package. The public detail and market routes keep their own release pins. */
export function getBrowserWardrobeRelease(input = {
  network: process.env.NEXT_PUBLIC_SUI_NETWORK,
  currentOriginalPackageId: process.env.NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID,
  json: process.env.NEXT_PUBLIC_SOULIDITY_WARDROBE_RELEASE_JSON,
}) {
  if (!input.json) return null
  const value = JSON.parse(input.json)
  if (!value || typeof value !== 'object' || !['makerRootId,native', 'makerRootId,native,privateLoadouts']
    .includes(Object.keys(value).sort().join(','))) {
    throw new Error('Invalid wardrobe release configuration.')
  }
  const native = readNativeReceiveTarget({
    NEXT_PUBLIC_SUI_NETWORK: input.network,
    NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID: value.native?.soulidityOriginalPackageId,
    NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID: value.native?.soulidityCallablePackageId,
    NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON: JSON.stringify(value.native),
  })
  if (!native.runtime || !native.release || native.equipmentMarket || native.marketWritesEnabled !== false
    || typeof native.equipmentWritesEnabled !== 'boolean'
    || native.soulidityOriginalPackageId !== LEGACY_SOUL_PACKAGE
    || native.soulidityOriginalPackageId === input.currentOriginalPackageId) throw new Error('Invalid scoped wardrobe release.')
  // Historical reads retain their original fixed package. An explicitly pinned
  // same-origin wardrobe successor is attested by the raw wardrobe reader.
  if (native.soulidityCallablePackageId === LEGACY_SOUL_PACKAGE) assertLegacySoulReadTarget(native)
  let privateLoadouts: ScopedPrivateLoadouts | null = null
  if (Object.hasOwn(value, 'privateLoadouts')) {
    const config = value.privateLoadouts
    if (!config || typeof config !== 'object' || !['aggregators,storage', 'aggregators,gate,storage', 'aggregators,gate,storage,upload',
      'aggregators,gate,originalPaidThroughCheckpoint,storage,upload',
      'aggregators,gate,originalPaidThroughCheckpoint,portableHandoffSigningEnabled,storage,upload']
      .includes(Object.keys(config).sort().join(','))) throw new Error('Invalid scoped private loadout configuration.')
    const gate = config.gate
    if (Object.hasOwn(config, 'gate') && (!gate || typeof gate !== 'object'
      || Object.keys(gate).sort().join(',') !== 'digest,id,packageId')) throw new Error('Invalid scoped private loadout Gate.')
    const cutoff = config.originalPaidThroughCheckpoint
    if (Object.hasOwn(config, 'originalPaidThroughCheckpoint') && (!native.equipmentWritesEnabled
      || typeof cutoff !== 'string' || !/^[1-9][0-9]{0,19}$/.test(cutoff) || BigInt(cutoff) > 18446744073709551615n)) {
      throw new Error('Invalid original paid loadout recovery checkpoint.')
    }
    const handoff = config.portableHandoffSigningEnabled
    if (Object.hasOwn(config, 'portableHandoffSigningEnabled') && (handoff !== true || cutoff === undefined)) {
      throw new Error('Invalid portable handoff signing configuration.')
    }
    const target = gate ? native : { ...native, equipmentWritesEnabled: false }
    privateLoadouts = {
      config: validateBrowserPrivateLoadoutConfig({ target, protocolGateId: gate ? gate.id : null,
        ...(gate ? { p1GatePackage: { packageId: gate.packageId, digest: gate.digest } } : {}),
        aggregators: config.aggregators, storage: config.storage }),
      upload: config.upload === undefined ? null : validatePrivateLoadoutUploadConfig(config.upload),
      ...(cutoff === undefined ? {} : { originalPaidThroughCheckpoint: cutoff }),
      ...(handoff ? { portableHandoffSigningEnabled: true as const } : {}),
    }
  }
  return { makerRootId: receiveId(value.makerRootId), native, privateLoadouts }
}
