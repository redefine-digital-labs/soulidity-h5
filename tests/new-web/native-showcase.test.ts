import { bcs } from '@mysten/sui/bcs'
import { deriveDynamicFieldID } from '@mysten/sui/utils'
import { expect, it } from 'vitest'
import { nativeEquipmentSourceFixture } from './fixtures/native-equipment-source'
import { nativeEquipmentPackFixture } from './fixtures/native-equipment-pack'
import { nativeRenderSourceFixture } from './fixtures/native-render-source'
import { readNativeRenderSource } from '../../web/lib/animacraft/native-render-source'
import { NativePackDefinitionsFieldBcs, nativePackDefinitionsCommitment } from '../../web/lib/animacraft/native-pack-definitions'
import { nativeVisibilityCommitment } from '../../web/lib/animacraft/native-visibility'
import { readNativeEquipment, EquipmentBaseItemBcs, EquipmentExternalItemBcs } from '../../web/lib/animacraft/native-equipment'
import { EquipmentDefinitionsBcs, EquipmentBaseHolderKeyBcs, EquipmentBaseOwnershipBcs } from '../../web/lib/animacraft/native-equipment-source-bcs'
import { EquipmentPackReleaseBcs, EquipmentPackAdmissionBcs, EquipmentPackStyleBcs, EquipmentPackStyleKeyBcs } from '../../web/lib/animacraft/native-equipment-pack'
import { WardrobeInventoryFieldBcs, WardrobeCustodyFieldBcs } from '../../web/lib/animacraft/native-wardrobe-custody'
import { SoulPackPassV1Bcs, SoulPackAccessKeyV1Bcs, soulPackPassCommitment } from '../../web/lib/animacraft/native-soul-pack-pass'
import { NativeSoulStateBcs } from '../../web/lib/animacraft/native-receive'
import { nativeShowcaseOpen, nativeShowcaseIdentity, nativeShowcaseStyles, readNativeShowcase, renderNativeShowcase } from '../../web/lib/animacraft/native-showcase'

const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
const showcase = () => ({ owner: id(11), ownershipEpoch: '3', listed: true, wardrobe: { status: 'ACTIVE', items: [],
  inventory: { revision: '1', assets: [] }, showcase: { enabled: true, owner: id(11), ownershipEpoch: '3' } } })
