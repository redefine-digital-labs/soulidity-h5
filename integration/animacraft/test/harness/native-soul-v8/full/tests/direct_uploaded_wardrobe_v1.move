#[test_only]
module native_soul_v8_graph::direct_uploaded_wardrobe_v1;

use native_soul_v8_graph::{bootstrap, active_maker as active, native_completion as complete};
use animacraft_v8_core::maker_v8::MakerRootV8;
use animacraft_v8_core::base_registry_v8::BaseDefinitionRegistryV8;
use animacraft_v8_runtime::runtime_v8::{Self as rt, RuntimeDefinitionRegistryV8,
    PackRegistryV8, ExternalItemProductV8, OwnedExternalItemV8};
use soulidity::direct_wardrobe_v1 as direct;
use soulidity::market::{Self as market, MarketConfigV2, KioskRegistry, SoulListing};
use soulidity::soul::{Self as soul, Soul, SoulState};
use soulidity::content;
use soulidity::kind_registry::{Self as kinds, KindRegistry};
use sui::test_scenario::{Self as ts, Scenario};
use sui::{sui::SUI, clock, coin, kiosk::{Self as kiosk, Kiosk}, transfer_policy::TransferPolicy};
use kiosk::personal_kiosk::{Self as personal, PersonalKioskCap};
use usdc::usdc::USDC;

const AUTHOR: address = @0xa11;
const HOLDER: address = @0xb22;
const BUYER: address = @0xc33;
public struct OriginalAsset has key, store { id: UID }

fun hash(value: u8): vector<u8> { vector::tabulate!(32, |_| value) }

fun mint_upload(s: &mut Scenario, ids: complete::MarketIds, system: &mut walrus::system::System, case: u8): (ID, ID, ID) {
    let (config, _, registry, _, _) = complete::market_ids(ids);
    let cfg = s.take_shared_by_id<MarketConfigV2>(config);
    let mut reg = s.take_shared_by_id<KioskRegistry>(registry);
    let kiosk = market::init_personal_kiosk_v2(&cfg, &mut reg, s.ctx());
    ts::return_shared(cfg); ts::return_shared(reg); s.next_tx(HOLDER);
    mint_in_kiosk(s, ids, system, case, kiosk, HOLDER, 0xD0C)
}
fun mint_in_kiosk(s: &mut Scenario, ids: complete::MarketIds, system: &mut walrus::system::System,
    case: u8, kiosk: ID, holder: address, blob_seed: u256): (ID, ID, ID) {
    let (config, _, registry, kinds, policy) = complete::market_ids(ids);
    let cfg = s.take_shared_by_id<MarketConfigV2>(config);
    let mut reg = s.take_shared_by_id<KioskRegistry>(registry);
    let kinds = s.take_shared_by_id<KindRegistry>(kinds);
    let policy = s.take_shared_by_id<TransferPolicy<Soul>>(policy);
    let mut seller = s.take_shared_by_id<Kiosk>(kiosk);
    let cap = s.take_from_sender<PersonalKioskCap>();
    let initial = vector[
        market::new_initial_content_entry(kinds::kind_soul_doc(), b"soul".to_string(), kinds::read_owner() | kinds::read_grant(),
            content::download_policy_public(), false, complete::content_blob(system, blob_seed, s.ctx()), 0, b"upload-envelope"),
        market::new_initial_content_entry(kinds::kind_memory(), b"default".to_string(), kinds::read_owner() | kinds::read_grant(),
            content::download_policy_public(), false, complete::content_blob(system, blob_seed + 1, s.ctx()), 0, b"memory-envelope"),
    ];
    let nonce = vector::tabulate!(16, |i| (i as u8));
    let cid = market::derive_mint_content_id(&reg, holder, nonce);
    let clock = clock::create_for_testing(s.ctx());
    let state = if (case == 9) market::mint_imported_in_personal_kiosk_v2(&cfg, &kinds, &mut reg, &policy, &mut seller, &cap,
        b"Imported OC".to_string(), b"Imported".to_string(), b"walrus:external".to_string(), initial, vector[],
        b"external-record".to_string(), 250, nonce, cid, &clock, s.ctx())
    else if (case == 10) {
        let source = OriginalAsset { id: object::new(s.ctx()) };
        let source_id = object::id(&source);
        kiosk::place(&mut seller,personal::borrow(&cap),source);
        market::mint_joined_in_personal_kiosk_v2<OriginalAsset>(&cfg, &kinds, &mut reg, &policy, &mut seller, &cap,
            source_id, b"Joined OC".to_string(), b"Joined".to_string(), b"walrus:joined".to_string(), initial, vector[],
            b"original-asset".to_string(), 250, nonce, cid, &clock, s.ctx())
    } else market::mint_native_in_personal_kiosk_v2(&cfg, &kinds, &mut reg, &policy, &mut seller, &cap,
        b"My independent OC".to_string(), b"Uploaded layers".to_string(), b"walrus:uploaded-portrait".to_string(),
        initial, vector[], 250, nonce, cid, &clock, s.ctx());
    assert!(!soul::has_animacraft_provenance(&state), 100);
    let state_id = object::id(&state);
    let soul_id = soul::soul_id(&state);
    market::finalize_soul_state(state);
    clock.destroy_for_testing(); ts::return_shared(cfg); ts::return_shared(reg); ts::return_shared(kinds);
    ts::return_shared(policy); ts::return_shared(seller); s.return_to_sender(cap);
    s.next_tx(holder);
    (soul_id, state_id, kiosk)
}

