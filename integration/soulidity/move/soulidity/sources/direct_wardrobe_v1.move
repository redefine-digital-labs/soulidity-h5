module soulidity::direct_wardrobe_v1;

use std::string::String;
use sui::{dynamic_field as df, transfer::Receiving};
use animacraft_v8_core::maker_v8::MakerRootV8;
use animacraft_v8_runtime::runtime_v8::{Self as runtime, RuntimeDefinitionRegistryV8, PackRegistryV8,
    PublicSlotSpecV1, OwnedExternalItemV8, ExternalItemProductV8};
use soulidity::soul::{Self as soul, Soul, SoulState};
use animacraft_v8_core::protocol_config_v8::ProtocolConfigV8;
use soulidity::{original_slot_v1 as original, animacraft_v8_binding as native_proof};
use sui::kiosk::{Self as kiosk, Kiosk};
use kiosk::personal_kiosk::{Self as personal, PersonalKioskCap};

const EOwner: u64 = 0;
const EListed: u64 = 1;
const EAlreadyEnabled: u64 = 2;
const EInvalidSlot: u64 = 3;
const EStale: u64 = 4;
const EUnknownItem: u64 = 5;
const ENotDirectUpload: u64 = 6;
const EPublicReference: u64 = 7;

public struct DirectWardrobeKeyV1 has copy, drop, store {}
public struct LocalSlotV1 has copy, drop, store { key: String, reference: vector<u8>, capacity: u64, required: bool, original: Option<vector<u8>>, adopted: Option<PublicSlotSpecV1>, publication: Option<ID>, adopted_original: Option<ID> }
public struct ItemV1 has copy, drop, store { id: ID, product: ID, slot: String, style: String, asset: vector<u8>, worn: Option<u64> }
public struct ManifestV1 has copy, drop, store {
    soul: ID, state: ID, revision: u64, original_layers: vector<u8>, slots: vector<LocalSlotV1>, items: vector<ItemV1>,
}

public fun enabled(state: &SoulState): bool { df::exists(soul::direct_inventory_uid_v1(state), DirectWardrobeKeyV1 {}) }
public fun manifest(state: &SoulState): &ManifestV1 { df::borrow(soul::direct_inventory_uid_v1(state), DirectWardrobeKeyV1 {}) }
public fun item_ids(state: &SoulState): vector<ID> { manifest(state).items.map_ref!(|i| i.id) }
public fun item_worn(state: &SoulState, id: ID): Option<u64> { manifest(state).items[item_index(manifest(state), id)].worn }
public fun fixed_item_style(state: &SoulState, id: ID): String { manifest(state).items[item_index(manifest(state), id)].style }
public fun adopted_spec(state: &SoulState, key: String): Option<PublicSlotSpecV1> {
    manifest(state).slots[slot_index(manifest(state), key)].adopted
}
public fun revision(state: &SoulState): u64 { manifest(state).revision }

