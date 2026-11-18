import { bcs } from '@mysten/sui/bcs'
import { expect, it } from 'vitest'
import { nativeEquipmentPackFixture } from './fixtures/native-equipment-pack'
import { EquipmentReadSet } from '../../web/lib/animacraft/native-equipment'
import { readEquipmentPack, EquipmentPackReleaseBcs, type EquipmentPackQuery } from '../../web/lib/animacraft/native-equipment-pack'
import { EquipmentPackRegistryBcs } from '../../web/lib/animacraft/native-equipment-source-bcs'
import { SoulPackPassV1Bcs, SoulPackAccessKeyV1Bcs, soulPackPassCommitment, readSoulPackInventory } from '../../web/lib/animacraft/native-soul-pack-pass'

const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
function fixture(count = 1) {
  const f = nativeEquipmentPackFixture(), scope = { soulId: id(12), stateId: id(14), protocolConfigId: f.target.protocolConfigId, equipmentId: id(80) }
  for (const datatypeName of ['SoulPackPassV1', 'SoulPackAccessKeyV1', 'SoulPackEntitlementsKeyV1', 'SoulPackEntitlementV1']) {
    f.objects.get(id(71)).package.typeOrigins.push({ moduleName: 'runtime_v8', datatypeName, packageId: id(71) })
  }
  const rt = (name: string) => name.startsWith('SoulPack') ? `${id(71)}::runtime_v8::${name}` : f.runtimeType(name)
  const passes = Array.from({ length: count }, (_, index) => {
    const pass = { id: id(500 + index), version: '1', protocol_config_id: scope.protocolConfigId, soul_id: scope.soulId,
      soul_state_id: scope.stateId, release_id: index === 0 ? f.releaseId : id(700 + index), root_id: f.release.root_id,
      root_version: f.release.root_version, root_content_commitment: [...f.release.root_content_commitment],
      release_content_commitment: [...f.release.content_commitment], buyer: id(99), paid_atomic: '1000',
      issued_at_ms: '100', legacy_pass_id: null, commitment: [] as number[] }
    pass.commitment = soulPackPassCommitment(pass)
    f.put(pass.id, rt('SoulPackPassV1'), SoulPackPassV1Bcs, pass, 3)
    f.field(pass.release_id, rt('SoulPackAccessKeyV1'), SoulPackAccessKeyV1Bcs,
      { soul_id: scope.soulId }, '0x2::object::ID', bcs.Address, pass.id)
    return pass
  })
  const Empty = bcs.struct('SoulPackEntitlementsKeyV1', { dummy_field: bcs.bool() })
  const Entitlements = bcs.vector(bcs.struct('SoulPackEntitlementV1', { release_id: bcs.Address, pass_id: bcs.Address }))
  f.field(scope.equipmentId, rt('SoulPackEntitlementsKeyV1'), Empty, { dummy_field: false },
    `vector<${rt('SoulPackEntitlementV1')}>`, Entitlements, passes.map(pass => ({ release_id: pass.release_id, pass_id: pass.id })))
  ;(f.client.core as any).listOwnedObjects = async () => ({ objects: [], hasNextPage: false, cursor: null })
  const read = (query: EquipmentPackQuery = {}) => readEquipmentPack(f.client, new EquipmentReadSet(f.client), {
    owner: id(11), rootId: f.release.root_id, rootVersion: f.release.root_version, rootCommitment: f.release.root_content_commitment,
    paymentCoinType: '0x2::sui::SUI', baseRegistryId: id(85), packs: EquipmentPackRegistryBcs.parse(f.objects.get(id(82)).contents.value),
    runtimeType: rt, baseType: name => f.ct('base_registry_v8', name), query, soulScope: scope,
  })
  return { ...f, scope, rt, passes, read }
}
it('discovers paid Pack rights under the actual Soul equipment with the new type origins', async () => {
  const f = fixture(), page = await f.read()
  expect(page.passes).toHaveLength(1)
  expect(page.passes[0]).toMatchObject({ pass: { id: f.passes[0].id, buyer: id(99) }, soulBinding: f.scope, compatible: true })
  expect('holder' in page.passes[0].pass).toBe(false)
})
it('pages all actual Soul entitlements and binds the cursor to its equipment', async () => {
  const f = fixture(21), first = await f.read()
  expect(first.passes).toHaveLength(20); expect(first.hasNextPage).toBe(true)
  const second = await f.read({ cursor: first.cursor! })
  expect(second.passes.map(row => row.pass.id)).toEqual([f.passes[20].id])
  expect(second.hasNextPage).toBe(false)
  await expect(readSoulPackInventory(new EquipmentReadSet(f.client), { runtimeType: f.rt,
    scope: { ...f.scope, equipmentId: id(999) }, cursor: first.cursor! })).rejects.toThrow('another Soul')
})
it('rejects a shared Pass bound to another Soul even when its original buyer matches', async () => {
  const f = fixture()
  f.set(f.passes[0].id, SoulPackPassV1Bcs, pass => { pass.soul_id = id(999); pass.buyer = id(11); pass.commitment = soulPackPassCommitment(pass) })
  await expect(f.read()).rejects.toThrow('Soul')
})
it('point-reads a selected Soul Pass through the unique release/Soul field and keeps the exact style source', async () => {
  const f = fixture()
  f.set(f.releaseId, EquipmentPackReleaseBcs, release => { release.lifecycle = 5; release.access_kind = 1 })
  const selected = await f.read({ passId: f.passes[0].id })
  expect(selected.selected?.pass.id).toBe(f.passes[0].id)
  expect(selected.selected?.soulBinding).toEqual(f.scope)
  expect(selected.selected?.styles).toHaveLength(1)
})