fun run(case: u8) {
    let mut s = ts::begin(AUTHOR);
    let (protocol, bootstrap, mut system) = bootstrap::initialize_for_testing(&mut s);
    let maker = active::new_active_reserved_part_for_testing(&mut s, protocol, bootstrap, &mut system);
    let (root_id, base_id, _, _) = active::maker_ids_for_testing(maker);
    let (defs_id, packs_id, _, _, _, _, _, _, _) = active::companion_ids_for_testing(maker);
    let market = complete::initialize_market_for_testing(&mut s);
    let root = s.take_shared_by_id<MakerRootV8<SUI>>(root_id);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(defs_id);
    let base = s.take_shared_by_id<BaseDefinitionRegistryV8>(base_id);
    let mut registry = s.take_shared_by_id<PackRegistryV8>(packs_id);
    let (mut product, controller) = rt::new_external_item_product_v8(&root, &defs, &base,
        if (case == 8) b"empty-part".to_string() else b"part".to_string(),
        b"beacon".to_string(), b"teal".to_string(), b"track".to_string(), option::none(), option::none(),
        b"fixed-teal-png".to_string(), hash(81), b"image/png".to_string(), 69, hash(82), true, s.ctx());
    let serial = rt::pack_registry_revision_v8(&registry);
    rt::register_open_slot_item_v1(&mut registry, &defs, &root, &product, serial);
    let piece = rt::mint_owned_external_item_v8(&mut product, &controller, HOLDER, s.ctx());
    let id = object::id(&piece);
    let product_id = object::id(&product);
    rt::transfer_new_owned_item_to_holder_v8(piece);
    rt::share_external_item_product_v8(product); rt::transfer_external_item_admin_cap_v8(controller, AUTHOR);
    ts::return_shared(root); ts::return_shared(defs); ts::return_shared(base); ts::return_shared(registry);
    s.next_tx(HOLDER);
    let (soul_id, state_id, seller_kiosk) = mint_upload(&mut s, market, &mut system, case);
    let key = b"my-back".to_string();
    let own_kiosk = if (case == 2) {
        s.next_tx(BUYER);
        let (cfg, _, reg, _, _) = complete::market_ids(market);
        let cfg = s.take_shared_by_id<MarketConfigV2>(cfg);
        let mut reg = s.take_shared_by_id<KioskRegistry>(reg);
        let own = market::init_personal_kiosk_v2(&cfg, &mut reg, s.ctx());
        ts::return_shared(cfg); ts::return_shared(reg); s.next_tx(BUYER);
        own
    } else seller_kiosk;
    let mut original_kiosk = s.take_shared_by_id<Kiosk>(own_kiosk);
    let cap = s.take_from_sender<PersonalKioskCap>();
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    if (case == 11) {
        let (cfg, _, reg, _, _) = complete::market_ids(market);
        let cfg = s.take_shared_by_id<MarketConfigV2>(cfg);
        let reg = s.take_shared_by_id<KioskRegistry>(reg);
        let _listing = market::list_soul_fixed_price_v2(&cfg, &reg, &mut original_kiosk, &cap, &mut state, 1000000, s.ctx());
        direct::enable(&mut state,&original_kiosk,&cap,hash(90),key,hash(91),1,0,s.ctx());
        abort 150
    };
    direct::enable(&mut state,&original_kiosk,&cap,hash(90), key, hash(91), if (case == 4) 2 else 1, 0, s.ctx());
    if (case == 3) { direct::enable(&mut state,&original_kiosk,&cap,hash(90), key, hash(91), 1, 0, s.ctx()); abort 150 };
    ts::return_shared(original_kiosk); s.return_to_sender(cap);
    let root = s.take_shared_by_id<MakerRootV8<SUI>>(root_id);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(defs_id);
    let reg = s.take_shared_by_id<PackRegistryV8>(packs_id);
    direct::adopt(&mut state, key, &root, &defs, &reg, if (case == 5) b"empty-part".to_string() else b"part".to_string(), 0, 1, s.ctx());
    if (case == 6) { direct::adopt(&mut state, key, &root, &defs, &reg, b"part".to_string(), 0, 2, s.ctx()); abort 150 };
    assert!(direct::adopted_spec(&state, key).destroy_some() == rt::public_slot_spec_v1(&root, &defs, &reg, b"part".to_string()), 110);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    let product = s.take_shared_by_id<ExternalItemProductV8>(product_id);
    direct::deposit(&mut state, key, &reg, &product, item, 0, 2, s.ctx());
    direct::wear(&mut state, id, 0, &reg, &product, 0, 3, s.ctx());
    assert!(direct::fixed_item_style(&state,id) == b"teal".to_string() && direct::item_ids(&state) == vector[id] && direct::item_worn(&state,id) == option::some(0), 101);
    ts::return_shared(state); ts::return_shared(root); ts::return_shared(defs); ts::return_shared(reg); ts::return_shared(product);
    s.next_tx(HOLDER);
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    if (case == 1) direct::withdraw(&mut state,id,ts::receiving_ticket_by_id<OwnedExternalItemV8>(id),0,4,s.ctx());
    let (cfg_id, _, registry_id, _, policy_id) = complete::market_ids(market);
    let cfg = s.take_shared_by_id<MarketConfigV2>(cfg_id);
    let mut registry = s.take_shared_by_id<KioskRegistry>(registry_id);
    let mut seller = s.take_shared_by_id<Kiosk>(seller_kiosk);
    let cap = s.take_from_sender<PersonalKioskCap>();
    let listing = market::list_soul_fixed_price_v2(&cfg, &registry, &mut seller, &cap, &mut state, 1000000, s.ctx());
    let snapshot = market::direct_wardrobe_sale_snapshot_v1(&listing).destroy_some();
    assert!(snapshot == *direct::manifest(&state), 102);
    if (case == 7) { direct::unequip(&mut state, id, 0, 4, s.ctx()); abort 150 };
    let listing_id = object::id(&listing);
    market::finalize_soul_listing(listing);
    ts::return_shared(state); ts::return_shared(seller); s.return_to_sender(cap);
    s.next_tx(BUYER);
    let buyer_kiosk = market::init_personal_kiosk_v2(&cfg, &mut registry, s.ctx());
    ts::return_shared(cfg); ts::return_shared(registry);
    s.next_tx(BUYER);
    let cfg = s.take_shared_by_id<MarketConfigV2>(cfg_id);
    let reg = s.take_shared_by_id<KioskRegistry>(registry_id);
    let policy = s.take_shared_by_id<TransferPolicy<Soul>>(policy_id);
    let mut seller = s.take_shared_by_id<Kiosk>(seller_kiosk);
    let mut buyer = s.take_shared_by_id<Kiosk>(buyer_kiosk);
    let buyer_cap = s.take_from_sender<PersonalKioskCap>();
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    let mut listing = s.take_shared_by_id<SoulListing>(listing_id);
    let (_,_,_,_,total) = market::quote_soul_purchase_v2(&cfg, 1000000, 250, 0);
    market::buy_soul_fixed_price_v2(&cfg, &reg, &policy, &mut seller, &mut buyer, &buyer_cap, &mut state, &mut listing,
        coin::mint_for_testing<USDC>(total,s.ctx()),s.ctx());
    assert!(soul::soul_id(&state) == soul_id && soul::current_owner(&state) == BUYER && soul::ownership_epoch(&state) == 1
        && !soul::has_animacraft_provenance(&state) && direct::manifest(&state) == &snapshot, 103);
    if (case == 0) direct::withdraw(&mut state,id,ts::receiving_ticket_by_id<OwnedExternalItemV8>(id),1,4,s.ctx());
    assert!(direct::item_ids(&state).is_empty() && market::direct_wardrobe_sale_snapshot_v1(&listing).destroy_some() == snapshot, 104);
    market::delete_soul_listing(listing,s.ctx());
    ts::return_shared(state); ts::return_shared(cfg); ts::return_shared(reg); ts::return_shared(policy);
    ts::return_shared(seller); ts::return_shared(buyer); s.return_to_sender(buyer_cap);
    let final_holder = if (case == 0) BUYER else HOLDER;
    s.next_tx(final_holder);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    assert!(rt::owned_item_holder_v8(&item) == final_holder,105);
    s.return_to_sender(item); std::unit_test::destroy(system); s.end();
}

