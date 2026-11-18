/// Public reference, third-party editions and fixed-price settlement for independent
/// OC slots. These objects have no Maker provenance or Maker admission registry.
module soulidity::original_slot_v1;

use std::{bcs, hash, string::String};
use sui::{coin::{Self as coin, Coin}, transfer::Receiving};
use animacraft_v8_core::protocol_config_v8::{Self as protocol, ProtocolConfigV8, ProtocolTreasuryV8};
use animacraft_v8_runtime::runtime_v8::{Self as runtime, OwnedExternalItemV8};

const EAuthority: u64 = 0;
const EReference: u64 = 1;
const ESource: u64 = 2;
const EIssuance: u64 = 3;
const ESale: u64 = 4;

public struct DirectSlotPublicationV1 has key {
    id: UID, authority: runtime::OriginalSlotAuthorityV1, protocol: ID, soul: ID, state: ID, publisher: address, epoch: u64, key: String,
    capacity: u64, required: bool, width: u32, height: u32, reference_blob: String, reference_sha256: vector<u8>,
}
public struct Published has copy, drop { publication: ID, soul: ID, key: String }
public struct Issued has copy, drop { publication: ID, product: ID, item: ID, serial: u64, holder: address }
public struct Listed has copy, drop { publication: ID, listing: ID, product: ID, item: ID, seller: address, price: u64 }
public struct Settled has copy, drop { listing: ID, item: ID, seller: address, buyer: address, gross: u64, fee: u64 }
public struct Cancelled has copy, drop { listing: ID, item: ID, seller: address }

public struct Product has key {
    id: UID, source: ID, protocol: ID, author: address, style: String, asset_blob: String,
    asset_sha256: vector<u8>, commitment: vector<u8>, cap: u64, issued: u64,
}
public struct Listing<phantom C> has key {
    id: UID, protocol: ID, source: ID, item: ID, product: ID, seller: address, price: u64,
}
public struct ProductCommitment has drop {
    domain: vector<u8>, source: ID, product_id: ID, style: String, asset_blob: String, asset_sha256: vector<u8>, cap: u64,
}

/// The native entry point checks consent, wardrobe state, slot identity and current ownership;
/// only native code can supply the exact owner-witness type installed on the protocol config.
public(package) fun publish<W: drop>(config: &ProtocolConfigV8, witness: W, soul: ID, state: ID, epoch: u64,
    key: String, capacity: u64, required: bool, width: u32, height: u32, reference_blob: String, reference_sha256: vector<u8>, ctx: &mut TxContext): ID {
    assert!(key.length() > 0 && key.length() <= 128 && capacity > 0 && capacity <= 3 && width > 0 && height > 0
        && reference_blob.length() > 0 && reference_blob.length() <= 256 && reference_sha256.length() == 32, EReference);
    let uid = object::new(ctx);
    let authority = runtime::authorize_original_slot_v1(config, witness, &uid, soul, state, epoch, ctx);
    let spec = DirectSlotPublicationV1 {id: uid, authority, protocol: object::id(config), soul, state,
        publisher: ctx.sender(), epoch, key, capacity, required, width, height, reference_blob, reference_sha256};
    let publication = object::id(&spec);
    sui::event::emit(Published {publication, soul, key});
    sui::transfer::freeze_object(spec);
    publication
}
public fun origin(s: &DirectSlotPublicationV1): (ID, ID, address, u64) { (s.soul, s.state, s.publisher, s.epoch) }
public fun reference(s: &DirectSlotPublicationV1): (String, u64, bool, u32, u32, String, vector<u8>) {
    (s.key, s.capacity, s.required, s.width, s.height, s.reference_blob, s.reference_sha256)
}
public fun create_product(spec: &DirectSlotPublicationV1, config: &ProtocolConfigV8, style: String, asset_blob: String,
    asset_sha256: vector<u8>, width: u32, height: u32, cap: u64, ctx: &mut TxContext): ID {
    protocol::assert_enabled_v8(config);
    assert!(object::id(config) == spec.protocol && width == spec.width && height == spec.height, ESource);
    assert!(style.length() > 0 && style.length() <= 128 && asset_blob.length() > 0 && asset_blob.length() <= 256
        && asset_sha256.length() == 32, EReference);
    let source = object::id(spec);
    let id = object::new(ctx);
    let product_id = id.to_inner();
    let commitment = hash::sha2_256(bcs::to_bytes(&ProductCommitment {domain: b"original-slot/product-v1", source, product_id, style, asset_blob, asset_sha256, cap}));
    let product = Product {id, source, protocol: spec.protocol, author: ctx.sender(), style, asset_blob, asset_sha256,
        commitment, cap, issued: 0};
    sui::transfer::share_object(product);
    product_id
}
public fun issue(p: &mut Product, spec: &DirectSlotPublicationV1, config: &ProtocolConfigV8, recipient: address, ctx: &mut TxContext): ID {
    protocol::assert_enabled_v8(config);
    assert!(object::id(config) == p.protocol && ctx.sender() == p.author && (p.cap == 0 || p.issued < p.cap), EIssuance);
    let product = object::id(p);
    assert!(p.source == object::id(spec), ESource);
    let item = runtime::issue_original_slot_instance_v1(&spec.authority, config, &mut p.id, p.source, p.commitment, p.asset_sha256, recipient, ctx);
    let id = object::id(&item);
    p.issued = p.issued + 1;
    sui::event::emit(Issued {publication: p.source, product, item: id, serial: p.issued, holder: recipient});
    runtime::transfer_new_owned_item_to_holder_v8(item);
    id
}
public fun product_details(p: &Product): (ID, address, String, String, vector<u8>, u64, u64) {
    (p.source, p.author, p.style, p.asset_blob, p.asset_sha256, p.cap, p.issued)
}
public fun listing_terms<C>(l: &Listing<C>): (ID, ID, ID, address, u64, u64) {
    (l.source, l.product, l.item, l.seller, l.price, fee(l.price))
}
public fun style_for(p: &Product, publication: ID): (String, vector<u8>) {
    assert!(p.source == publication, ESource);
    (p.style, p.asset_sha256)
}
public(package) fun deposit(p: &Product, publication: ID, item: OwnedExternalItemV8, parent: ID, ctx: &TxContext): (ID, String, vector<u8>) {
    let (style, asset) = style_for(p, publication);
    runtime::assert_original_slot_instance_v1(&item, object::id(p), &p.commitment, &asset);
    let id = object::id(&item);
    runtime::transfer_owned_external_item_v8(item, parent.to_address(), ctx);
    (id, style, asset)
}
fun fee(gross: u64): u64 { (((gross as u128) * 250 / 10000) as u64) }