fun assert_holder(state: &SoulState, ctx: &TxContext) {
    assert!(soul::current_owner(state) == ctx.sender(), EOwner);
    assert!(!soul::is_listed(state), EListed);
}
fun edit(state: &mut SoulState, epoch: u64, expected: u64, ctx: &TxContext): &mut ManifestV1 {
    assert_holder(state, ctx);
    assert!(soul::ownership_epoch(state) == epoch && revision(state) == expected, EStale);
    df::borrow_mut(soul::direct_inventory_uid_mut_v1(state), DirectWardrobeKeyV1 {})
}
fun new_slot(key: String, reference: vector<u8>, capacity: u64): LocalSlotV1 {
    assert!(key.length() > 0 && key.length() <= 128 && reference.length() == 32 && capacity > 0 && capacity <= 3, EInvalidSlot);
    LocalSlotV1 { key, reference, capacity, required: false, original: option::none(), adopted: option::none(), publication: option::none(), adopted_original: option::none() }
}
public fun enable(state: &mut SoulState, kiosk: &Kiosk, cap: &PersonalKioskCap, original_layers: vector<u8>, key: String, reference: vector<u8>,
    capacity: u64, epoch: u64, ctx: &TxContext) {
    assert_holder(state, ctx);
    assert!(!enabled(state), EAlreadyEnabled);
    assert!(soul::current_kiosk_id(state) == object::id(kiosk), ENotDirectUpload);
    let original = kiosk::borrow<Soul>(kiosk, personal::borrow(cap), soul::soul_id(state));
    assert!(soul::provenance_kind(original) == soul::provenance_native() && !soul::has_animacraft_provenance(state), ENotDirectUpload);
    assert!(epoch == soul::ownership_epoch(state) && original_layers.length() == 32, EStale);
    let data = ManifestV1 { soul: soul::soul_id(state), state: object::id(state), original_layers, revision: 1,
        slots: vector[new_slot(key, reference, capacity)], items: vector[] };
    df::add(soul::direct_inventory_uid_mut_v1(state), DirectWardrobeKeyV1 {}, data);
}
/// Required slots keep their original fixed look even when the holder takes back every portable item.
public fun enable_with_required_default(state: &mut SoulState, kiosk: &Kiosk, cap: &PersonalKioskCap,
    original_layers: vector<u8>, key: String, reference: vector<u8>, capacity: u64, default_asset: vector<u8>, epoch: u64, ctx: &TxContext) {
    assert!(default_asset.length() == 32, EInvalidSlot);
    enable(state, kiosk, cap, original_layers, key, reference, capacity, epoch, ctx);
    let m = edit(state, epoch, 1, ctx);
    m.slots[0].required = true;
    m.slots[0].original = option::some(default_asset);
}
public fun appearance(state: &SoulState, key: String, position: u64): Option<vector<u8>> {
    let m = manifest(state);
    let slot = &m.slots[slot_index(m, key)];
    assert!(position < slot.capacity, EInvalidSlot);
    let mut i = 0;
    while (i < m.items.length()) {
        let row = &m.items[i];
        if (row.slot == key && row.worn == option::some(position)) return option::some(row.asset);
        i = i + 1;
    };
    if (position == 0 && slot.required) slot.original else option::none()
}
public fun add_required_slot(state: &mut SoulState, key: String, reference: vector<u8>, capacity: u64, default_asset: vector<u8>,
    epoch: u64, expected: u64, ctx: &TxContext) {
    assert!(default_asset.length() == 32, EInvalidSlot);
    add_slot(state, key, reference, capacity, epoch, expected, ctx);
    let m = edit(state, epoch, expected + 1, ctx);
    let idx = slot_index(m, key);
    m.slots[idx].required = true;
    m.slots[idx].original = option::some(default_asset);
}
public fun add_slot(state: &mut SoulState, key: String, reference: vector<u8>, capacity: u64, epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    assert!(!m.slots.any!(|p| p.key == key), EInvalidSlot);
    m.slots.push_back(new_slot(key, reference, capacity));
    m.revision = m.revision + 1;
}
/// The holder explicitly releases this reference to third parties for making compatible equipment.
public fun publish_original_slot(state: &mut SoulState, config: &ProtocolConfigV8, key: String, width: u32, height: u32,
    reference_blob: String, reference_sha256: vector<u8>, allow_reference_use: bool, epoch: u64, expected: u64, ctx: &mut TxContext): ID {
    let proof = native_proof::owner_witness(state, ctx);
    let m = edit(state, epoch, expected, ctx);
    let idx = slot_index(m, key);
    let slot = &mut m.slots[idx];
    assert!(unbound(slot), EInvalidSlot);
    assert!(allow_reference_use && slot.reference == reference_sha256, EPublicReference);
    let publication = original::publish(config, proof, m.soul, m.state, epoch, key, slot.capacity, slot.required,
        width, height, reference_blob, reference_sha256, ctx);
    slot.publication = option::some(publication);
    m.revision = m.revision + 1;
    publication
}
public fun original_slot_publication(state: &SoulState, key: String): Option<ID> {
    manifest(state).slots[slot_index(manifest(state), key)].publication
}
fun unbound(slot: &LocalSlotV1): bool {
    slot.publication.is_none() && slot.adopted.is_none() && slot.adopted_original.is_none()
}
/// Distinguish a local publication from adoption; adoption conveys compatibility only.
public fun adopted_original_publication(state: &SoulState, key: String): Option<ID> {
    manifest(state).slots[slot_index(manifest(state), key)].adopted_original
}
fun original_source(slot: &LocalSlotV1): ID {
    if (slot.publication.is_some()) *slot.publication.borrow() else *slot.adopted_original.borrow()
}
public fun adopt_original(state: &mut SoulState, key: String, publication: &original::DirectSlotPublicationV1,
    quoted_publication: ID, local_width: u32, local_height: u32, epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let (_, origin_state, _, _) = original::origin(publication);
    let (_, capacity, _, width, height, _, _) = original::reference(publication);
    let id = object::id(publication);
    assert!(origin_state != m.state && id == quoted_publication, EInvalidSlot);
    let index = slot_index(m, key);
    let slot = &mut m.slots[index];
    assert!(unbound(slot) && slot.capacity == capacity && local_width == width && local_height == height, EInvalidSlot);
    slot.adopted_original = option::some(id);
    m.revision = m.revision + 1;
}
fun slot_index(m: &ManifestV1, key: String): u64 {
    let mut i = 0;
    while (i < m.slots.length()) { if (m.slots[i].key == key) return i; i = i + 1; };
    abort EInvalidSlot
}
fun item_index(m: &ManifestV1, id: ID): u64 {
    let mut i = 0;
    while (i < m.items.length()) { if (m.items[i].id == id) return i; i = i + 1; };
    abort EUnknownItem
}
public fun adopt<C>(state: &mut SoulState, key: String, root: &MakerRootV8<C>, definitions: &RuntimeDefinitionRegistryV8,
    registry: &PackRegistryV8, published_part: String, epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let i = slot_index(m, key);
    let spec = runtime::public_slot_spec_v1(root, definitions, registry, published_part);
    let p = &mut m.slots[i];
    assert!(unbound(p) && p.capacity == runtime::public_slot_capacity_v1(&spec), EInvalidSlot);
    p.adopted = option::some(spec);
    m.revision = m.revision + 1;
}
public fun deposit(state: &mut SoulState, key: String, registry: &PackRegistryV8, product: &ExternalItemProductV8,
    item: OwnedExternalItemV8, epoch: u64, expected: u64, ctx: &TxContext) {
    let parent = object::id(state);
    let m = edit(state, epoch, expected, ctx);
    let slot = &m.slots[slot_index(m, key)];
    let (id, style, asset) = runtime::deposit_adopted_external_v1(slot.adopted.borrow(), registry, product, item, parent, ctx);
    m.items.push_back(ItemV1 { id, style, asset, product: object::id(product), slot: key, worn: option::none() });
    m.revision = m.revision + 1;
}
public fun wear(state: &mut SoulState, id: ID, position: u64, registry: &PackRegistryV8, product: &ExternalItemProductV8,
    epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let row = m.items[item_index(m, id)];
    let slot = &m.slots[slot_index(m, row.slot)];
    assert!(row.product == object::id(product), EInvalidSlot);
    let (style, asset) = runtime::adopted_item_style_v1(slot.adopted.borrow(), registry, product);
    equip(m, id, position, style, asset)
}
public fun deposit_original(state: &mut SoulState, key: String, product: &original::Product, item: OwnedExternalItemV8,
    epoch: u64, expected: u64, ctx: &TxContext) {
    let parent = object::id(state);
    let m = edit(state, epoch, expected, ctx);
    let slot = &m.slots[slot_index(m, key)];
    let (id, style, asset) = original::deposit(product, original_source(slot), item, parent, ctx);
    m.items.push_back(ItemV1 { id, style, asset, product: object::id(product), slot: key, worn: option::none() });
    m.revision = m.revision + 1;
}
public fun wear_original(state: &mut SoulState, id: ID, position: u64, product: &original::Product,
    epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let row = m.items[item_index(m, id)];
    let slot = &m.slots[slot_index(m, row.slot)];
    assert!(row.product == object::id(product), EInvalidSlot);
    let (style, asset) = original::style_for(product, original_source(slot));
    equip(m, id, position, style, asset)
}
fun equip(m: &mut ManifestV1, id: ID, position: u64, style: String, asset: vector<u8>) {
    let idx = item_index(m, id);
    let row = m.items[idx];
    assert!(position < m.slots[slot_index(m, row.slot)].capacity, EInvalidSlot);
    assert!(row.style == style && row.asset == asset, EInvalidSlot);
    m.items.do_mut!(|it| { if (it.slot == row.slot && it.worn == option::some(position)) it.worn = option::none() });
    m.items[idx].worn = option::some(position);
    m.revision = m.revision + 1;
}
public fun unequip(state: &mut SoulState, id: ID, epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let idx = item_index(m, id);
    m.items[idx].worn = option::none();
    m.revision = m.revision + 1;
}
public fun withdraw(state: &mut SoulState, id: ID, ticket: Receiving<OwnedExternalItemV8>, epoch: u64, expected: u64, ctx: &TxContext) {
    let m = edit(state, epoch, expected, ctx);
    let idx = item_index(m, id);
    let _ = m.items.remove(idx);
    m.revision = m.revision + 1;
    runtime::withdraw_adopted_external_v1(soul::direct_inventory_uid_mut_v1(state), ticket, id, ctx);
}
