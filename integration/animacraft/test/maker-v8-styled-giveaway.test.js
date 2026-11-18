import assert from 'node:assert/strict';
import test from 'node:test';
import { bcs } from '@mysten/sui/bcs';
import { giveawayTypesFromPackage, readStyledGiveawayV1, certifyStyledGiveawayEvent, assertGiveawayFinalState } from '../maker-v8-styled-giveaway.js';

const id = n => '0x' + n.toString(16).padStart(64, '0');
const origins = ['StyledItemGiveawayV1', 'StyledGiveawayOpenedV1', 'StyledGiveawayClosedV1']
  .map(datatypeName => ({ moduleName: 'market_v8', datatypeName, packageId: id(2) }));
const types = giveawayTypesFromPackage(origins);
const fields = { offer: bcs.Address, seller: bcs.Address, item: bcs.Address, product: bcs.Address, style: bcs.string() };
const opening = bcs.struct('Opened', fields);
const closing = bcs.struct('Closed', { offer: bcs.Address, item: bcs.Address, recipient: bcs.Address, cancelled: bcs.bool() });
const object = bcs.struct('Offer', { ...fields, open: bcs.bool(), recipient: bcs.option(bcs.Address) });
const seed = { offer: id(1), seller: id(7), item: id(8), product: id(9), style: 'ink' };

test('public offer availability uses actual TypeOrigins and its exact shared object with canonical BCS', async () => {
  assert.equal(giveawayTypesFromPackage([]), null);
  assert.throws(() => giveawayTypesFromPackage(origins.slice(1)));
  const value = { ...seed, open: true, recipient: null };
  const data = { objectId: seed.offer, type: types.offer, owner: { Shared: { initial_shared_version: '1' } },
    bcs: { dataType: 'moveObject', bcsBytes: object.serialize(value).toBase64() } };
  const client = { getObject: async () => ({ data }) };
  assert.deepEqual(await readStyledGiveawayV1(client, types, seed.offer), value);
  data.owner = { AddressOwner: seed.seller };
  await assert.rejects(readStyledGiveawayV1(client, types, seed.offer));
});
test('opening escrows the advertised Style; closure proves exact delivery to a buyer or return to the seller', () => {
  for (const action of ['OFFER_ITEM_FREE', 'CLAIM_ITEM_FREE', 'CANCEL_ITEM_FREE']) {
    const open = action === 'OFFER_ITEM_FREE';
    const signer = action === 'CLAIM_ITEM_FREE' ? id(11) : seed.seller;
    const expected = open ? seed : { offer: seed.offer, item: seed.item, recipient: signer, cancelled: action === 'CANCEL_ITEM_FREE' };
    const bytes = (open ? opening : closing).serialize(expected).toBase64();
    const req = { action, signer, product: { productId: seed.product }, inputs: {
      ownedItem: { objectRef: { objectId: seed.item } }, product: { fields: { style_key: seed.style } },
      giveaway: { objectRef: { objectId: seed.offer }, fields: { seller: seed.seller } },
    } };
    const event = { sender: signer, packageId: id(4), transactionModule: 'market_v8', type: open ? types.opened : types.closed, bcs: bytes };
    const reviewed = certifyStyledGiveawayEvent({ events: [event] }, types, req, id(4));
    assert.deepEqual(reviewed, expected);
    assert.throws(() => certifyStyledGiveawayEvent({ events: [{ ...event, sender: id(13) }] }, types, req, id(4)));
    const value = { ...seed, open, recipient: open ? null : signer };
    const history = { type: types.offer, owner: { Shared: { initial_shared_version: '2' } }, contentBcs: object.serialize(value).toBytes() };
    assert.deepEqual(assertGiveawayFinalState(history, types, req, reviewed), value);
    assert.throws(() => assertGiveawayFinalState({ ...history, contentBcs: object.serialize({ ...value, item: id(100) }).toBytes() }, types, req, reviewed));
  }
});
