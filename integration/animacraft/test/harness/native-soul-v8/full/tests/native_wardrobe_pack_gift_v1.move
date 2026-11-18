#[test_only]
module native_soul_v8_graph::native_wardrobe_pack_gift_v1;

use std::string::String;
use native_soul_v8_graph::{bootstrap, active_maker as active, native_completion as complete, pack_player};
use native_soul_v8_graph::native_completion::NativeCompletionIds;
use native_soul_v8_graph::active_maker::ActiveMakerIds;
use animacraft_v8_core::maker_v8::MakerRootV8;
use animacraft_v8_core::base_registry_v8::BaseDefinitionRegistryV8;
use animacraft_v8_core::protocol_config_v8::{Self as protocol, ProtocolConfigV8, ProtocolTreasuryV8};
use animacraft_v8_core::treasury_v8::MakerAccessPassV8;
use animacraft_v8_output::output_v8::{Self as output, OutputRegistryV8, NativeSoulBindingV8};
use animacraft_v8_core::maker_v8::MakerAdminCapV8;
use animacraft_v8_runtime::runtime_v8::{Self as rt, MakerLoadoutV8, PackRegistryV8,
    PackReleaseV8, PackTreasuryV8, ExternalItemProductV8, OwnedExternalItemV8, SoulPackPassV1,
    RuntimeDefinitionRegistryV8, ExternalItemAdminCapV8};
use soulidity::soul::{Self as soul, Soul, SoulState};
use soulidity::animacraft_equipment_adapter_v8 as equipment;
use soulidity::animacraft_pack_adapter_v1 as packs;
use soulidity::market::{Self as market, MarketConfigV2, KioskRegistry, SoulListing};
use sui::test_scenario::{Self as ts, Scenario};
use sui::{clock, coin, sui::SUI, kiosk::Kiosk, transfer_policy::TransferPolicy};
use kiosk::personal_kiosk::PersonalKioskCap;
use usdc::usdc::USDC;

const SELLER: address = @0xA11;
const BUYER: address = @0xB22;

public struct Setup has copy, drop {
    protocol: ID, root: ID, base: ID, definitions: ID, registry: ID,
    release: ID, treasury: ID, product: ID, price: u64,
}
public struct Target has copy, drop { soul: ID, state: ID, equipment: ID, binding: ID, kiosk: ID, cap: ID }
public struct ExpectedGift has drop { pass: ID, product: ID, item: ID, style_key: String }

fun wardrobe(s: &mut Scenario, ids: NativeCompletionIds, setup: Setup): Target {
    let (soul, state_id, binding_id, _, _) = complete::native_ids(ids);
    let (kiosk, cap, _, _, access_id) = complete::holder_ids(ids);
    let mut state = s.take_shared_by_id<SoulState>(state_id);
    let binding = s.take_immutable_by_id<NativeSoulBindingV8>(binding_id);
    let root = s.take_shared_by_id<MakerRootV8<SUI>>(setup.root);
    let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(setup.definitions);
    let registry = s.take_shared_by_id<PackRegistryV8>(setup.registry);
    let access = s.take_from_sender_by_id<MakerAccessPassV8>(access_id);
    let id = equipment::create_equipment_v8(&mut state, &binding, &root, &proto, &defs, &registry, &access, s.ctx());
    s.return_to_sender(access); ts::return_immutable(binding); ts::return_shared(state); ts::return_shared(root);
    ts::return_shared(proto); ts::return_shared(defs); ts::return_shared(registry);
    s.next_tx(SELLER);
    let state = s.take_shared_by_id<SoulState>(state_id);
    let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(setup.definitions);
    let base = s.take_shared_by_id<BaseDefinitionRegistryV8>(setup.base);
    let mut loadout = s.take_shared_by_id<MakerLoadoutV8>(id);
    let update = equipment::begin_update_v8(&state, &mut loadout, &proto, 0, s.ctx());
    rt::migrate_soul_wardrobe_v1(&mut loadout, &update, s.ctx());
    equipment::finish_update_v8(&mut loadout, &defs, &base, vector[], update);
    ts::return_shared(state); ts::return_shared(proto); ts::return_shared(defs);
    ts::return_shared(base); ts::return_shared(loadout); s.next_tx(SELLER);
    Target { soul, state: state_id, equipment: id, binding: binding_id, kiosk, cap }
}

