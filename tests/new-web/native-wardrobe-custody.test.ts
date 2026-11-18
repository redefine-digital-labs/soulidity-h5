import { expect, it } from 'vitest'
import { bcs } from '@mysten/sui/bcs'
import { wardrobeCustodyFixture } from './fixtures/wardrobe-custody'
import { nativeEquipmentFixture } from './fixtures/native-equipment'
import { completeId as id } from './fixtures/native-complete-read'
import { WardrobeInventoryFieldBcs, WardrobeCustodyFieldBcs } from '../../web/lib/animacraft/native-wardrobe-custody'
import { EquipmentBaseItemBcs, EquipmentKeyBcs, EquipmentBindingFieldBcs } from '../../web/lib/animacraft/native-equipment'
import { NativeSoulStateBcs } from '../../web/lib/animacraft/native-receive'

it.each([false, true])('reads original custody and actual equipped=%s independently of wallet ownership', async equipped => {
  const fixture = wardrobeCustodyFixture(equipped)
  const result = await fixture.read()
  expect(result.release.wardrobeCustodyVersion).toBe(1)
  expect(result.wardrobe).toMatchObject({ status: 'ACTIVE', inventory: { revision: '1' },
    items: [{ kind: 'base', item: { id: id(84), holder: id(84) } }] })
  expect(result.equipment?.instances).toHaveLength(equipped ? 1 : 0)
})

it('retains the old wallet equipment reader when the pinned package has no custody ABI', async () => {
  const result = await nativeEquipmentFixture().read()
  expect(result.wardrobe).toBeNull()
  expect(result.release.wardrobeCustodyVersion).toBeUndefined()
  expect(result.equipment?.instances[0].item.holder).toBe(id(11))
})

it('recognizes explicit legacy migration under the upgraded Runtime without inventing custody', async () => {
  const fixture = wardrobeCustodyFixture()
  const legacy = bcs.struct('Field', { id: bcs.Address, name: EquipmentKeyBcs, value: bcs.bool() })
  fixture.put(fixture.inventoryId, `0x2::dynamic_field::Field<${fixture.wardrobeType('SoulEquipmentLayoutKeyV8')},bool>`,
    legacy, { id: fixture.inventoryId, name: { dummy_field: false }, value: true }, 2, id(80))
  fixture.set(id(84), EquipmentBaseItemBcs, item => { item.holder = id(11) })
  fixture.objects.get(id(84)).owner.address = id(11)
  const result = await fixture.read()
  expect(result.wardrobe?.status).toBe('LEGACY')
  expect(result.wardrobe?.items).toEqual([])
})

it('keeps the same original instance across a current Soul owner rotation', async () => {
  const fixture = wardrobeCustodyFixture()
  fixture.set(id(14), NativeSoulStateBcs, state => { state.current_owner = id(999); state.ownership_epoch = '1' })
  fixture.editLoadout(loadout => { loadout.holder = id(999) })
  fixture.set(fixture.bindingId, EquipmentBindingFieldBcs, field => { field.value.holder = id(999); field.value.ownership_epoch = '1' })
  const result = await fixture.read()
  expect(result.owner).toBe(id(999))
  expect(result.wardrobe?.items[0].item.id).toBe(id(84))
  expect(result.wardrobe?.items[0].item.holder).toBe(id(84))
})

it.each(['wallet owner', 'logical holder', 'wrong Soul', 'wrong parent', 'duplicate', 'false equipped', 'missing member', 'wrong class', 'withdrawable'])
('rejects %s custody substitution', async problem => {
  const fixture = wardrobeCustodyFixture()
  if (problem === 'wallet owner') fixture.objects.get(id(84)).owner.address = id(11)
  if (problem === 'logical holder') fixture.set(id(84), EquipmentBaseItemBcs, item => { item.holder = id(11) })
  if (problem === 'wrong Soul') fixture.set(fixture.custodyId, WardrobeCustodyFieldBcs, field => { field.value.soul_id = id(998) })
  if (problem === 'wrong parent') fixture.objects.get(fixture.custodyId).owner.address = id(997)
  if (['duplicate', 'false equipped', 'missing member', 'wrong class', 'withdrawable'].includes(problem)) {
    fixture.set(fixture.inventoryId, WardrobeInventoryFieldBcs, field => {
      if (problem === 'duplicate') field.value.assets.push(field.value.assets[0])
      if (problem === 'false equipped') field.value.assets[0].equipped = false
      if (problem === 'missing member') field.value.assets = []
      if (problem === 'wrong class') field.value.assets[0].asset_class = 2
      if (problem === 'withdrawable') field.value.assets[0].withdrawable = false
    })
  }
  await expect(fixture.read()).rejects.toThrow()
})


it.each(['current', 'previous owner', 'previous epoch'])('derives the public showcase from %s opt-in', async approval => {
  const fixture = wardrobeCustodyFixture()
  fixture.set(id(14), NativeSoulStateBcs, state => { state.is_listed = true })
  fixture.set(fixture.inventoryId, WardrobeInventoryFieldBcs, field => {
    field.value.listing_commitment = Array(32).fill(1)
    field.value.showcase_owner = approval === 'previous owner' ? id(999) : id(11)
    field.value.showcase_epoch = approval === 'previous epoch' ? '1' : '0'
  })
  const value = await fixture.read()
  expect(value.wardrobe?.showcase?.enabled).toBe(approval === 'current')
})
