
#[test]
fun role17_paid_pack_physical_resale_preserves_serial_and_consumes_once() {
    let mut f = setup(0, 0, 3, true);
    let mut pack = add_pack(&mut f, 1, 37, 2);
    let pack_id = object::id(&pack);
    select_pack(&mut f, &pack);

    let policy_key = key(&f, b"bound");
    let asset = pack_purchase(&mut f, &mut pack);
    let asset_id = object::id(&asset);
    let registry_id = physical::asset_registry(&asset);
    let serial = physical::asset_serial(&asset);
    let provenance = physical::asset_provenance(&asset);
    assert!(physical::asset_holder(&asset) == @0xb, 0);
    assert!(policy::source_product(physical::asset_source(&asset)) == pack_id, 1);
    assert!(physical::receipt(&f.registry, @0xb, fixtures::h(31)) == option::some(asset_id), 2);

    let listing_id = physical::list(
        &f.registry, &f.maker, &pack, asset, &f.cfg, 101, 1000, 0, 0, &f.clock, f.sc.ctx(),
    );
    f.sc.next_tx(@0xc);
    let mut listing: Listing<USD> = f.sc.take_shared_by_id(listing_id);
    assert!(physical::listing_asset(&listing) == asset_id && physical::listing_seller(&listing) == @0xb, 3);
    let snapshot = physical::listing_hash(&listing);
    let quote = physical::sale_quote_hash(&listing, &f.cfg, @0xc);
    let ticket = test_scenario::receiving_ticket_by_id<Asset>(asset_id);
    let payment = coin::mint_for_testing<USD>(101, f.sc.ctx());
    {
        let F { sc, maker, registry, cfg, clock, .. } = &mut f;
        physical::buy_pack(
            &mut listing, registry, maker, &mut pack, ticket, cfg, payment,
            0, snapshot, quote, 0, fixtures::h(41), clock, sc.ctx(),
        );
    };
    assert!(physical::listing_buyer(&listing) == option::some(@0xc), 4);
    let sale = physical::listing_settlement(&listing).destroy_some();
    assert!(physical::sale_receipt_gross(&sale) == 101 && physical::sale_receipt_net(&sale) == 89, 5);
    test_scenario::return_shared(listing);
    test_scenario::return_shared(pack);

    f.sc.next_tx(@0xc);
    let received: Asset = f.sc.take_from_sender_by_id(asset_id);
    assert!(physical::asset_epoch(&received) == 1 && physical::asset_holder(&received) == @0xc, 6);
    assert!(physical::asset_serial(&received) == serial && physical::asset_registry(&received) == registry_id, 7);
    assert!(physical::asset_provenance(&received) == provenance, 8);
    physical::consume(&mut f.registry, received, 1, f.sc.ctx());

    f.sc.next_tx(@0xc);
    assert!(f.sc.ids_for_sender<Asset>().is_empty(), 9);
    let rule = physical::rule(&f.registry, policy_key);
    assert!(physical::issued(rule) == 1 && physical::consumed(rule) == 1, 10);
    assert!(physical::receipt(&f.registry, @0xb, fixtures::h(31)) == option::some(asset_id), 11);
    let listing: Listing<USD> = f.sc.take_shared_by_id(listing_id);
    assert!(physical::listing_receipt(&listing) == option::some(fixtures::h(41)), 12);
    test_scenario::return_shared(listing);

    f.sc.next_tx(@0xb);
    end(f);
}