fun buy_gift(s: &mut Scenario, setup: Setup, target: Target): (ID, ID) {
    let state = s.take_shared_by_id<SoulState>(target.state);
    let mut loadout = s.take_shared_by_id<MakerLoadoutV8>(target.equipment);
    let mut release = s.take_shared_by_id<PackReleaseV8<SUI>>(setup.release);
    let mut product = s.take_shared_by_id<ExternalItemProductV8>(setup.product);
    let registry = s.take_shared_by_id<PackRegistryV8>(setup.registry);
    let mut treasury = s.take_shared_by_id<PackTreasuryV8<SUI>>(setup.treasury);
    let root = s.take_shared_by_id<MakerRootV8<SUI>>(setup.root);
    let config = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let mut fees = s.take_shared_by_id<ProtocolTreasuryV8<SUI>>(*protocol::config_treasury_id_v8(&config).borrow());
    let clock = clock::create_for_testing(s.ctx());
    let payment = coin::mint_for_testing<SUI>(setup.price, s.ctx());
    let pass = packs::purchase_soul_pack_with_gift_v1(&state, &mut loadout, &mut release, &registry,
        &mut treasury, &root, &config, &mut fees, &mut product, payment, setup.price, 10_000, &clock, s.ctx());
    let assets = rt::soul_wardrobe_assets_v1(&loadout);
    assert!(assets.length() == 1 && rt::soul_wardrobe_asset_withdrawable_v1(&assets[0]), 100);
    let item = rt::soul_wardrobe_asset_id_v1(&assets[0]);
    let gift = rt::soul_pack_gift_receipt_v1(&release, target.soul).destroy_some();
    assert!(std::bcs::to_bytes(&gift) == std::bcs::to_bytes(&ExpectedGift {
        pass, product: setup.product, item, style_key: b"teal".to_string(),
    }), 101);
    assert!(rt::soul_pack_entitlement_pass_v1(&rt::soul_pack_entitlements_v1(&loadout)[0]) == pass, 102);
    clock.destroy_for_testing();
    ts::return_shared(state); ts::return_shared(loadout); ts::return_shared(release); ts::return_shared(product);
    ts::return_shared(registry); ts::return_shared(treasury); ts::return_shared(root);
    ts::return_shared(config); ts::return_shared(fees);
    (pass, item)
}

fun withdraw(s: &mut Scenario, setup: Setup, target: Target, gift: ID) {
    let state = s.take_shared_by_id<SoulState>(target.state);
    let mut loadout = s.take_shared_by_id<MakerLoadoutV8>(target.equipment);
    let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(setup.definitions);
    let base = s.take_shared_by_id<BaseDefinitionRegistryV8>(setup.base);
    let revision = rt::loadout_revision_v8(&loadout);
    let update = equipment::begin_update_v8(&state, &mut loadout, &proto, revision, s.ctx());
    let revision = rt::soul_wardrobe_revision_v1(&loadout);
    let (item, custody) = rt::receive_soul_wardrobe_external_v1(&mut loadout, &update,
        ts::receiving_ticket_by_id<OwnedExternalItemV8>(gift), revision, s.ctx());
    rt::withdraw_soul_wardrobe_external_v1(&mut loadout, &update, item, custody, s.ctx());
    equipment::finish_update_v8(&mut loadout, &defs, &base, vector[], update);
    assert!(rt::soul_wardrobe_assets_v1(&loadout).is_empty(), 103);
    ts::return_shared(state); ts::return_shared(loadout); ts::return_shared(proto); ts::return_shared(defs); ts::return_shared(base);
}