/// The existing equipment policy fixes platform fee to 250 bps, with the remainder
/// paid to the seller. One immutable price per listing avoids stale price acceptance.
public fun list<C>(p: &Product, item: OwnedExternalItemV8, config: &ProtocolConfigV8, price: u64, ctx: &mut TxContext): ID {
    protocol::assert_enabled_for_coin_v8<C>(config);
    assert!(object::id(config) == p.protocol && protocol::config_soul_market_fee_bps_v8(config) == 250 && fee(price) > 0, ESale);
    runtime::assert_original_slot_instance_v1(&item, object::id(p), &p.commitment, &p.asset_sha256);
    let listing = Listing<C> {id: object::new(ctx), protocol: p.protocol, source: p.source, item: object::id(&item),
        product: object::id(p), seller: ctx.sender(), price};
    let id = object::id(&listing);
    runtime::transfer_owned_external_item_v8(item, id.to_address(), ctx);
    sui::event::emit(Listed {publication: p.source, listing: id, product: listing.product, item: listing.item, seller: listing.seller, price});
    sui::transfer::share_object(listing);
    id
}
public fun purchase<C>(listing: Listing<C>, config: &ProtocolConfigV8, treasury: &mut ProtocolTreasuryV8<C>,
    item: Receiving<OwnedExternalItemV8>, mut payment: Coin<C>, ctx: &mut TxContext) {
    let Listing {mut id, protocol: cfg, source: _, item: item_id, product: _, seller, price} = listing;
    let buyer = ctx.sender();
    assert!(cfg == object::id(config) && buyer != seller && payment.value() == price && protocol::config_soul_market_fee_bps_v8(config) == 250, ESale);
    let amount = fee(price);
    protocol::deposit_protocol_revenue_v8(config, treasury, coin::split(&mut payment, amount, ctx));
    sui::transfer::public_transfer(payment, seller);
    runtime::release_original_slot_listing_v1(&mut id, item, item_id, buyer);
    sui::event::emit(Settled {listing: id.to_inner(), item: item_id, seller, buyer, gross: price, fee: amount});
    id.delete()
}
public fun cancel<C>(listing: Listing<C>, item: Receiving<OwnedExternalItemV8>, ctx: &TxContext) {
    let Listing {mut id, protocol: _, source: _, item: item_id, product: _, seller, price: _} = listing;
    assert!(seller == ctx.sender(), EAuthority);
    runtime::release_original_slot_listing_v1(&mut id, item, item_id, seller);
    sui::event::emit(Cancelled {listing: id.to_inner(), item: item_id, seller});
    id.delete()
}
