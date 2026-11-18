import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { MAINNET_GENESIS_DIGEST } from '@/lib/animacraft/mainnet-chain'
import { readNativeReceiveTarget, type NativeReceiveTarget } from '@/lib/animacraft/native-receive'

export const LEGACY_SOUL_PACKAGE = '0x5e3e75de3e1f661ffcad9bd0d53f3ea97e2e48f0765d2b2d9532256806409bb9'
export const LEGACY_SOUL_PACKAGE_DIGEST = 'mk1CWsGozyihrJAraCQR8UU4QytchQH756TGePRZZWh'
export const LEGACY_SOUL_KIND_REGISTRY = '0x1e28e87799374b8a24a6c5a9cffbb2a104fe76b5185f9aba224cf45d6059d9ad'
export const LEGACY_SOUL_MARKET_CONFIG = '0x2171d5268a6af1ca7efbc53eaa5bc4a80ab94733f0fadd8da4486bc9bec50f3c'
export const LEGACY_SOUL_KIOSK_REGISTRY = '0xebf7ec52fd0201a0b3dac3e6ef6b05a2d11493e1a67170c7262b02aa71a34952'
export const LEGACY_SOUL_BLOB_TYPE = '0xfdc88f7d7cf30afab2f82e8380d11ee8f70efb90e863d1de8616fae1bb09ea77::blob::Blob'
export const LEGACY_SOUL_AGGREGATOR = 'https://aggregator.walrus-mainnet.walrus.space'
export const LEGACY_SOUL_KEY_SERVERS = [
  '0x145540d931f182fef76467dd8074c9839aea126852d90d18e1556fcbbd1208b6',
  '0xe0eb52eba9261b96e895bbb4deca10dcd64fbc626a1133017adcd5131353fd10',
] as const

export function assertLegacySoulReadTarget(target: NativeReceiveTarget) {
  if (target.soulidityOriginalPackageId !== LEGACY_SOUL_PACKAGE
    || target.soulidityCallablePackageId !== LEGACY_SOUL_PACKAGE
    || target.soulidityCallableDigest !== LEGACY_SOUL_PACKAGE_DIGEST) throw new Error('LEGACY_SOUL_RELEASE_NOT_PINNED')
}

export function getBrowserLegacySoulReadTarget(): NativeReceiveTarget | null {
  const pin = process.env.NEXT_PUBLIC_SOULIDITY_LEGACY_READ_TARGET_JSON
  if (!pin) return null
  const target = readNativeReceiveTarget({
    NEXT_PUBLIC_SUI_NETWORK: process.env.NEXT_PUBLIC_SUI_NETWORK,
    NEXT_PUBLIC_SOULIDITY_ORIGINAL_PACKAGE_ID: LEGACY_SOUL_PACKAGE,
    NEXT_PUBLIC_SOULIDITY_CALLABLE_PACKAGE_ID: LEGACY_SOUL_PACKAGE,
    NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON: pin,
  })
  assertLegacySoulReadTarget(target)
  return target
}

/** Existing assets stay on the immutable type origin that created them. */
export async function attestLegacySoulReadPackage(client: SuiGrpcClient, signal: AbortSignal) {
  const { response: { object } } = await client.ledgerService.getObject({ objectId: LEGACY_SOUL_PACKAGE,
    readMask: { paths: ['object_id', 'version', 'digest', 'owner', 'package'] } }, { abort: signal })
  const pkg = object?.package
  if (object?.objectId !== LEGACY_SOUL_PACKAGE || object.digest !== LEGACY_SOUL_PACKAGE_DIGEST || object.owner?.kind !== 4
    || pkg?.storageId !== LEGACY_SOUL_PACKAGE || pkg.originalId !== LEGACY_SOUL_PACKAGE || pkg.version !== object.version
    || (await client.core.getChainIdentifier()).chainIdentifier !== MAINNET_GENESIS_DIGEST) throw new Error('LEGACY_SOUL_RELEASE_NOT_ATTESTED')
  for (const [moduleName, datatypeName] of [['soul', 'Soul'], ['soul', 'SoulState'], ['content', 'SoulContent']]) {
    const origins = pkg.typeOrigins.filter(row => row.moduleName === moduleName && row.datatypeName === datatypeName)
    if (origins.length !== 1 || origins[0].packageId !== LEGACY_SOUL_PACKAGE) throw new Error('LEGACY_SOUL_TYPE_ORIGIN_MISMATCH')
  }
}