fun sell(s: &mut Scenario, setup: Setup, target: Target, market_ids: complete::MarketIds,
    gift: ID, pass_id: ID, included: bool) {
    let (config_id, _, registry_id, _, policy_id) = complete::market_ids(market_ids);
    let cfg = s.take_shared_by_id<MarketConfigV2>(config_id);
    let mut registry = s.take_shared_by_id<KioskRegistry>(registry_id);
    let binding = s.take_immutable_by_id<NativeSoulBindingV8>(target.binding);
    let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(setup.definitions);
    let mut e = s.take_shared_by_id<MakerLoadoutV8>(target.equipment);
    let mut state = s.take_shared_by_id<SoulState>(target.state);
    let mut kiosk = s.take_shared_by_id<Kiosk>(target.kiosk);
    let cap = s.take_from_sender_by_id<PersonalKioskCap>(target.cap);
    let delivery = rt::soul_wardrobe_delivery_commitment_v1(&e);
    let assets = rt::soul_wardrobe_assets_v1(&e);
    assert!(if (included) assets.length() == 1 && rt::soul_wardrobe_asset_id_v1(&assets[0]) == gift
        else assets.is_empty(), 104);
    let listing = market::list_animacraft_wardrobe_fixed_price_v1(&cfg, &registry,
        &binding, &proto, &defs, &mut e, &mut kiosk, &cap, &mut state, 1_000_000, delivery, s.ctx());
    assert!(market::soul_wardrobe_sale_delivery_v1(&listing) == delivery, 105);
    let listing_id = object::id(&listing);
    market::finalize_soul_listing(listing);
    ts::return_immutable(binding); ts::return_shared(proto); ts::return_shared(defs);
    ts::return_shared(e); ts::return_shared(state); ts::return_shared(kiosk); s.return_to_sender(cap);
    s.next_tx(BUYER);
    let buyer_kiosk = market::init_personal_kiosk_v2(&cfg, &mut registry, s.ctx());
    ts::return_shared(cfg); ts::return_shared(registry);
    s.next_tx(BUYER);
    let cfg = s.take_shared_by_id<MarketConfigV2>(config_id);
    let registry = s.take_shared_by_id<KioskRegistry>(registry_id);
    let policy = s.take_shared_by_id<TransferPolicy<Soul>>(policy_id);
    let binding = s.take_immutable_by_id<NativeSoulBindingV8>(target.binding);
    let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
    let mut e = s.take_shared_by_id<MakerLoadoutV8>(target.equipment);
    let mut state = s.take_shared_by_id<SoulState>(target.state);
    let mut seller_kiosk = s.take_shared_by_id<Kiosk>(target.kiosk);
    let mut buyer_kiosk = s.take_shared_by_id<Kiosk>(buyer_kiosk);
    let buyer_cap = s.take_from_sender<PersonalKioskCap>();
    let mut listing = s.take_shared_by_id<SoulListing>(listing_id);
    let pay = coin::mint_for_testing<USDC>(1_000_000, s.ctx());
    market::buy_animacraft_wardrobe_fixed_price_v1(&cfg, &registry, &policy, &binding, &proto,
        &mut e, &mut seller_kiosk, &mut buyer_kiosk, &buyer_cap, &mut state, &mut listing, delivery, pay, s.ctx());
    assert!(soul::current_owner(&state) == BUYER && rt::soul_wardrobe_assets_v1(&e) == assets, 106);
    let release = s.take_shared_by_id<PackReleaseV8<SUI>>(setup.release);
    let pass = s.take_shared_by_id<SoulPackPassV1>(pass_id);
    packs::assert_soul_pack_read_v1(&state, &e, &release, &pass, &proto, s.ctx());
    assert!(rt::soul_pack_pass_paid_atomic_v1(&pass) == setup.price
        && rt::soul_pack_pass_soul_id_v1(&pass) == target.soul
        && rt::soul_pack_gift_receipt_v1(&release, target.soul).is_some(), 107);
    ts::return_shared(cfg); ts::return_shared(registry); ts::return_shared(policy); ts::return_immutable(binding);
    ts::return_shared(proto); ts::return_shared(e); ts::return_shared(state); ts::return_shared(seller_kiosk);
    ts::return_shared(buyer_kiosk); s.return_to_sender(buyer_cap); ts::return_shared(listing);
    ts::return_shared(release); ts::return_shared(pass);
}