#[test] fun ordinary_kiosk_sale_delivers_same_uploaded_soul_and_worn_external_item_to_buyer() { run(0); }
#[test] fun gift_withdrawn_before_listing_keeps_original_id_in_seller_wallet() { run(1); }
#[test, expected_failure(abort_code=0, location=direct)] fun only_the_current_holder_can_enable() { run(2); }
#[test, expected_failure(abort_code=2, location=direct)] fun wardrobe_cannot_be_reopened() { run(3); }
#[test, expected_failure(abort_code=3, location=direct)] fun incompatible_slot_capacity_is_rejected() { run(4); }
#[test, expected_failure(abort_code=23, location=rt)] fun reserved_pack_slots_cannot_be_adopted() { run(5); }
#[test, expected_failure(abort_code=3, location=direct)] fun adopted_slot_cannot_be_replaced() { run(6); }
#[test, expected_failure(abort_code=1, location=direct)] fun original_market_listing_locks_worn_item() { run(7); }

#[test, expected_failure(abort_code=0, location=rt)] fun product_for_another_part_cannot_enter_exact_adopted_slot() { run(8); }

#[test, expected_failure(abort_code=6, location=direct)] fun imported_oc_is_not_an_owner_authored_upload() { run(9); }
#[test, expected_failure(abort_code=6, location=direct)] fun nft_join_does_not_authorize_creating_an_original_wardrobe() { run(10); }

