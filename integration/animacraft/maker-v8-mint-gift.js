import { bcs } from '@mysten/sui/bcs';
import { ObjectError } from '@mysten/sui/client';
import { deriveDynamicFieldID, fromBase64, normalizeStructTag, toBase64 } from '@mysten/sui/utils';

const idPattern = /^0x(?!0{64}$)[0-9a-f]{64}$/;
const keyBytes = Uint8Array.of(0);
const offerBcs = bcs.struct('MakerMintItemOfferV1', {
  product: bcs.Address, rootEpoch: bcs.u64(), productEpoch: bcs.u64(), style: bcs.string(),
});
export const mintGiftEventBcs = bcs.struct('MintGiftIssuedV1', {
  soul: bcs.Address, equipment: bcs.Address, product: bcs.Address, item: bcs.Address, revision: bcs.u64(),
});

function verify(condition, message) {
  if (!condition) throw new Error('Maker Mint gift: ' + message);
}

export function mintGiftTypesFromPackages(outputs, runtime) {
  const type = (rows, module, name) => {
    const matches = (rows ?? []).filter(row => row.moduleName === module && row.datatypeName === name);
    if (!matches.length) return null;
    verify(matches.length === 1 && idPattern.test(matches[0].packageId), 'Invalid TypeOrigin for ' + name);
    return [matches[0].packageId, module, name].join('::');
  };
  const types = {
    key: type(outputs, 'output_v8', 'MintOfferKeyV1'),
    revision: type(outputs, 'output_v8', 'MintOfferRevisionKeyV1'),
    event: type(outputs, 'output_v8', 'MintGiftIssuedV1'),
    value: type(runtime, 'runtime_v8', 'MakerMintItemOfferV1'),
  };
  if (Object.values(types).every(entry => entry === null)) return null;
  verify(Object.values(types).every(Boolean), 'Partial callable package upgrade');
  const edition = type(runtime, 'runtime_v8', 'ItemEditionKeyV1');
  return Object.freeze(edition ? { ...types, edition } : types);
}

export function assertReviewedMintGift(offer) {
  verify(offer && typeof offer === 'object' && Object.keys(offer).sort().join(',') === 'eventType,productId,revision,styleKey'
    && idPattern.test(offer.productId) && typeof offer.styleKey === 'string' && offer.styleKey.length > 0
    && new TextEncoder().encode(offer.styleKey).length <= 256
    && /^0x[0-9a-f]{64}::output_v8::MintGiftIssuedV1$/.test(offer.eventType)
    && typeof offer.revision === 'string' && /^[1-9][0-9]{0,19}$/.test(offer.revision)
    && BigInt(offer.revision) <= 0xffffffffffffffffn, 'Invalid reviewed gift.');
  return offer;
}

async function readGiftField(client, parentId, keyType, valueType, layout) {
  const fieldId = deriveDynamicFieldID(parentId, keyType, keyBytes);
  let row;
  try {
    row = await client.getDynamicField({ parentId, name: { type: keyType, bcsBase64: toBase64(keyBytes) } });
  } catch (error) {
    if (error instanceof ObjectError && error.reason === 'notFound' && error.objectId === fieldId) return null;
    throw error;
  }
  const expectedField = normalizeStructTag('0x2::dynamic_field::Field<' + keyType + ',' + valueType + '>');
  verify(row.kind === 'DynamicField' && row.fieldId === fieldId && normalizeStructTag(row.type) === expectedField
    && normalizeStructTag(row.name.type) === keyType && row.name.bcsBase64 === toBase64(keyBytes)
    && (valueType === 'u64' ? row.value.type === 'u64' : normalizeStructTag(row.value.type) === valueType), 'Offer field identity drift.');
  const parsed = layout.parse(fromBase64(row.value.bcsBase64));
  verify(layout.serialize(parsed).toBase64() === row.value.bcsBase64, 'Noncanonical offer field.');
  return parsed;
}

export async function readRemainingMintGiftV1(client, types, productId, supply) {
  if (!types.edition) return null;
  const limit = await readGiftField(client, productId, types.edition, 'u64', bcs.u64());
  if (limit === null) return null;
  const remaining = BigInt(limit) - BigInt(supply);
  verify(remaining > 0n, 'This gift edition has sold out.');
  return remaining.toString();
}

