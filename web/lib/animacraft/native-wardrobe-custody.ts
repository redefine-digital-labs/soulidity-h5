import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { deriveDynamicFieldID, normalizeStructTag } from '@mysten/sui/utils'
import { decodeNativeBcs, NativeReceiveError, receiveId } from './native-receive'
import { EquipmentBaseItemBcs, EquipmentExternalItemBcs,
  type EquipmentLoadoutBcs, type EquipmentReadSet } from './native-equipment'

const Address = bcs.Address
const EmptyKey = bcs.struct('WardrobeKey', { dummy_field: bcs.bool() })
export const WardrobeAssetBcs = bcs.struct('SoulWardrobeAssetV1', {
  item_id: Address, asset_class: bcs.u8(), equipped: bcs.bool(), withdrawable: bcs.bool(),
})
export const WardrobeInventoryBcs = bcs.struct('SoulWardrobeV1', {
  version: bcs.u64(), revision: bcs.u64(), assets: bcs.vector(WardrobeAssetBcs),
  listing_commitment: bcs.option(bcs.vector(bcs.u8())),
  showcase_owner: bcs.option(Address), showcase_epoch: bcs.u64(),
})
export const WardrobeInventoryFieldBcs = bcs.struct('Field', {
  id: Address, name: EmptyKey, value: WardrobeInventoryBcs,
})
const LegacyLayoutFieldBcs = bcs.struct('Field', {
  id: Address, name: EmptyKey, value: bcs.bool(),
})
export const WardrobeCustodyBcs = bcs.struct('SoulWardrobeCustodyV1', {
  equipment_id: Address, soul_id: Address,
})
export const WardrobeCustodyFieldBcs = bcs.struct('Field', {
  id: Address, name: EmptyKey, value: WardrobeCustodyBcs,
})
export interface WardrobeTypeOrigins {
  layoutKey: string
  inventory: string
  custodyKey: string
  custody: string
  base: string
  external: string
}
export type WardrobeItem =
  | { kind: 'base'; item: ReturnType<typeof EquipmentBaseItemBcs.parse> }
  | { kind: 'external'; item: ReturnType<typeof EquipmentExternalItemBcs.parse> }
export interface WardrobeCustodySnapshot {
  status: 'LEGACY' | 'ACTIVE'
  fieldId: string
  inventory: ReturnType<typeof WardrobeInventoryBcs.parse> | null
  items: WardrobeItem[]
  showcase: { enabled: boolean; owner: string | null; ownershipEpoch: string } | null
}
function check(value: unknown, message: string): asserts value {
  if (!value) throw new NativeReceiveError('NATIVE_WARDROBE_CUSTODY_INVALID', message)
}

/** Validate the stored inventory and each original object against the same
 * optimistic read set used for Soul ownership and its current selections. */
