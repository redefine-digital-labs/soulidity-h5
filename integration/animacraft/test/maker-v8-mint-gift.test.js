import assert from 'node:assert/strict';
import test from 'node:test';
import { bcs } from '@mysten/sui/bcs';
import { ObjectError } from '@mysten/sui/client';
import { deriveDynamicFieldID, normalizeStructTag } from '@mysten/sui/utils';
import { mintGiftTypesFromPackages, readMintGiftOfferV1, readRemainingMintGiftV1, certifyMintGiftConfigurationEffectsV1 } from '../maker-v8-mint-gift.js';

const id = n => '0x' + n.toString(16).padStart(64, '0');
const outputRows = ['MintOfferKeyV1', 'MintOfferRevisionKeyV1', 'MintGiftIssuedV1']
  .map(datatypeName => ({ datatypeName, moduleName: 'output_v8', packageId: id(1) }));
const runtimeRows = [{ moduleName: 'runtime_v8', datatypeName: 'MakerMintItemOfferV1', packageId: id(2) }];
const types = mintGiftTypesFromPackages(outputRows, runtimeRows);
const registry = id(3);
const schema = bcs.struct('Offer', { product: bcs.Address, rootEpoch: bcs.u64(), productEpoch: bcs.u64(), style: bcs.string() });
const offer = { product: id(4), rootEpoch: '17', productEpoch: '31', style: 'sunset' };
function row(key, type, bytes) {
  return { kind: 'DynamicField', fieldId: deriveDynamicFieldID(registry, key, Uint8Array.of(0)),
    type: normalizeStructTag('0x2::dynamic_field::Field<' + key + ',' + type + '>'),
    name: { type: key, bcsBase64: 'AA==' }, value: { type, bcsBase64: bytes } };
}
const revisionRow = rev => row(types.revision, 'u64', bcs.u64().serialize(rev).toBase64());
const giftRow = () => row(types.key, types.value, schema.serialize(offer).toBase64());
const queued = (...rows) => ({ async getDynamicField({ parentId, name }) {
  assert.equal(parentId, registry); assert.equal(name.bcsBase64, 'AA==');
  const next = rows.shift();
  if (next instanceof Error) throw next;
  if (next === null) throw new ObjectError('notExists', 'Not found', { reason: 'notFound', objectId: deriveDynamicFieldID(registry, name.type, Uint8Array.of(0)) });
  return next;
} });

test('offer decoding binds the defining package, registry, independent epochs, exact style and revision', async () => {
  assert.equal(mintGiftTypesFromPackages([], []), null);
  assert.throws(() => mintGiftTypesFromPackages(outputRows.slice(1), runtimeRows), /Partial/);
  assert.deepEqual(await readMintGiftOfferV1(queued(), registry, null), { supported: false, offer: null, revision: '0' });
  const confirmed = await readMintGiftOfferV1(queued(revisionRow('9'), giftRow(), revisionRow('9')), registry, types);
  assert.deepEqual(confirmed, { supported: true, revision: '9', rootEpoch: '17', productEpoch: '31', offer: {
    productId: id(4), styleKey: 'sunset', revision: '9', eventType: types.event } });
  for (const entries of [
    [revisionRow('9'), giftRow(), revisionRow('10')],
    [revisionRow('9'), { ...giftRow(), fieldId: id(99) }, revisionRow('9')],
    [new Error('RPC timeout')],
  ]) await assert.rejects(readMintGiftOfferV1(queued(...entries), registry, types));
  assert.deepEqual(await readMintGiftOfferV1(queued(revisionRow('10'), null, revisionRow('10')), registry, types),
    { supported: true, revision: '10', offer: null });
});

test('Creator readback requires immutable transaction effects for both fields, including clearing the exact offer', async () => {
  const digest = 'T'; const db = new Map();
  const add = (r, layout, value) => {
    const contentBcs = bcs.struct('Field', { id: bcs.Address, key: bcs.bool(), value: layout })
      .serialize({ id: r.fieldId, key: false, value }).toBytes();
    db.set(r.fieldId, { objectId: r.fieldId, version: '7', digest: 'obj', previousTransaction: digest,
      type: r.type, owner: { ObjectOwner: registry }, contentBcs });
  };
  add(revisionRow('7'), bcs.u64(), '7'); add(giftRow(), schema, offer);
  const rows = [...db.values()].map(obj => ({ type: 'mutated', objectType: obj.type, objectId: obj.objectId, version: '7', digest: 'obj' }));
  const client = { getHistoricalObject: ({ objectId }) => db.get(objectId) };
  const result = { objectChanges: rows, compilerEffectsOutputRefs: rows };
  const request = { action: 'SET_MINT_GIFT', mintGiftRevision: '6', product: { productId: id(4), controlEpoch: '31' },
    inputs: { outputRegistry: { objectRef: { objectId: registry } }, root: { fields: { control_epoch: '17' } }, product: { fields: { style_key: 'sunset' } } } };
  assert.deepEqual(await certifyMintGiftConfigurationEffectsV1(client, result, request, types, digest),
    { revision: '7', productId: id(4), styleKey: 'sunset' });
  await assert.rejects(certifyMintGiftConfigurationEffectsV1(client, result, { ...request, mintGiftRevision: '1' }, types, digest));
  const clear = { ...request, action: 'CLEAR_MINT_GIFT' };
  await assert.rejects(certifyMintGiftConfigurationEffectsV1(client, result, clear, types, digest));
  assert.deepEqual(await certifyMintGiftConfigurationEffectsV1(client,
    { ...result, objectChanges: [rows[0], { ...rows[1], type: 'deleted' }] }, clear, types, digest),
    { revision: '7', productId: null, styleKey: null });
});

test('editioned Mint gifts check available stock and reject empty editions before further purchases', async () => {
  const edition = id(2) + '::runtime_v8::ItemEditionKeyV1';
  const field = row(edition, 'u64', bcs.u64().serialize('10').toBase64());
  assert.equal(await readRemainingMintGiftV1(queued(field), { edition }, registry, '4'), '6');
  await assert.rejects(readRemainingMintGiftV1(queued(field), { edition }, registry, '10'), /sold out/);
  assert.equal(await readRemainingMintGiftV1(queued(null), { edition }, registry, '99'), null);
});
