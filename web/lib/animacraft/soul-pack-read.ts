import { readPackGiftOffer } from './native-pack-gift'
import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { deriveDynamicFieldID, normalizeStructTag, parseStructTag } from '@mysten/sui/utils'
import { readSoulPackPass } from './native-soul-pack-pass'
export { SoulPackPassV1Bcs, SoulPackAccessKeyV1Bcs, soulPackPassCommitment, readSoulPackPass } from './native-soul-pack-pass'
export type { SoulPackPass } from './native-soul-pack-pass'
import { EquipmentReadSet, readNativeEquipment } from './native-equipment'
import { EquipmentPackAdmissionBcs, EquipmentPackReleaseBcs } from './native-equipment-pack'
import { EquipmentMakerBcs, EquipmentPackRegistryBcs } from './native-equipment-source-bcs'
import { readNativeSourceAuthority } from './native-source-authority'
import { decodeNativeBcs, receiveId, type NativeReceiveTarget } from './native-receive'
import { MAINNET_GENESIS_DIGEST } from './mainnet-chain'

const A = bcs.Address
const bytesEqual = (a: number[], b: number[]) => a.length === 32 && b.length === 32 && a.every((byte, index) => byte === b[index])
function check(value: unknown, message: string): asserts value { if (!value) throw new Error(message) }

export type SoulPackReleaseSnapshot = Awaited<ReturnType<typeof readSoulPackRelease>>
export type SoulPackTargetSnapshot = Awaited<ReturnType<typeof readSoulPackTarget>>

/** Public Pack metadata is read through the pinned Runtime and Maker graph.
 * A discovery index contributes an ID, never a price, owner or eligibility. */
export async function readSoulPackRelease(client: SuiGrpcClient, target: NativeReceiveTarget, releaseId: string,
  reads = new EquipmentReadSet(client)) {
  receiveId(releaseId)
  const { response: service } = await client.ledgerService.getServiceInfo({})
  check(service.chainId === MAINNET_GENESIS_DIGEST, 'Mainnet Pack reader required.')
  const authority = await readNativeSourceAuthority(client, target)
  const { response } = await client.ledgerService.getObject({ objectId: releaseId,
    readMask: { paths: ['object_id', 'version', 'digest', 'owner', 'object_type', 'contents'] } })
  check(response.object?.objectType, 'Pack release type unavailable.')
  const tag = parseStructTag(response.object.objectType)
  check(tag.typeParams.length === 1, 'Pack payment type unavailable.')
  const paymentCoinType = normalizeStructTag(tag.typeParams[0])
  const release = decodeNativeBcs(EquipmentPackReleaseBcs, reads.accept(response.object, releaseId,
    `${authority.rt('PackReleaseV8')}<${paymentCoinType}>`, 3))
  const root = decodeNativeBcs(EquipmentMakerBcs, await reads.read(release.root_id, `${authority.rootType}<${paymentCoinType}>`, 3))
  check(release.id === releaseId && release.version === '8' && root.id === release.root_id && root.version === '8'
    && root.maker_version === release.root_version && bytesEqual(root.content.content_commitment, release.root_content_commitment)
    && root.core_original_package_id === target.coreOriginalPackageId && root.core_callable_package_id === authority.coreMarkerId
    && root.economics.protocol_config_id === target.protocolConfigId
    && normalizeStructTag(root.economics.payment_coin_type) === paymentCoinType, 'Pack Maker, version or content binding changed.')
  const ids = root.publication.registry_ids
  check(ids, 'Pack Maker publication is incomplete.')
  const registry = decodeNativeBcs(EquipmentPackRegistryBcs, await reads.read(ids.pack_registry_id, authority.rt('PackRegistryV8'), 3))
  check(['8', '9'].includes(registry.version) && registry.id === ids.pack_registry_id && registry.root_id === root.id && registry.root_version === root.maker_version
    && bytesEqual(registry.root_content_commitment, root.content.content_commitment)
    && registry.definition_registry_id === ids.runtime_definition_registry_id
    && registry.admission_authority_id === ids.admission_authority_id, 'Pack registry binding changed.')
  const fieldId = deriveDynamicFieldID(registry.releases.id, '0x2::object::ID', A.serialize(releaseId).toBytes())
  const admissionBytes = await reads.optional(fieldId,
    `0x2::dynamic_field::Field<0x2::object::ID,${authority.rt('PackAdmissionRecordV8')}>`, 2, registry.releases.id)
  const admission = admissionBytes === null ? null : decodeNativeBcs(bcs.struct('Field', {
    id: A, name: A, value: EquipmentPackAdmissionBcs,
  }), admissionBytes)
  check(admission === null || admission.id === fieldId && admission.name === releaseId
    && admission.value.release_id === releaseId && admission.value.semantic_pack_id === release.semantic_pack_id
    && bytesEqual(admission.value.release_content_commitment, release.content_commitment), 'Pack admission binding changed.')
  const gift=await readPackGiftOffer(reads,authority,releaseId)
  await reads.verify()
  return { ...(gift?{gift}:{}),release, root, registry, paymentCoinType, admission: admission?.value ?? null,
    policy: (release.access_kind === 1 || release.access_kind === 0 && !!gift) && [5, 6].includes(release.lifecycle) ? 'soul-bound' as const : 'legacy' as const,
    active: registry.version === '9' && release.lifecycle === 5 && admission?.value.admission_state === 0,
    target: structuredClone(target) }
}

export async function readSoulPackTarget(client: SuiGrpcClient, pack: SoulPackReleaseSnapshot,
  input: { soulId: string; stateId: string; wallet: string }) {
  receiveId(input.wallet)
  const reads = new EquipmentReadSet(client)
  const equipment = await readNativeEquipment(client, pack.target, { soulId: input.soulId, stateId: input.stateId, source: {} }, reads)
  check(equipment.owner === input.wallet, 'Connect the current holder of this Soul.')
  const source = equipment.source
  const wardrobeReady = !pack.gift || equipment.wardrobe?.status==='ACTIVE'
  const compatible = wardrobeReady && !!source && source.root.id === pack.root.id && source.root.maker_version === pack.release.root_version
    && bytesEqual(source.root.content.content_commitment, pack.release.root_content_commitment)
  const authority = await readNativeSourceAuthority(client, pack.target)
  const pass = compatible && pack.policy === 'soul-bound' ? await readSoulPackPass(reads, {
    runtimeType: authority.rt, protocolConfigId: pack.target.protocolConfigId, soulId: equipment.soulId,
    stateId: equipment.stateId, release: pack.release,
  }) : null
  await reads.verify()
  return { soulId: equipment.soulId, stateId: equipment.stateId, owner: equipment.owner, ownershipEpoch: equipment.ownershipEpoch,
    listed: equipment.listed, equipmentId: equipment.equipment?.loadout.id ?? null,
    revision: equipment.equipment?.loadout.revision ?? null, compatible, pass,
    compatibilityReason: compatible ? null : !wardrobeReady ? 'Open this Soul’s permanent wardrobe to receive its gift Item.' : 'This Soul uses a different Maker, Release version or content commitment.',
    sourceCurrent: source?.currentProtocol === true }
}