fun run(case: u8) {
    let mut s = ts::begin(SELLER);
    let (protocol, boot, mut system) = bootstrap::initialize_for_testing(&mut s);
    let maker: ActiveMakerIds = if (case >= 7) active::new_active_reserved_part_for_testing(&mut s, protocol, boot, &mut system)
        else active::new_active_maker_for_testing(&mut s, protocol, boot, &mut system);
    let market = complete::initialize_market_for_testing(&mut s);
    let price = if (case == 1) 1000 else 0;
    let reservation = if (case == 8) option::some(b"part".to_string())
        else if (case >= 7) option::some(b"empty-part".to_string()) else option::none();
    let (pack, product) = pack_player::publish_pack_and_gift_for_testing(&mut s, maker, price,
        if (case == 6 || case == 9) 2 else 1, reservation);
    let (release, _, treasury) = pack_player::published_ids_for_testing(pack);
    let (root, base, _, _) = active::maker_ids_for_testing(maker);
    let (definitions, registry, _, _, _, _, _, _, _) = active::companion_ids_for_testing(maker);
    let setup = Setup { protocol, root, base, definitions, registry, release, treasury, product, price };
    let first = complete::mint_for_testing(&mut s, protocol, boot, active::maker_objects_for_testing(maker), market, &mut system);
    let target = wardrobe(&mut s, first, setup);
    if (case == 9) {
        let mut product = s.take_shared_by_id<ExternalItemProductV8>(setup.product);
        let cap = s.take_from_sender<ExternalItemAdminCapV8>();
        let item = rt::mint_owned_external_item_v8(&mut product, &cap, SELLER, s.ctx());
        let state = s.take_shared_by_id<SoulState>(target.state);
        let mut e = s.take_shared_by_id<MakerLoadoutV8>(target.equipment);
        let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
        let r = rt::loadout_revision_v8(&e);
        let update = equipment::begin_update_v8(&state, &mut e, &proto, r, s.ctx());
        rt::deposit_soul_wardrobe_external_v1(&mut e, &update, &product, item, 0, s.ctx());
        abort 150
    };
    let (pass, gift) = buy_gift(&mut s, setup, target);
    s.next_tx(SELLER);
    if (case == 2) {
        let (_, _) = buy_gift(&mut s, setup, target);
        abort 150
    };
    if (case == 3 || case == 4 || case == 6) {
        let second = complete::repeat_mint_for_testing(&mut s, protocol, boot, active::maker_objects_for_testing(maker),
            market, &mut system, first);
        let other = wardrobe(&mut s, second, setup);
        if (case == 3) {
            let state = s.take_shared_by_id<SoulState>(other.state);
            let e = s.take_shared_by_id<MakerLoadoutV8>(other.equipment);
            let release = s.take_shared_by_id<PackReleaseV8<SUI>>(setup.release);
            let pass = s.take_shared_by_id<SoulPackPassV1>(pass);
            let proto = s.take_shared_by_id<ProtocolConfigV8>(setup.protocol);
            assert!(rt::soul_pack_gift_receipt_v1(&release, other.soul).is_none(), 108);
            packs::assert_soul_pack_read_v1(&state, &e, &release, &pass, &proto, s.ctx());
            abort 150
        };
        let (other_pass, other_item) = buy_gift(&mut s, setup, other);
        assert!(case == 6 && pass != other_pass && gift != other_item, 110);
        s.next_tx(SELLER);
        let release = s.take_shared_by_id<PackReleaseV8<SUI>>(setup.release);
        let first = rt::soul_pack_gift_receipt_v1(&release, target.soul).destroy_some();
        let second = rt::soul_pack_gift_receipt_v1(&release, other.soul).destroy_some();
        assert!(first != second, 111);
        ts::return_shared(release);
        std::unit_test::destroy(system);
        s.end();
        return

    };
    if (case == 5) {
        let mut product = s.take_shared_by_id<ExternalItemProductV8>(product);
        let cap = s.take_from_sender<ExternalItemAdminCapV8>();
        let _unexpected = rt::mint_owned_external_item_v8(&mut product, &cap, SELLER, s.ctx());
        abort 150
    };
    if (case == 1) { withdraw(&mut s, setup, target, gift); s.next_tx(SELLER); };
    sell(&mut s, setup, target, market, gift, pass, case == 0 || case == 7);
    if (case == 0 || case == 7) { s.next_tx(BUYER); withdraw(&mut s, setup, target, gift); };
    let owner = if (case == 0 || case == 7) BUYER else SELLER;
    s.next_tx(owner);
    let item = s.take_from_sender_by_id<OwnedExternalItemV8>(gift);
    assert!(rt::owned_item_holder_v8(&item) == owner && !rt::owned_item_locked_v8(&item), 109);
    s.return_to_sender(item);
    std::unit_test::destroy(system);
    s.end();
}

