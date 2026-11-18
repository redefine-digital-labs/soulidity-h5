/// Shared authority for the added named-loadout ABI of the historical package.
module soulidity::protocol_gate;

use std::type_name;
use sui::event;
use sui::package::{Self as package, UpgradeCap};
use soulidity::kind_registry::{Self as kind_registry, KindRegistry};

const VERSION: u64 = 1;
const EVersionMismatch: u64 = 0;
const EPaused: u64 = 1;
const EWrongCap: u64 = 2;
const EWrongUpgrade: u64 = 3;
const EWrongRegistryBinding: u64 = 4;

public struct ProtocolGate has key {
    id: UID,
    version: u64,
    paused: bool,
}

public struct ProtocolGateCap has key, store {
    id: UID,
    gate_id: ID,
}

public struct NamedLoadoutGateCreated has copy, drop {
    gate_id: ID,
    cap_id: ID,
    registry_id: ID,
    version: u64,
}

public struct NamedLoadoutGatePaused has copy, drop {
    gate_id: ID,
    paused: bool,
}

/// Called after the first gated upgrade commits. Sui skips init on upgrades.
public fun bootstrap(upgrade: &UpgradeCap, registry: &mut KindRegistry, ctx: &mut TxContext): ProtocolGateCap {
    assert!(package::upgrade_package(upgrade).to_address() == type_name::defining_id<ProtocolGate>(), EWrongUpgrade);
    let registry_id = object::id(registry);
    let gate = ProtocolGate { id: object::new(ctx), version: VERSION, paused: true };
    let gate_id = object::id(&gate);
    kind_registry::bind_named_loadout_gate(registry, gate_id);
    let cap = ProtocolGateCap { id: object::new(ctx), gate_id };
    event::emit(NamedLoadoutGateCreated { gate_id, cap_id: object::id(&cap), registry_id, version: VERSION });
    transfer::share_object(gate);
    cap
}

public fun set_paused(gate: &mut ProtocolGate, cap: &ProtocolGateCap, paused: bool) {
    assert!(object::id(gate) == cap.gate_id, EWrongCap);
    gate.paused = paused;
    event::emit(NamedLoadoutGatePaused { gate_id: cap.gate_id, paused });
}

public(package) fun assert_live(gate: &ProtocolGate) {
    assert!(gate.version == VERSION, EVersionMismatch);
    assert!(!gate.paused, EPaused);
}

public(package) fun assert_bound_live(gate: &ProtocolGate, registry: &KindRegistry) {
    assert_live(gate);
    assert!(kind_registry::named_loadout_gate(registry) == object::id(gate), EWrongRegistryBinding);
}

#[test_only]
public(package) fun new_for_testing(version: u64, paused: bool, ctx: &mut TxContext): ProtocolGate {
    ProtocolGate { id: object::new(ctx), version, paused }
}

#[test_only]
public(package) fun destroy_for_testing(gate: ProtocolGate) {
    let ProtocolGate { id, version: _, paused: _ } = gate;
    id.delete();
}