export async function readNativeWardrobeCustody(client: SuiGrpcClient, reads: EquipmentReadSet,
  types: WardrobeTypeOrigins, loadout: ReturnType<typeof EquipmentLoadoutBcs.parse>,
  soulId: string, owner: string, ownershipEpoch: string, listed: boolean): Promise<WardrobeCustodySnapshot> {
  const keyBytes = EmptyKey.serialize({ dummy_field: false }).toBytes()
  const fieldId = deriveDynamicFieldID(loadout.id, types.layoutKey, keyBytes)
  const { response } = await client.ledgerService.getObject({ objectId: fieldId,
    readMask: { paths: ['object_id', 'version', 'digest', 'owner', 'object_type', 'contents'] } })
  const legacyType = `0x2::dynamic_field::Field<${types.layoutKey},bool>`
  if (response.object?.objectType && normalizeStructTag(response.object.objectType) === normalizeStructTag(legacyType)) {
    const legacy = decodeNativeBcs(LegacyLayoutFieldBcs, reads.accept(response.object, fieldId, legacyType, 2, loadout.id))
    check(legacy.id === fieldId && !legacy.name.dummy_field && legacy.value, 'Legacy equipment layout mismatch')
    return { status: 'LEGACY', fieldId, inventory: null, items: [], showcase: null }
  }
  const field = decodeNativeBcs(WardrobeInventoryFieldBcs, reads.accept(response.object, fieldId,
    `0x2::dynamic_field::Field<${types.layoutKey},${types.inventory}>`, 2, loadout.id))
  const inventory = field.value
  check(field.id === fieldId && !field.name.dummy_field && inventory.version === '1'
    && inventory.assets.length <= 500 && (!inventory.listing_commitment || inventory.listing_commitment.length === 32),
  'Wardrobe inventory version or identity mismatch')
  const seen = new Set<string>()
  for (const asset of inventory.assets) {
    receiveId(asset.item_id)
    check(!seen.has(asset.item_id) && [1, 2].includes(asset.asset_class), 'Duplicate or invalid wardrobe asset')
    seen.add(asset.item_id)
  }
  const items: WardrobeItem[] = []
  for (let start = 0; start < inventory.assets.length; start += 16) {
    const results = await Promise.allSettled(inventory.assets.slice(start, start + 16).map(async asset => {
      const itemId = asset.item_id
      // Runtime transfers key-only items to this equipment's address. The
      // holder field uses the original item's own address as its stable anchor.
      const entry: WardrobeItem = asset.asset_class === 1
        ? { kind: 'base', item: decodeNativeBcs(EquipmentBaseItemBcs, await reads.read(itemId, types.base, 1, loadout.id)) }
        : { kind: 'external', item: decodeNativeBcs(EquipmentExternalItemBcs, await reads.read(itemId, types.external, 1, loadout.id)) }
      const item = entry.item
      check(item.id === itemId && item.version === '8' && item.holder === itemId
        && item.transferable === asset.withdrawable && Boolean(item.equip_lock) === asset.equipped,
      'Wardrobe object holder, lock or transferability mismatch')
      const custodyId = deriveDynamicFieldID(itemId, types.custodyKey, keyBytes)
      const custody = decodeNativeBcs(WardrobeCustodyFieldBcs, await reads.read(custodyId,
        `0x2::dynamic_field::Field<${types.custodyKey},${types.custody}>`, 2, itemId))
      check(custody.id === custodyId && !custody.name.dummy_field
        && custody.value.equipment_id === loadout.id && custody.value.soul_id === soulId,
      'Wardrobe object belongs to a different Soul')
      const selections = loadout.selections.filter(row => row?.access_subject === itemId)
      check(asset.equipped ? selections.length === 1 && item.equip_lock?.loadout_id === loadout.id
        && selections[0]?.selection_index === item.equip_lock.selection_index
        && selections[0]?.source_class === (asset.asset_class === 1 ? 0 : 2)
        && selections[0]?.source_epoch === item.ownership_epoch
        && BigInt(item.equip_lock.equip_revision) > 0n
        && BigInt(item.equip_lock.equip_revision) <= BigInt(loadout.revision)
        : selections.length === 0, 'Wardrobe inventory and actual equipment disagree')
      if (entry.kind === 'base') {
        const base = entry.item
        check(base.root_id === loadout.root_id && base.root_version === loadout.root_version
          && base.definition_registry_id === loadout.definition_registry_id && base.pack_registry_id === loadout.pack_registry_id
          && base.root_content_commitment.length === 32
          && base.root_content_commitment.every((byte, index) => byte === loadout.root_content_commitment[index]),
        'Wardrobe Base item belongs to a different Maker')
      }
      return entry
    }))
    for (const result of results) {
      if (result.status === 'rejected') throw result.reason
      items.push(result.value)
    }
  }
  check((inventory.listing_commitment !== null) === listed, 'Wardrobe listing state mismatch')
  return { status: 'ACTIVE', fieldId, inventory, items, showcase: {
    enabled: listed && inventory.showcase_owner === owner && inventory.showcase_epoch === ownershipEpoch,
    owner: inventory.showcase_owner, ownershipEpoch: inventory.showcase_epoch,
  } }
}