const signal = () => AbortSignal.timeout(20000)
function publicWardrobeFixture(f = nativeEquipmentPackFixture()) {
  const external = f.addExternal()
  for (const datatypeName of ['SoulEquipmentLayoutKeyV8', 'SoulWardrobeV1', 'SoulWardrobeCustodyKeyV1', 'SoulWardrobeCustodyV1']) {
    f.objects.get(id(71)).package.typeOrigins.push({ moduleName: 'runtime_v8', datatypeName,
      packageId: datatypeName === 'SoulEquipmentLayoutKeyV8' ? id(70) : id(71) })
  }
  const type = (name: string) => `${id(name === 'SoulEquipmentLayoutKeyV8' ? 70 : 71)}::runtime_v8::${name}`
  for (const itemId of [id(84), external.itemId]) {
    const schema = itemId === id(84) ? EquipmentBaseItemBcs : EquipmentExternalItemBcs
    f.set(itemId, schema, item => { item.holder = itemId })
    f.objects.get(itemId).owner.address = id(80)
    const custodyId = deriveDynamicFieldID(itemId, type('SoulWardrobeCustodyKeyV1'), new Uint8Array([0]))
    f.put(custodyId, `0x2::dynamic_field::Field<${type('SoulWardrobeCustodyKeyV1')},${type('SoulWardrobeCustodyV1')}>`,
      WardrobeCustodyFieldBcs, { id: custodyId, name: { dummy_field: false }, value: { equipment_id: id(80), soul_id: id(12) } }, 2, itemId)
  }
  f.field(id(95), f.runtimeType('BaseItemHolderKeyV8'), EquipmentBaseHolderKeyBcs,
    { part_key: 'body', item_key: 'hat', holder: id(84) }, f.runtimeType('BaseItemOwnershipRecordV8'), EquipmentBaseOwnershipBcs,
    { item_id: id(84), ownership_epoch: '0' })
  const inventoryId = deriveDynamicFieldID(id(80), type('SoulEquipmentLayoutKeyV8'), new Uint8Array([0]))
  f.put(inventoryId, `0x2::dynamic_field::Field<${type('SoulEquipmentLayoutKeyV8')},${type('SoulWardrobeV1')}>`,
    WardrobeInventoryFieldBcs, { id: inventoryId, name: { dummy_field: false }, value: { version: '1', revision: '1',
      assets: [{ item_id: id(84), asset_class: 1, equipped: true, withdrawable: true },
        { item_id: external.itemId, asset_class: 2, equipped: false, withdrawable: true }],
      listing_commitment: Array(32).fill(9), showcase_owner: id(11), showcase_epoch: '0' } }, 2, id(80))
  f.set(id(14), NativeSoulStateBcs, state => { state.is_listed = true })
  f.listPasses.mockImplementation(async () => ({ objects: [f.passHint], hasNextPage: false, cursor: null }))
  ;(f.client.core as any).listOwnedObjects = f.listPasses
  return { ...f, external, inventoryId }
}
function addSoulPass(f: ReturnType<typeof publicWardrobeFixture>) {
  for (const datatypeName of ['SoulPackPassV1', 'SoulPackAccessKeyV1', 'SoulPackEntitlementsKeyV1', 'SoulPackEntitlementV1']) {
    f.objects.get(id(71)).package.typeOrigins.push({ moduleName: 'runtime_v8', datatypeName, packageId: id(71) })
  }
  const rt = (name: string) => `${id(71)}::runtime_v8::${name}`
  const pass = { id: id(500), version: '1', protocol_config_id: f.target.protocolConfigId, soul_id: id(12), soul_state_id: id(14),
    release_id: f.releaseId, root_id: f.release.root_id, root_version: f.release.root_version,
    root_content_commitment: [...f.release.root_content_commitment], release_content_commitment: [...f.release.content_commitment],
    buyer: id(99), paid_atomic: '1000', issued_at_ms: '100', legacy_pass_id: null, commitment: [] as number[] }
  pass.commitment = soulPackPassCommitment(pass)
  f.put(pass.id, rt('SoulPackPassV1'), SoulPackPassV1Bcs, pass, 3)
  f.field(f.releaseId, rt('SoulPackAccessKeyV1'), SoulPackAccessKeyV1Bcs, { soul_id: id(12) }, '0x2::object::ID', bcs.Address, pass.id)
  f.field(id(80), rt('SoulPackEntitlementsKeyV1'), bcs.struct('Key', { dummy_field: bcs.bool() }), { dummy_field: false },
    `vector<${rt('SoulPackEntitlementV1')}>`, bcs.vector(bcs.struct('Entitlement', { release_id: bcs.Address, pass_id: bcs.Address })),
    [{ release_id: f.releaseId, pass_id: pass.id }])
  f.set(f.releaseId, EquipmentPackReleaseBcs, release => { release.lifecycle = 5; release.access_kind = 1 })
  return pass
}

