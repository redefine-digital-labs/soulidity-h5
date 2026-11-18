/// Live native Soul custody is the authority for Pack purchase and migration.
module soulidity::animacraft_pack_adapter_v1;

use soulidity::soul::{Self as soul, SoulState};
use soulidity::animacraft_v8_binding as native_proof;
use animacraft_v8_core::maker_v8::MakerRootV8;
use animacraft_v8_core::protocol_config_v8::{ProtocolConfigV8, ProtocolTreasuryV8};
use animacraft_v8_runtime::runtime_v8::{Self as runtime, MakerLoadoutV8,
    PackReleaseV8, PackRegistryV8, PackTreasuryV8, PackPassV8, SoulPackPassV1};
use animacraft_v8_core::package_binding_v8::ProductReleaseCatalogV8;
use animacraft_v8_core::treasury_v8::MakerAccessPassV8;
use animacraft_v8_runtime::runtime_seal_v8;
use animacraft_v8_seal::seal_v8::{PackDecryptProofV8, SealRegistryV8, SealPolicyConfigV8};
use std::string::String;
use sui::coin::Coin;
use sui::clock::Clock;

const EBindingMismatch: u64 = 0;

fun assert_equipment(state: &SoulState, equipment: &MakerLoadoutV8) {
    assert!(soul::animacraft_native_equipment_id_v8(state) == object::id(equipment)
        && runtime::soul_equipment_soul_id_v8(equipment) == soul::soul_id(state)
        && runtime::soul_equipment_state_id_v8(equipment) == object::id(state), EBindingMismatch);
}

public fun purchase_soul_pack_v1<PaymentCoin>(
    state: &SoulState, equipment: &mut MakerLoadoutV8,
    release: &mut PackReleaseV8<PaymentCoin>, packs: &PackRegistryV8,
    treasury: &mut PackTreasuryV8<PaymentCoin>, root: &MakerRootV8<PaymentCoin>,
    protocol: &ProtocolConfigV8, protocol_treasury: &mut ProtocolTreasuryV8<PaymentCoin>,
    payment: Coin<PaymentCoin>, expected_price: u64, expires_at_ms: u64,
    clock: &Clock, ctx: &mut TxContext,
): ID {
    assert_equipment(state, equipment);
    runtime::purchase_soul_pack_pass_v1(equipment, release, packs, treasury, root,
        protocol, protocol_treasury, payment, expected_price, expires_at_ms,
        native_proof::owner_witness(state, ctx), clock, ctx)
}

/// The gift and the license settle together. This adapter derives the holder from the selected Soul.
public fun purchase_soul_pack_with_gift_v1<C>(
    state: &SoulState, equipment: &mut MakerLoadoutV8, release: &mut PackReleaseV8<C>,
    packs: &PackRegistryV8, treasury: &mut PackTreasuryV8<C>, root: &MakerRootV8<C>,
    protocol: &ProtocolConfigV8, protocol_treasury: &mut ProtocolTreasuryV8<C>,
    product: &mut animacraft_v8_runtime::runtime_v8::ExternalItemProductV8, payment: Coin<C>,
    expected_price: u64, expires_at_ms: u64, clock: &Clock, ctx: &mut TxContext,
): ID {
    assert_equipment(state, equipment);
    runtime::purchase_soul_pack_with_gift_v1(equipment, release, packs, treasury, root, protocol,
        protocol_treasury, product, payment, expected_price, expires_at_ms,
        native_proof::owner_witness(state, ctx), clock, ctx)
}

public fun migrate_soul_pack_v1<PaymentCoin>(
    state: &SoulState, equipment: &mut MakerLoadoutV8, legacy: PackPassV8,
    release: &mut PackReleaseV8<PaymentCoin>, packs: &PackRegistryV8,
    root: &MakerRootV8<PaymentCoin>, protocol: &ProtocolConfigV8, ctx: &mut TxContext,
): ID {
    assert_equipment(state, equipment);
    runtime::migrate_pack_pass_to_soul_v1(legacy, equipment, release, packs,
        root, protocol, native_proof::owner_witness(state, ctx), ctx)
}

public fun assert_soul_pack_read_v1<PaymentCoin>(
    state: &SoulState, equipment: &MakerLoadoutV8,
    release: &PackReleaseV8<PaymentCoin>, pass: &SoulPackPassV1,
    protocol: &ProtocolConfigV8, ctx: &TxContext,
) {
    assert_equipment(state, equipment);
    runtime::assert_soul_pack_read_v1(equipment, release, pass, protocol,
        native_proof::read_owner_witness(state, ctx), ctx);
}

/// Keep the native witness inside this adapter. Only the exact selected,
/// encrypted Pack row receives a transaction-local decrypt proof.
public fun certify_protected_soul_pack_entitlement_v1<PaymentCoin>(
    state: &SoulState, equipment: &MakerLoadoutV8,
    packs: &PackRegistryV8, release: &PackReleaseV8<PaymentCoin>, pass: &SoulPackPassV1,
    catalog: &ProductReleaseCatalogV8, root: &MakerRootV8<PaymentCoin>, access: &MakerAccessPassV8,
    seal_registry: &SealRegistryV8, seal_policy: &SealPolicyConfigV8,
    selection_index: u64, part_key: String, item_key: String, style_key: String,
    asset_content_commitment: vector<u8>, ciphertext_blob_id: String, ciphertext_sha256: vector<u8>,
    ciphertext_blob_commitment: vector<u8>, certification_commitment: vector<u8>, seal_id: vector<u8>,
    protocol: &ProtocolConfigV8, ctx: &TxContext,
): PackDecryptProofV8 {
    assert_equipment(state, equipment);
    runtime_seal_v8::certify_protected_soul_pack_entitlement_v1(equipment, packs, release, pass,
        catalog, root, access, seal_registry, seal_policy, selection_index, part_key, item_key, style_key,
        asset_content_commitment, ciphertext_blob_id, ciphertext_sha256, ciphertext_blob_commitment,
        certification_commitment, seal_id, protocol, native_proof::read_owner_witness(state, ctx), ctx)
}
