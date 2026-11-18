import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { parseStructTag } from '@mysten/sui/utils'
import { profileReadStep } from '@soulidity/sdk'
import { getBrowserNativeReceiveTarget } from './browser-native-config'
import { getBrowserWardrobeRelease } from '@/lib/soulidity/browser-wardrobe-release'
import { createNativeReceiveClient, receiveId, type NativeReceiveTarget } from './native-receive'
import { readSoulPackRelease } from './soul-pack-read'
import { EquipmentPackReleaseBcs } from './native-equipment-pack'
import { EquipmentMakerBcs } from './native-equipment-source-bcs'
import { decodeNativeBcs } from './native-receive'
import { getBrowserNativeMarketReleases } from './browser-native-market-releases'
import { boundedNativeMarketClient } from './browser-native-market-read'

export function browserSoulPackTargets() {
  const targets = getBrowserNativeMarketReleases().map(release => release.target)
  if (process.env.NEXT_PUBLIC_ANIMACRAFT_V8_RECEIVE_TARGET_JSON) targets.push(getBrowserNativeReceiveTarget())
  const scoped = getBrowserWardrobeRelease()
  if (scoped) targets.push(scoped.native)
  const seen = new Set<string>()
  return targets.filter(target => {
    const key = JSON.stringify([target.soulidityOriginalPackageId, target.protocolConfigId, target.runtime?.originalPackageId])
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/** Select only a configured producer lineage from the actual release type.
 * The package/read-set checks then authenticate its exact callable graph. */
export async function readBrowserSoulPack(input: { releaseId: string; signal: AbortSignal }, dependencies: {
  client?: SuiGrpcClient
  targets?: readonly NativeReceiveTarget[]
} = {}) {
  const releaseId = receiveId(input.releaseId)
  const client = boundedNativeMarketClient(dependencies.client ?? createNativeReceiveClient(input.signal), input.signal)
  return profileReadStep(input.signal, async () => {
    const { response } = await client.ledgerService.getObject({ objectId: releaseId, readMask: { paths: ['object_id', 'object_type', 'contents'] } })
    if (response.object?.objectId !== releaseId || !response.object.objectType) throw new Error('Pack release unavailable.')
    const type = parseStructTag(response.object.objectType)
    if (type.module !== 'runtime_v8' || type.name !== 'PackReleaseV8') throw new Error('This object is not a supported Pack release.')
    // These two BCS reads select an adapter only. The authoritative reader
    // below rechecks custody, exact defining types, commitments and package pins.
    const hint = decodeNativeBcs(EquipmentPackReleaseBcs, response.object.contents?.value)
    const { response: rootResponse } = await client.ledgerService.getObject({ objectId: receiveId(hint.root_id),
      readMask: { paths: ['object_id', 'contents'] } })
    const rootHint = decodeNativeBcs(EquipmentMakerBcs, rootResponse.object?.contents?.value)
    const matches = (dependencies.targets ?? browserSoulPackTargets()).filter(target => target.runtime?.originalPackageId === type.address
      && target.protocolConfigId === rootHint.economics.protocol_config_id)
    if (matches.length !== 1) throw new Error('A verified adapter for this Pack’s producer release is unavailable.')
    return readSoulPackRelease(client, matches[0], releaseId)
  })
}