it('opens public try-on only for the live listed owner and matching ownership epoch', () => {
  const value = showcase()
  expect(nativeShowcaseOpen(value)).toBe(true)
  expect(nativeShowcaseOpen({ ...value, listed: false })).toBe(false)
  expect(nativeShowcaseOpen({ ...value, owner: id(99) })).toBe(false)
  expect(nativeShowcaseOpen({ ...value, ownershipEpoch: '4' })).toBe(false)
  expect(nativeShowcaseOpen({ ...value, wardrobe: null })).toBe(false)
  expect(nativeShowcaseOpen({ ...value, wardrobe: { ...value.wardrobe, showcase: { ...value.wardrobe.showcase, enabled: false } } })).toBe(false)
})
it('derives authored public Styles only with actual Maker access and nonasset Base policy', async () => {
  const f = nativeEquipmentSourceFixture()
  f.set(id(81), EquipmentDefinitionsBcs, definitions => { definitions.item_assetization = false })
  f.editLoadout(loadout => { loadout.selections[0].access_subject = loadout.maker_access_pass_id })
  const snapshot = await readNativeEquipment(f.client, f.target, { soulId: id(12), stateId: id(14), source: {} })
  const open = { ...snapshot, ...showcase() }, before = JSON.stringify(open)
  expect(nativeShowcaseStyles(open)).toHaveLength(1)
  expect(JSON.stringify(open)).toBe(before)
  const protectedSource = structuredClone(open)
  protectedSource.source!.styles.forEach(style => { style.protected = true })
  expect(nativeShowcaseStyles(protectedSource)).toEqual([])
  expect(nativeShowcaseStyles({ ...open, source: { ...open.source!, access: null } })).toEqual([])
  expect(nativeShowcaseStyles({ ...open, listed: false })).toEqual([])
  expect(nativeShowcaseIdentity({ ...open, listed: false })).not.toBe(nativeShowcaseIdentity(open))
})
it('point-reads original wardrobe Base and external instances and retains their actual IDs in local choices', async () => {
  const f = publicWardrobeFixture()
  const base = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), itemId: id(84) }, signal())
  expect(base.open).toBe(true)
  expect(base.items).toEqual([{ id: id(84), kind: 'base', equipped: true }, { id: f.external.itemId, kind: 'external', equipped: false }])
  expect(base.styles).toHaveLength(1)
  expect(base.styles[0]).toMatchObject({ kind: 'base', selection: { access_subject: id(84), source_class: 0, source_epoch: '0' } })
  const external = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), itemId: f.external.itemId }, signal())
  expect(external.styles).toHaveLength(1)
  expect(external.styles[0]).toMatchObject({ kind: 'external', selection: { access_subject: f.external.itemId, source_definition_id: f.external.productId, source_class: 2 } })
})
it('rejects wallet-only IDs and refuses unadmitted external new try-on while keeping current wear distinct', async () => {
  const f = publicWardrobeFixture()
  await expect(readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), itemId: id(999) }, signal())).rejects.toThrow('no longer in this Soul wardrobe')
  f.objects.delete(f.external.admissionId)
  const value = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), itemId: f.external.itemId }, signal())
  expect(value.open).toBe(true)
  expect(value.styles).toEqual([])
  expect(value.snapshot.equipment?.loadout.selections[0]?.access_subject).toBe(id(84))
})
it('discovers Soul-bound paid Packs and uses the shared Pass from the same Soul without a fabricated holder', async () => {
  const f = publicWardrobeFixture(), pass = addSoulPass(f)
  const inventory = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14) }, signal())
  expect(inventory.packs).toEqual([{ id: pass.id, releaseId: f.releaseId }])
  const value = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), pack: { passId: pass.id } }, signal())
  expect(value.styles).toHaveLength(1)
  expect(value.styles[0]).toMatchObject({ kind: 'pack', selection: { access_subject: pass.id, source_definition_id: f.releaseId, source_class: 1 } })
  expect('holder' in value.snapshot.source!.pack!.selected!.pass).toBe(false)
  const old = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), pack: { passId: f.passId } }, signal())
  expect(old.styles.filter(row => row.kind === 'pack')).toEqual([])
})
it('uses exact Pack Style cursors, excludes protected and revoked new choices and invalidates their source identity', async () => {
  const f = publicWardrobeFixture(), pass = addSoulPass(f)
  const input = { soulId: id(12), stateId: id(14), pack: { passId: pass.id, styleCursor: 'b3BhcXVl' } }
  const first = await readNativeShowcase(f.client, f.target, input, signal())
  expect(f.listStyles).toHaveBeenCalledWith(expect.objectContaining({ cursor: 'b3BhcXVl' }))
  expect(first.styles).toHaveLength(1)
  f.set(f.admissionId, bcs.struct('Field', { id: bcs.Address, name: bcs.Address, value: EquipmentPackAdmissionBcs }), field => { field.value.admission_state = 1 })
  const revoked = await readNativeShowcase(f.client, f.target, input, signal())
  expect(revoked.styles).toEqual([])
  expect(revoked.identity).not.toBe(first.identity)
  f.set(f.admissionId, bcs.struct('Field', { id: bcs.Address, name: bcs.Address, value: EquipmentPackAdmissionBcs }), field => { field.value.admission_state = 0 })
  f.set(f.packStyleId, bcs.struct('Field', { id: bcs.Address, name: EquipmentPackStyleKeyBcs, value: EquipmentPackStyleBcs }), field => { field.value.protected = true })
  const protectedStyle = await readNativeShowcase(f.client, f.target, input, signal())
  expect(protectedStyle.styles).toEqual([])
})
it('checks current Showcase closure before rendering and rejects old identity after an owner change', async () => {
  const f = publicWardrobeFixture()
  const value = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14) }, signal())
  f.set(f.inventoryId, WardrobeInventoryFieldBcs, field => { field.value.showcase_owner = null })
  await expect(renderNativeShowcase({ client: f.client, target: f.target, soulId: id(12), stateId: id(14),
    styleKey: null, expectedIdentity: value.identity, signal: signal() })).rejects.toThrow('Showcase changed')
})

