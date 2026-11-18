/// Private named library on the original Soul and State, after holder cutover.
module soulidity::named_loadout_gated_v2;

use std::string::String;
use sui::event;
use soulidity::kind_registry::KindRegistry;
use soulidity::named_loadout_v1::{Self as named, HeadV1};
use soulidity::protocol_gate::{Self as gate, ProtocolGate};
use soulidity::soul::{Self as soul, SoulState};
use animacraft_v8_core::protocol_config_v8::ProtocolConfigV8;
use animacraft_v8_runtime::runtime_v8::MakerLoadoutV8;

public struct NamedLoadoutCutover has copy, drop {
    soul_id: ID,
    state_id: ID,
    gate_id: ID,
    owner: address,
    ownership_epoch: u64,
    legacy_revision: u64,
}

public fun cutover(gate: &ProtocolGate, registry: &KindRegistry, state: &mut SoulState,
    expected_epoch: u64, expected_legacy_revision: u64, ctx: &TxContext) {
    gate::assert_bound_live(gate, registry);
    named::cutover(state, expected_epoch, expected_legacy_revision, ctx);
    event::emit(NamedLoadoutCutover {
        soul_id: soul::soul_id(state), state_id: object::id(state), gate_id: object::id(gate),
        owner: ctx.sender(), ownership_epoch: expected_epoch, legacy_revision: expected_legacy_revision,
    });
}

public fun current_head(state: &SoulState): Option<HeadV1> {
    named::current_head_v2(state)
}

public fun save(gate: &ProtocolGate, registry: &KindRegistry, state: &mut SoulState,
    equipment: &MakerLoadoutV8, protocol: &ProtocolConfigV8, expected_epoch: u64, expected_revision: u64,
    request_id: vector<u8>, blob_object_id: ID, blob_id: String, cipher_sha256: vector<u8>, cipher_bytes: u64,
    equipment_revision: u64, equipment_commitment: vector<u8>, ctx: &TxContext): u64 {
    gate::assert_bound_live(gate, registry);
    named::save_v2(state, equipment, protocol, expected_epoch, expected_revision, request_id,
        blob_object_id, blob_id, cipher_sha256, cipher_bytes, equipment_revision, equipment_commitment, ctx)
}

public fun update(gate: &ProtocolGate, registry: &KindRegistry, state: &mut SoulState,
    expected_epoch: u64, expected_revision: u64, request_id: vector<u8>, blob_object_id: ID,
    blob_id: String, cipher_sha256: vector<u8>, cipher_bytes: u64, ctx: &TxContext): u64 {
    gate::assert_bound_live(gate, registry);
    named::update_v2(state, expected_epoch, expected_revision, request_id, blob_object_id, blob_id,
        cipher_sha256, cipher_bytes, ctx)
}

public fun seal_approve(id: vector<u8>, gate: &ProtocolGate, registry: &KindRegistry, state: &SoulState,
    expected_epoch: u64, ctx: &TxContext) {
    gate::assert_bound_live(gate, registry);
    named::seal_approve_v2(id, state, expected_epoch, ctx);
}
