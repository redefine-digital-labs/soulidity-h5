import { expect, it } from 'vitest'
import { nativeEquipmentPackFixture } from './fixtures/native-equipment-pack'
import { packSelectionEligibility } from '../../web/lib/animacraft/equipment-eligibility'
import { matchesEquipmentPackEntitlement } from '../../web/lib/animacraft/equipment-pack-attachment'
import { completeId as id } from './fixtures/native-complete-read'

async function fixture() {
  const source = nativeEquipmentPackFixture()
  const snapshot = await source.readPack()
  const selected = snapshot.source!.pack!.selected!
  snapshot.owner = id(999)
  selected.release.lifecycle = 5
  selected.release.access_kind = 1
  selected.soulBinding = { soulId: snapshot.soulId, stateId: snapshot.stateId,
    protocolConfigId: snapshot.release.protocolConfigId, equipmentId: snapshot.equipment!.loadout.id }
  return { snapshot, selected }
}

it('follows the same Soul entitlement after its owner changes', async () => {
  const { snapshot, selected } = await fixture()
  expect(selected.pass.holder).not.toBe(snapshot.owner)
  expect(matchesEquipmentPackEntitlement(snapshot, selected)).toBe(true)
})

it.each(['soulId', 'stateId', 'protocolConfigId', 'equipmentId'] as const)
('rejects the same Pass against a different %s', async field => {
  const { snapshot, selected } = await fixture()
  selected.soulBinding![field] = id(998)
  expect(matchesEquipmentPackEntitlement(snapshot, selected)).toBe(false)
})

it('retains the current admission gate when a Soul-bound Pack is selected again', async () => {
  const { snapshot, selected } = await fixture()
  selected.admission!.admission_state = 1
  const style = selected.styles[0]
  const result = packSelectionEligibility(snapshot, { selection: { baseRegistryId: snapshot.source!.base.id,
    releaseId: selected.release.id, passId: selected.pass.id, entitlementKind: 'soul',
    partKey: style.part_key, itemKey: style.item_key, styleKey: style.style_key, swatchKey: null } })
  expect(result.allowed).toBe(false)
  expect(result.reason).toContain('not admitted')
})