it('previews a Soul-owned Pack new Part before chain attachment using an isolated draft and its actual definition source', async () => {
  const f = publicWardrobeFixture(nativeRenderSourceFixture()), pass = addSoulPass(f)
  const { definitionId, definitions } = f.addOwnedColor(false)
  definitions.rows.parts.push({ sequence: '0', key: 'aura', label: 'Aura', kind: 0, render_order: '1', menu_order: '1',
    visible: true, required: false, slot_mode: 0, capacity: '1', track_keys: ['front'], visibility_tokens: [],
    visibility_commitment: nativeVisibilityCommitment({ level: 'PART', partKey: 'aura', itemKey: null, styleKey: null,
      definitionSource: 2, definitionSourceKey: 'winter' }, []), payload_commitment: Array(32).fill(8) })
  for (const row of definitions.rows.visibility) {
    row.part_key = 'aura'
    row.visibility_commitment = nativeVisibilityCommitment({ level: row.subject === 1 ? 'ITEM' : 'STYLE',
      partKey: 'aura', itemKey: row.item_key, styleKey: row.style_key, definitionSource: 2, definitionSourceKey: 'winter' }, [])
  }
  definitions.commitment = nativePackDefinitionsCommitment(definitions)
  f.set(definitionId, NativePackDefinitionsFieldBcs, field => { field.value = definitions })
  const key = { part_key: 'aura', item_key: 'pack-hat', style_key: 'snow' }
  const style = { ...f.packStyle, ...key, definition_sources: { part: 2, track: 1, color: 2 }, default_swatch_key: 'violet' }
  const styleId = f.field(f.stylesId, f.runtimeType('PackStyleKeyV8'), EquipmentPackStyleKeyBcs, key,
    f.runtimeType('PackStyleV8'), EquipmentPackStyleBcs, style)
  f.objects.delete(f.packStyleId)
  f.listStyles.mockImplementation(async () => ({ dynamicFields: [{ ...f.styleHint, fieldId: styleId,
    name: { ...f.styleHint.name, bcs: EquipmentPackStyleKeyBcs.serialize(key).toBytes() } }], hasNextPage: false, cursor: null }))
  const before = Buffer.from(f.objects.get(id(80)).contents.value).toString('hex')
  const value = await readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), pack: { passId: pass.id } }, signal())
  expect(value.styles).toHaveLength(1)
  const candidate = value.styles[0]
  expect(candidate).toMatchObject({ temporaryPart: true, selectionIndex: 1, kind: 'pack',
    selection: { part_key: 'aura', source_class: 1, source_definition_id: f.releaseId, access_subject: pass.id, selection_index: '1' } })
  expect(value.snapshot.equipment!.loadout.attached_pack_definitions).toEqual([])
  expect(value.snapshot.equipment!.loadout.selections).toHaveLength(1)
  expect(Buffer.from(f.objects.get(id(80)).contents.value).toString('hex')).toBe(before)
  const content = await readNativeRenderSource(f.client, f.target, { rootId: id(10), makerVersion: '1', rootCommitment: Array(32).fill(1),
    selections: [null, candidate.selection] })
  expect(content.layers).toMatchObject([{ selectionIndex: 1, selection: { part_key: 'aura', source_definition_id: f.releaseId }, pack: { id: f.releaseId } }])
  expect(content.visibility).toEqual({ valid: true, violations: [] })
  f.objects.delete(pass.id)
  await expect(readNativeShowcase(f.client, f.target, { soulId: id(12), stateId: id(14), pack: { passId: pass.id } }, signal())).rejects.toThrow()
  expect(Buffer.from(f.objects.get(id(80)).contents.value).toString('hex')).toBe(before)
})