#[test] fun free_gift_in_wardrobe_follows_sale_and_buyer_withdraws_same_id() { run(0); }
#[test] fun paid_gift_taken_before_sale_stays_with_seller_while_buyer_receives_pass() { run(1); }
#[test, expected_failure(abort_code=34, location=rt)]
fun same_soul_cannot_claim_a_second_gift() { run(2); }
#[test, expected_failure(abort_code=23, location=rt)]
fun purchase_for_first_soul_is_not_readable_on_second_soul() { run(3); }
#[test, expected_failure(abort_code=10, location=rt)]
fun shared_edition_is_exhausted_for_another_soul() { run(4); }
#[test, expected_failure(abort_code=10, location=rt)]
fun direct_issue_uses_the_same_edition_as_the_pack_gift() { run(5); }

#[test]
fun separate_souls_get_distinct_receipts_and_distinct_fixed_style_items_with_available_stock() { run(6); }


#[test]
fun reserve_optional_back_slot_but_keep_pack_style_on_other_part_and_deliver_gift() { run(7); }
#[test, expected_failure(abort_code=0, location=rt)]
fun pack_cannot_bind_a_part_the_maker_did_not_reserve() { run(8); }
#[test, expected_failure(abort_code=23, location=rt)]
fun otherwise_valid_portable_item_cannot_enter_reserved_slot_before_pack_claim() { run(9); }

fun maker_bonus(case: u8) {
    let mut s = ts::begin(SELLER);
    let (protocol, boot, mut system) = bootstrap::initialize_for_testing(&mut s);
    let maker = active::new_active_maker_for_testing(&mut s, protocol, boot, &mut system);
    let market = complete::initialize_market_for_testing(&mut s);
    let (_, product_id) = pack_player::publish_pack_and_gift_for_testing(&mut s, maker, 0, 1, option::none());
    let (root_id, _, _, admin_id) = active::maker_ids_for_testing(maker);
    let (defs_id, packs_id, _, _, output_id, _, _, _, _) = active::companion_ids_for_testing(maker);
    let root = s.take_shared_by_id<MakerRootV8<SUI>>(root_id);
    let defs = s.take_shared_by_id<RuntimeDefinitionRegistryV8>(defs_id);
    let packs = s.take_shared_by_id<PackRegistryV8>(packs_id);
    let mut registry = s.take_shared_by_id<OutputRegistryV8>(output_id);
    let admin = s.take_from_sender_by_id<MakerAdminCapV8>(admin_id);
    let cap = s.take_from_sender<ExternalItemAdminCapV8>();
    let product = s.take_shared_by_id<ExternalItemProductV8>(product_id);
    output::set_mint_offer_v1(&mut registry, &root, &admin, &defs, &packs, &product, &cap, 0, s.ctx());
    if (case == 3) output::clear_mint_offer_v1(&mut registry, &root, &admin, 1, s.ctx());
    ts::return_shared(root); ts::return_shared(defs); ts::return_shared(packs); ts::return_shared(registry);
    s.return_to_sender(admin); s.return_to_sender(cap); ts::return_shared(product); s.next_tx(SELLER);
    let ids = active::maker_objects_for_testing(maker);
    let minted = if (case == 1 || case == 3) complete::mint_for_testing(&mut s, protocol, boot, ids, market, &mut system)
        else complete::mint_with_item_offer_for_testing(&mut s, protocol, boot, ids, market, &mut system,
            product_id, if (case == 2) 0 else 1);
    let (_, state_id, _, _, _) = complete::native_ids(minted);
    let state = s.take_shared_by_id<SoulState>(state_id);
    if (case == 0 || case == 4) {
        let equipment = s.take_shared_by_id<MakerLoadoutV8>(soul::animacraft_native_equipment_id_v8(&state));
        let assets = rt::soul_wardrobe_assets_v1(&equipment);
        assert!(assets.length() == 1 && rt::soul_wardrobe_asset_withdrawable_v1(&assets[0])
            && !rt::soul_wardrobe_asset_equipped_v1(&assets[0]), 151);
        ts::return_shared(equipment);
        if (case == 4) {
            let mut product = s.take_shared_by_id<ExternalItemProductV8>(product_id);
            let cap = s.take_from_sender<ExternalItemAdminCapV8>();
            let _item = rt::mint_owned_external_item_v8(&mut product, &cap, SELLER, s.ctx());
            abort 154
        }
    } else assert!(!soul::has_animacraft_native_equipment_v8(&state), 152);
    ts::return_shared(state); std::unit_test::destroy(system); s.end();
}