export async function readMintGiftOfferV1(client, outputRegistryId, types) {
  verify(idPattern.test(outputRegistryId), 'Invalid Output registry');
  if (!types) return { supported: false, revision: '0', offer: null };
  const read = (keyType, valueType, layout) => readGiftField(client, outputRegistryId, keyType, valueType, layout);
  const revision = await read(types.revision, 'u64', bcs.u64()) ?? '0';
  const value = await read(types.key, types.value, offerBcs);
  const confirmRevision = await read(types.revision, 'u64', bcs.u64()) ?? '0';
  verify(revision === confirmRevision, 'Offer changed while reading. Refresh the quote.');
  if (!value) return { supported: true, revision, offer: null };
  const offer = assertReviewedMintGift({ productId: value.product, styleKey: value.style, revision, eventType: types.event });
  return { supported: true, revision, offer, rootEpoch: value.rootEpoch, productEpoch: value.productEpoch };
}

export function appendMakerMintGiftConfigurationV1(transaction, input, objectArgument = value => transaction.object(value)) {
  const ids = ['callablePackageId', 'outputRegistryId', 'rootId', 'adminId'];
  if (input.productId != null) ids.push('definitionsId', 'packRegistryId', 'productId', 'productAdminId');
  verify(ids.every(key => idPattern.test(input[key])) && typeof input.expectedRevision === 'string'
    && /^(0|[1-9][0-9]{0,19})$/.test(input.expectedRevision)
    && BigInt(input.expectedRevision) <= 0xffffffffffffffffn, 'Invalid configuration or revision.');
  const setting = input.productId != null;
  const args = [input.outputRegistryId, input.rootId, input.adminId];
  if (setting) args.push(input.definitionsId, input.packRegistryId, input.productId, input.productAdminId);
  return transaction.moveCall({ target: [input.callablePackageId, 'output_v8',
    setting ? 'set_mint_offer_v1' : 'clear_mint_offer_v1'].join('::'),
    typeArguments: [normalizeStructTag(input.paymentCoinType)],
    arguments: [...args.map((value, index) => objectArgument(value, index === 0)), transaction.pure.u64(input.expectedRevision)] });
}

export async function certifyMintGiftConfigurationEffectsV1(client, response, request, types, digest) {
  const registry = request.inputs.outputRegistry.objectRef.objectId;
  const checkField = async (keyType, valueType, layout, deleted = false) => {
    const fieldId = deriveDynamicFieldID(registry, keyType, keyBytes);
    const changes = response.objectChanges.filter(row => row.objectId === fieldId);
    verify(changes.length === 1, 'Offer configuration requires exactly one matching object change.');
    if (deleted) {
      verify(changes[0].type === 'deleted', 'Offer field was not removed.');
      return null;
    }
    const refs = response.compilerEffectsOutputRefs.filter(row => row.objectId === fieldId);
    const type = normalizeStructTag('0x2::dynamic_field::Field<' + keyType + ',' + valueType + '>');
    verify(['created', 'mutated'].includes(changes[0].type) && normalizeStructTag(changes[0].objectType) === type
      && refs.length === 1 && refs[0].digest === changes[0].digest
      && String(refs[0].version) === String(changes[0].version), 'Offer field effects drift.');
    const object = await client.getHistoricalObject({ objectId: fieldId, version: BigInt(refs[0].version) });
    verify(object.objectId === fieldId && object.digest === refs[0].digest && object.previousTransaction === digest
      && String(object.version) === String(refs[0].version) && normalizeStructTag(object.type) === type
      && (object.owner.ObjectOwner ?? object.owner.value) === registry, 'Historical offer field differs from its effects.');
    const schema = bcs.struct('OfferField', { id: bcs.Address, key: bcs.bool(), value: layout });
    const parsed = schema.parse(object.contentBcs);
    verify(parsed.id === fieldId && parsed.key === false
      && schema.serialize(parsed).toBase64() === toBase64(object.contentBcs), 'Invalid offer field BCS.');
    return parsed.value;
  };
  const [revision, value] = await Promise.all([
    checkField(types.revision, 'u64', bcs.u64()),
    checkField(types.key, types.value, offerBcs, request.action === 'CLEAR_MINT_GIFT'),
  ]);
  verify(BigInt(revision) === BigInt(request.mintGiftRevision) + 1n, 'Incorrect offer revision after signing.');
  if (value) verify(value.product === request.product.productId && value.style === request.inputs.product.fields.style_key
    && value.rootEpoch === String(request.inputs.root.fields.control_epoch)
    && value.productEpoch === request.product.controlEpoch, 'Unexpected published Mint gift.');
  return { revision, productId: value?.product ?? null, styleKey: value?.style ?? null };
}
