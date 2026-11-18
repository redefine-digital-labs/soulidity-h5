import { bcs } from '@mysten/sui/bcs'
import { fromBase64, toBase64, toHex } from '@mysten/sui/utils'
import { expect, it } from 'vitest'
import fixture from './fixtures/soul-pack-v1.json'
import { nativeEquipmentPackFixture } from './fixtures/native-equipment-pack'
import { EquipmentReadSet } from '../../web/lib/animacraft/native-equipment'
import { EquipmentPackRegistryBcs } from '../../web/lib/animacraft/native-equipment-source-bcs'
import { EquipmentPackReleaseBcs } from '../../web/lib/animacraft/native-equipment-pack'
import { MAINNET_GENESIS_DIGEST } from '../../web/lib/animacraft/mainnet-chain'
import { SoulPackPassV1Bcs, SoulPackAccessKeyV1Bcs, soulPackPassCommitment, readSoulPackPass,
  readSoulPackRelease } from '../../web/lib/animacraft/soul-pack-read'

const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
function passFixture() {
  const f = nativeEquipmentPackFixture()
  const pass = { ...structuredClone(fixture.pass), id: id(400), protocol_config_id: f.target.protocolConfigId,
    soul_id: id(12), soul_state_id: id(14), release_id: f.releaseId, root_id: f.release.root_id,
    root_version: f.release.root_version, root_content_commitment: f.release.root_content_commitment,
    release_content_commitment: f.release.content_commitment, buyer: id(999) }
  pass.commitment = soulPackPassCommitment(pass)
  const fieldId = f.field(f.releaseId, f.runtimeType('SoulPackAccessKeyV1'), SoulPackAccessKeyV1Bcs,
    { soul_id: id(12) }, '0x2::object::ID', bcs.Address, pass.id)
  f.put(pass.id, f.runtimeType('SoulPackPassV1'), SoulPackPassV1Bcs, pass, 3)
  const read = () => readSoulPackPass(new EquipmentReadSet(f.client), { runtimeType: f.runtimeType,
    protocolConfigId: f.target.protocolConfigId, soulId: id(12), stateId: id(14), release: f.release })
  return { ...f, pass, fieldId, read }
}
it('matches the Pack producer’s canonical BCS and Move-checked commitment fixture', () => {
  const pass = SoulPackPassV1Bcs.parse(fromBase64(fixture.bcsBase64))
  expect(pass).toEqual(fixture.pass)
  expect(toBase64(SoulPackPassV1Bcs.serialize(pass).toBytes())).toBe(fixture.bcsBase64)
  expect(toHex(Uint8Array.from(soulPackPassCommitment(pass)))).toBe(fixture.commitmentHex)
})
it('reads the shared exact Soul Pass while keeping its original buyer as receipt history', async () => {
  const f = passFixture()
  expect(await f.read()).toEqual(f.pass)
  expect(f.pass.buyer).not.toBe(id(11))
})
it('returns absent only for the exact release/Soul dynamic field', async () => {
  const f = passFixture(); f.objects.delete(f.fieldId)
  expect(await f.read()).toBeNull()
})
it.each(['soul_id', 'soul_state_id', 'protocol_config_id', 'release_id', 'root_id', 'root_version',
  'root_content_commitment', 'release_content_commitment', 'commitment', 'custody', 'field owner'])(
  'rejects a mismatched shared entitlement %s', async field => {
    const f = passFixture()
    if (field === 'custody') f.objects.get(f.pass.id).owner = { kind: 1, address: id(11) }
    else if (field === 'field owner') f.objects.get(f.fieldId).owner.address = id(500)
    else f.set(f.pass.id, SoulPackPassV1Bcs, pass => {
      pass[field] = field.endsWith('commitment') ? Array(32).fill(99) : field === 'root_version' ? '99' : id(500)
      if (field !== 'commitment') pass.commitment = soulPackPassCommitment(pass)
    })
    await expect(f.read()).rejects.toThrow()
  },
)
it('reads a legacy release through its actual Maker and accepts the compatible registry upgrade', async () => {
  const f = nativeEquipmentPackFixture()
  ;(f.client.ledgerService as any).getServiceInfo = async () => ({ response: { chainId: MAINNET_GENESIS_DIGEST } })
  f.set(id(82), EquipmentPackRegistryBcs, registry => { registry.version = '9' })
  expect(await readSoulPackRelease(f.client, f.target, f.releaseId)).toMatchObject({ policy: 'legacy',
    release: { id: f.releaseId }, registry: { version: '9' } })
})
it('uses actual active admission zero for a paid Soul-bound release and rejects revoked admission', async () => {
  const f = nativeEquipmentPackFixture()
  ;(f.client.ledgerService as any).getServiceInfo = async () => ({ response: { chainId: MAINNET_GENESIS_DIGEST } })
  f.set(id(82), EquipmentPackRegistryBcs, registry => { registry.version = '9' })
  f.set(f.releaseId, EquipmentPackReleaseBcs, release => { release.lifecycle = 5; release.access_kind = 1; release.access_price_atomic = '1000' })
  expect(await readSoulPackRelease(f.client, f.target, f.releaseId)).toMatchObject({ policy: 'soul-bound', active: true })
  const object = f.objects.get(f.admissionId)
  const bytes = object.contents.value
  object.contents.value = Uint8Array.from(bytes)
  object.contents.value[object.contents.value.length - 1] = 1
  expect(await readSoulPackRelease(f.client, f.target, f.releaseId)).toMatchObject({ policy: 'soul-bound', active: false })
})