#[test, expected_failure(abort_code=1, location=direct)] fun delist_an_uploaded_soul_before_first_enable() { run(11); }

use soulidity::original_slot_v1::{Self as original, DirectSlotPublicationV1, Product, Listing};
use animacraft_v8_core::protocol_config_v8::{Self as protocol, ProtocolConfigV8, ProtocolTreasuryV8};

/// No Maker is created. HOLDER publishes an original slot, AUTHOR sells one fixed edition,
/// HOLDER buys it with SUI, then BUYER receives the original upload and its exact item using USDC.
fun original_case(case: u8) {
    let mut s = ts::begin(AUTHOR);
    let (protocol_id, _, mut system) = bootstrap::initialize_for_testing(&mut s);
    let market = complete::initialize_market_for_testing(&mut s);
    s.next_tx(HOLDER);
    let (soul_id, state_id, seller_kiosk) = mint_upload(&mut s, market, &mut system, 0);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let kiosk = s.take_shared_by_id<Kiosk>(seller_kiosk);
    let owner_cap = s.take_from_sender<PersonalKioskCap>();
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    let key = b"OC cape".to_string();
    let other = b"Gloves".to_string();
    direct::enable_with_required_default(&mut state, &kiosk, &owner_cap, hash(1), key, hash(2), 1, hash(3), 0, s.ctx());
    assert!(direct::appearance(&state,key,0) == option::some(hash(3)), 201);
    if (case == 14) {
        ts::return_shared(state); ts::return_shared(config); ts::return_shared(kiosk); s.return_to_sender(owner_cap);
        s.next_tx(BUYER);
        let mut locked = s.take_shared_by_id<SoulState>(state_id);
        let cfg = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
        direct::publish_original_slot(&mut locked, &cfg, key, 128, 256, b"public-cape-png".to_string(), hash(2), true, 0, 1, s.ctx());
        abort 233
    };
    let published = direct::publish_original_slot(&mut state, &config, key, 128, 256, b"public-cape-png".to_string(),
        if (case == 2) hash(1) else hash(2), case != 1, 0, 1, s.ctx());
    if (case == 3) {
        direct::publish_original_slot(&mut state, &config, key, 128, 256, b"another-png".to_string(), hash(2), true, 0, 2, s.ctx());
        abort 233
    };
    direct::add_slot(&mut state, other, hash(4), 1, 0, 2, s.ctx());
    let other_public = direct::publish_original_slot(&mut state, &config, other, 128, 256,
        b"public-glove-png".to_string(), hash(4), true, 0, 3, s.ctx());
    assert!(direct::appearance(&state,other,0).is_none(), 202);
    assert!(direct::original_slot_publication(&state,key) == option::some(published), 203);
    ts::return_shared(config); ts::return_shared(kiosk); ts::return_shared(state); s.return_to_sender(owner_cap);
    s.next_tx(AUTHOR);
    let spec = s.take_immutable_by_id<DirectSlotPublicationV1>(published);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let (origin, source_state, publisher, epoch) = original::origin(&spec);
    let (label, capacity, required, width, height, reference, reference_sha) = original::reference(&spec);
    assert!(origin == soul_id && source_state == state_id && publisher == HOLDER && epoch == 0 && label == key
        && capacity == 1 && required && width == 128 && height == 256 && reference == b"public-cape-png".to_string() && reference_sha == hash(2), 204);
    let product_id = original::create_product(&spec,&config,b"Blue Comet".to_string(),b"public-blue-png".to_string(),
        hash(5),if (case == 4) 256 else 128,256,1,s.ctx());
    ts::return_immutable(spec); ts::return_shared(config);
    s.next_tx(if (case == 5) HOLDER else AUTHOR);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let spec = s.take_immutable_by_id<DirectSlotPublicationV1>(if (case == 6) other_public else published);
    let mut product = s.take_shared_by_id<Product>(product_id);
    let id = original::issue(&mut product,&spec,&config,AUTHOR,s.ctx());
    if (case == 7) { original::issue(&mut product,&spec,&config,AUTHOR,s.ctx()); abort 233 };
    ts::return_shared(config); ts::return_immutable(spec); ts::return_shared(product);
    s.next_tx(AUTHOR);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let product = s.take_shared_by_id<Product>(product_id);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    let listing = original::list<SUI>(&product,item,&config,4000,s.ctx());
    ts::return_shared(config); ts::return_shared(product);
    s.next_tx(if (case == 8) BUYER else AUTHOR);
    let listing = s.take_shared_by_id<Listing<SUI>>(listing);
    original::cancel(listing,ts::receiving_ticket_by_id<OwnedExternalItemV8>(id),s.ctx());
    s.next_tx(AUTHOR);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let product = s.take_shared_by_id<Product>(product_id);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    assert!(rt::owned_item_holder_v8(&item) == AUTHOR,205);
    let gross = if (case == 12) 39 else if (case == 13) 40 else 8000;
    let fee = if (case == 13) 1 else 200;
    let listing = original::list<SUI>(&product,item,&config,gross,s.ctx());
    ts::return_shared(config); ts::return_shared(product);
    s.next_tx(if (case == 9) AUTHOR else HOLDER);
    let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
    let mut treasury = s.take_shared_by_id<ProtocolTreasuryV8<SUI>>(*protocol::config_treasury_id_v8(&config).borrow());
    let before = protocol::protocol_treasury_balance_for_testing(&treasury);
    let listing = s.take_shared_by_id<Listing<SUI>>(listing);
    let (source, actual_product, selected_item, seller, displayed, quoted_fee) = original::listing_terms(&listing);
    assert!(source == published && actual_product == product_id && selected_item == id && seller == AUTHOR
        && displayed == gross && quoted_fee == fee, 213);
    let payment = coin::mint_for_testing<SUI>(if (case == 10) gross - 1 else gross,s.ctx());
    original::purchase(listing,&config,&mut treasury,ts::receiving_ticket_by_id<OwnedExternalItemV8>(id),payment,s.ctx());
    assert!(protocol::protocol_treasury_balance_for_testing(&treasury) == before + fee,206);
    ts::return_shared(config); ts::return_shared(treasury);
    s.next_tx(AUTHOR);
    let proceeds = s.take_from_sender<coin::Coin<SUI>>();
    assert!(proceeds.value() == gross - fee,207); s.return_to_sender(proceeds);
    s.next_tx(HOLDER);
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    let product = s.take_shared_by_id<Product>(product_id);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    assert!(rt::owned_item_holder_v8(&item) == HOLDER,208);
    direct::deposit_original(&mut state, if (case == 11) other else key, &product, item, 0, 4, s.ctx());
    direct::wear_original(&mut state, id, 0, &product, 0, 5, s.ctx());
    assert!(direct::fixed_item_style(&state,id) == b"Blue Comet".to_string() && direct::appearance(&state,key,0) == option::some(hash(5)),209);
    ts::return_shared(product);
    let (cfg_id, _, reg_id, _, policy_id) = complete::market_ids(market);
    let cfg = s.take_shared_by_id<MarketConfigV2>(cfg_id);
    let mut reg = s.take_shared_by_id<KioskRegistry>(reg_id);
    let mut seller = s.take_shared_by_id<Kiosk>(seller_kiosk);
    let cap = s.take_from_sender<PersonalKioskCap>();
    let listing = market::list_soul_fixed_price_v2(&cfg, &reg, &mut seller, &cap, &mut state, 1000000, s.ctx());
    let snapshot = market::direct_wardrobe_sale_snapshot_v1(&listing).destroy_some();
    let listing_id = object::id(&listing); market::finalize_soul_listing(listing);
    ts::return_shared(state); ts::return_shared(seller); s.return_to_sender(cap);
    s.next_tx(BUYER);
    let buyer_kiosk = market::init_personal_kiosk_v2(&cfg, &mut reg, s.ctx());
    ts::return_shared(cfg); ts::return_shared(reg);
    s.next_tx(BUYER);
    let cfg = s.take_shared_by_id<MarketConfigV2>(cfg_id);
    let reg = s.take_shared_by_id<KioskRegistry>(reg_id);
    let policy = s.take_shared_by_id<TransferPolicy<Soul>>(policy_id);
    let mut seller = s.take_shared_by_id<Kiosk>(seller_kiosk);
    let mut buyer = s.take_shared_by_id<Kiosk>(buyer_kiosk);
    let cap = s.take_from_sender<PersonalKioskCap>();
    let mut listing = s.take_shared_by_id<SoulListing>(listing_id);
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    let (_,_,_,_,total) = market::quote_soul_purchase_v2(&cfg,1000000,250,0);
    market::buy_soul_fixed_price_v2(&cfg,&reg,&policy,&mut seller,&mut buyer,&cap,&mut state,&mut listing,coin::mint_for_testing<USDC>(total,s.ctx()),s.ctx());
    assert!(soul::current_owner(&state) == BUYER && direct::manifest(&state) == &snapshot && direct::item_ids(&state) == vector[id]
        && direct::appearance(&state,key,0) == option::some(hash(5)),210);
    direct::withdraw(&mut state,id,ts::receiving_ticket_by_id<OwnedExternalItemV8>(id),1,6,s.ctx());
    assert!(direct::item_ids(&state).is_empty() && direct::appearance(&state,key,0) == option::some(hash(3))
        && direct::appearance(&state,other,0).is_none(),211);
    market::delete_soul_listing(listing,s.ctx());
    ts::return_shared(state); ts::return_shared(cfg); ts::return_shared(reg); ts::return_shared(policy); ts::return_shared(seller);
    ts::return_shared(buyer); s.return_to_sender(cap);
    s.next_tx(BUYER);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    let spec = s.take_immutable_by_id<DirectSlotPublicationV1>(published);
    let (_,_,publisher,_) = original::origin(&spec);
    assert!(rt::owned_item_holder_v8(&item) == BUYER && publisher == HOLDER,212);
    s.return_to_sender(item); ts::return_immutable(spec);
    if (case >= 15) {
        s.next_tx(BUYER);
        let (b_soul, b_state, _) = mint_in_kiosk(&mut s, market, &mut system, 0, buyer_kiosk, BUYER, 0xE00);
        let b_key = b"B original cape".to_string();
        let mut b = s.take_shared_by_id<SoulState>(b_state);
        let mut kiosk = s.take_shared_by_id<Kiosk>(buyer_kiosk);
        let cap = s.take_from_sender<PersonalKioskCap>();
        direct::enable_with_required_default(&mut b, &kiosk, &cap, hash(11), b_key, hash(12), if (case == 16) 2 else 1, hash(13), 0, s.ctx());
        if (case == 23) {
            let (config, _, registry, _, _) = complete::market_ids(market);
            let cfg = s.take_shared_by_id<MarketConfigV2>(config);
            let reg = s.take_shared_by_id<KioskRegistry>(registry);
            let _listing = market::list_soul_fixed_price_v2(&cfg,&reg,&mut kiosk,&cap,&mut b,1000000,s.ctx());
            market::finalize_soul_listing(_listing);
            ts::return_shared(cfg); ts::return_shared(reg);
        };
        ts::return_shared(b); ts::return_shared(kiosk); s.return_to_sender(cap);
        s.next_tx(if (case == 19) HOLDER else BUYER);
        let mut b = s.take_shared_by_id<SoulState>(b_state);
        let spec = s.take_immutable_by_id<DirectSlotPublicationV1>(published);
        assert!(direct::appearance(&b,b_key,0) == option::some(hash(13)) && b_soul != soul_id && b_state != state_id,214);
        direct::adopt_original(&mut b,b_key,&spec,if (case == 17) other_public else published,
            if (case == 18) 512 else 128,256,0,if (case == 20) 0 else 1,s.ctx());
        if (case == 21) {
            let another = s.take_immutable_by_id<DirectSlotPublicationV1>(other_public);
            direct::adopt_original(&mut b,b_key,&another,other_public,128,256,0,2,s.ctx());
            abort 233
        };
        if (case == 22) {
            let config = s.take_shared_by_id<ProtocolConfigV8>(protocol_id);
            direct::publish_original_slot(&mut b,&config,b_key,128,256,b"B cannot republish".to_string(),hash(12),true,0,2,s.ctx());
            abort 233
        };
        let (source, origin_state, registered_holder, _) = original::origin(&spec);
        assert!(source == soul_id && origin_state == state_id && registered_holder == HOLDER
            && soul::soul_id(&b) == b_soul && soul::current_owner(&b) == BUYER && soul::state_creator(&b) == BUYER
            && !soul::has_animacraft_provenance(&b)
            && direct::original_slot_publication(&b,b_key).is_none() && direct::adopted_original_publication(&b,b_key) == option::some(published),215);
        let a = s.take_shared_by_id<SoulState>(state_id);
        assert!(soul::state_creator(&a) == HOLDER && direct::item_ids(&a).is_empty() && direct::appearance(&a,key,0) == option::some(hash(3)),216);
        let product = s.take_shared_by_id<Product>(product_id);
        let (edition_source, artist, _, _, _, limit, issued) = original::product_details(&product);
        assert!(edition_source == published && artist == AUTHOR && limit == 1 && issued == 1,219);
        let item = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
        direct::deposit_original(&mut b,b_key,&product,item,0,2,s.ctx());
        direct::wear_original(&mut b,id,0,&product,0,3,s.ctx());
        assert!(direct::item_ids(&b) == vector[id] && direct::fixed_item_style(&b,id) == b"Blue Comet".to_string()
            && direct::appearance(&b,b_key,0) == option::some(hash(5)),217);
        direct::unequip(&mut b,id,0,4,s.ctx());
        assert!(direct::appearance(&b,b_key,0) == option::some(hash(13)),218);
        ts::return_shared(b); ts::return_shared(a); ts::return_shared(product); ts::return_immutable(spec);
    };
    std::unit_test::destroy(system); s.end();
}

