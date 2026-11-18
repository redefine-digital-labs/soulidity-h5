import { deriveDynamicFieldID } from '@mysten/sui/utils'
import { nativeEquipmentFixture } from './native-equipment'
import { completeId as id } from './native-complete-read'
import { EquipmentBaseItemBcs } from '../../../web/lib/animacraft/native-equipment'
import { WardrobeInventoryFieldBcs, WardrobeCustodyFieldBcs } from '../../../web/lib/animacraft/native-wardrobe-custody'

export function wardrobeCustodyFixture(equipped = true) {
  const fixture = nativeEquipmentFixture()
  const runtimePackage = fixture.objects.get(id(71)).package
  for (const datatypeName of ['SoulEquipmentLayoutKeyV8', 'SoulWardrobeV1', 'SoulWardrobeCustodyKeyV1', 'SoulWardrobeCustodyV1']) {
    runtimePackage.typeOrigins.push({ moduleName: 'runtime_v8', datatypeName,
      packageId: datatypeName === 'SoulEquipmentLayoutKeyV8' ? id(70) : id(71) })
  }
  const type = (name: string) => `${id(name === 'SoulEquipmentLayoutKeyV8' ? 70 : 71)}::runtime_v8::${name}`
  const inventoryId = deriveDynamicFieldID(id(80), type('SoulEquipmentLayoutKeyV8'), new Uint8Array([0]))
  const custodyId = deriveDynamicFieldID(id(84), type('SoulWardrobeCustodyKeyV1'), new Uint8Array([0]))
  fixture.set(id(84), EquipmentBaseItemBcs, item => {
    item.holder = id(84)
    item.ownership_epoch = '1'
    if (!equipped) item.equip_lock = null
  })
  fixture.objects.get(id(84)).owner.address = id(80)
  fixture.editLoadout(loadout => {
    if (equipped) loadout.selections[0].source_epoch = '1'
    else { loadout.selections = [null]; loadout.selection_count = '0' }
  })
  fixture.put(inventoryId, `0x2::dynamic_field::Field<${type('SoulEquipmentLayoutKeyV8')},${type('SoulWardrobeV1')}>`,
    WardrobeInventoryFieldBcs, { id: inventoryId, name: { dummy_field: false }, value: {
      version: '1', revision: '1', assets: [{ item_id: id(84), asset_class: 1, equipped, withdrawable: true }],
      listing_commitment: null, showcase_owner: null, showcase_epoch: '0',
    } }, 2, id(80))
  fixture.put(custodyId, `0x2::dynamic_field::Field<${type('SoulWardrobeCustodyKeyV1')},${type('SoulWardrobeCustodyV1')}>`,
    WardrobeCustodyFieldBcs, { id: custodyId, name: { dummy_field: false }, value: { equipment_id: id(80), soul_id: id(12) } }, 2, id(84))
  return { ...fixture, inventoryId, custodyId, wardrobeType: type }
}