#[test] fun maker_mint_atomically_delivers_styled_item_into_new_soul() { maker_bonus(0); }
#[test, expected_failure(abort_code=42, location=market)]
fun maker_mint_cannot_skip_promised_gift_with_previous_entry() { maker_bonus(1); }
#[test, expected_failure(abort_code=1, location=output)]
fun changed_maker_offer_requires_fresh_quote() { maker_bonus(2); }
#[test] fun maker_can_end_future_bonus_and_restore_regular_mint() { maker_bonus(3); }
#[test, expected_failure(abort_code=10, location=rt)]
fun maker_gift_consumes_same_edition_as_direct_issuance() { maker_bonus(4); }

fun public_giveaway(cancel: bool) {
    let mut s = ts::begin(SELLER);
    let (protocol, boot, mut system) = bootstrap::initialize_for_testing(&mut s);
    let maker = active::new_active_maker_for_testing(&mut s, protocol, boot, &mut system);
    let (_, product_id) = pack_player::publish_pack_and_gift_for_testing(&mut s, maker, 0, 1, option::none());
    let mut product = s.take_shared_by_id<ExternalItemProductV8>(product_id);
    let cap = s.take_from_sender<ExternalItemAdminCapV8>();
    let item = rt::mint_owned_external_item_v8(&mut product, &cap, SELLER, s.ctx());
    let id = object::id(&item);
    let offer = animacraft_v8_market::market_v8::offer_styled_item_free_v1(item, &product, s.ctx());
    s.return_to_sender(cap); ts::return_shared(product);
    let recipient = if (cancel) SELLER else BUYER;
    s.next_tx(recipient);
    let mut listing = s.take_shared_by_id<animacraft_v8_market::market_v8::StyledItemGiveawayV1>(offer);
    let ticket = ts::receiving_ticket_by_id<OwnedExternalItemV8>(id);
    if (cancel) animacraft_v8_market::market_v8::cancel_styled_item_free_v1(&mut listing, ticket, s.ctx())
    else animacraft_v8_market::market_v8::claim_styled_item_free_v1(&mut listing, ticket, s.ctx());
    ts::return_shared(listing); s.next_tx(recipient);
    let held = s.take_from_sender_by_id<OwnedExternalItemV8>(id);
    let product = s.take_shared_by_id<ExternalItemProductV8>(product_id);
    assert!(rt::owned_item_holder_v8(&held) == recipient && rt::external_item_style_v1(&held, &product) == b"teal".to_string(), 155);
    s.return_to_sender(held); ts::return_shared(product); std::unit_test::destroy(system); s.end();
}
#[test] fun public_free_offer_gives_original_number_to_claimant() { public_giveaway(false); }
#[test] fun public_free_offer_cancellation_returns_original_number_to_seller() { public_giveaway(true); }