#[test] fun independent_public_oc_slot_third_party_edition_market_sale_kiosk_resale_and_default_restore() { original_case(0) }
#[test, expected_failure(abort_code=7, location=direct)] fun independent_publication_requires_explicit_reference_permission() { original_case(1) }
#[test, expected_failure(abort_code=7, location=direct)] fun public_reference_cannot_replace_registered_reference_with_original_layers() { original_case(2) }
#[test, expected_failure(abort_code=3, location=direct)] fun original_slot_can_only_be_published_once() { original_case(3) }
#[test, expected_failure(abort_code=2, location=original)] fun foreign_artist_must_match_public_canvas() { original_case(4) }
#[test, expected_failure(abort_code=3, location=original)] fun another_wallet_cannot_issue_authors_edition() { original_case(5) }
#[test, expected_failure(abort_code=2, location=original)] fun publication_cannot_be_swapped_during_issuance() { original_case(6) }
#[test, expected_failure(abort_code=3, location=original)] fun limited_personal_slot_edition_cannot_be_issued_twice() { original_case(7) }
#[test, expected_failure(abort_code=0, location=original)] fun independent_listing_only_seller_can_cancel() { original_case(8) }
#[test, expected_failure(abort_code=4, location=original)] fun independent_listing_seller_cannot_be_buyer() { original_case(9) }
#[test, expected_failure(abort_code=4, location=original)] fun independent_listing_requires_exact_price() { original_case(10) }
#[test, expected_failure(abort_code=2, location=original)] fun another_original_slot_does_not_accept_this_product() { original_case(11) }

#[test, expected_failure(abort_code=4, location=original)] fun price_below_minimum_protocol_fee_is_rejected() { original_case(12) }
#[test] fun minimum_price_of_40_charges_one_and_pays_39_to_seller() { original_case(13) }
#[test, expected_failure(abort_code=1, location=soul)] fun a_third_party_cannot_publish_someone_elses_private_reference() { original_case(14) }

#[test] fun same_item_from_original_A_can_be_worn_by_separately_uploaded_B_with_its_own_default() { original_case(15) }
#[test, expected_failure(abort_code=3, location=direct)] fun original_adoption_rejects_capacity_mismatch() { original_case(16) }
#[test, expected_failure(abort_code=3, location=direct)] fun original_adoption_rejects_changed_publication_quote() { original_case(17) }
#[test, expected_failure(abort_code=3, location=direct)] fun original_adoption_rejects_wrong_canvas() { original_case(18) }
#[test, expected_failure(abort_code=0, location=direct)] fun only_B_holder_can_adopt_original_A() { original_case(19) }
#[test, expected_failure(abort_code=4, location=direct)] fun original_adoption_requires_current_wardrobe_revision() { original_case(20) }
#[test, expected_failure(abort_code=3, location=direct)] fun original_adoption_cannot_be_replaced_by_another_original() { original_case(21) }
#[test, expected_failure(abort_code=3, location=direct)] fun only_the_origin_can_publish_an_adopted_slot() { original_case(22) }
#[test, expected_failure(abort_code=1, location=direct)] fun a_listed_B_cannot_adopt_original_A() { original_case(23) }
