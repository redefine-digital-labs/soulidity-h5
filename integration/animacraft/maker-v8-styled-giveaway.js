import { bcs } from '@mysten/sui/bcs';
import { fromBase64, normalizeStructTag, toBase64 } from '@mysten/sui/utils';

const exactId = /^0x(?!0{64}$)[0-9a-f]{64}$/;
export const giveawayMethods = Object.freeze({ OFFER_ITEM_FREE: 'offer_styled_item_free_v1',
  CLAIM_ITEM_FREE: 'claim_styled_item_free_v1', CANCEL_ITEM_FREE: 'cancel_styled_item_free_v1' });
export const isGiveawayAction = action => Object.hasOwn(giveawayMethods, action);
const fields = { offer: bcs.Address, seller: bcs.Address, item: bcs.Address, product: bcs.Address, style: bcs.string() };
const openedEvent = bcs.struct('StyledGiveawayOpenedV1', fields);
const closedEvent = bcs.struct('StyledGiveawayClosedV1', {
  offer: bcs.Address, item: bcs.Address, recipient: bcs.Address, cancelled: bcs.bool(),
});
const object = bcs.struct('StyledItemGiveawayV1', { ...fields, open: bcs.bool(), recipient: bcs.option(bcs.Address) });
function check(value, message) { if (!value) throw new Error('Free Item: ' + message); }
function canonical(schema, bytes) {
  const decoded = schema.parse(bytes);
  check(toBase64(bytes) === schema.serialize(decoded).toBase64(), 'Noncanonical Move BCS.');
  return decoded;
}
export function giveawayTypesFromPackage(rows) {
  const names = { offer: 'StyledItemGiveawayV1', opened: 'StyledGiveawayOpenedV1', closed: 'StyledGiveawayClosedV1' };
  const types = Object.fromEntries(Object.entries(names).map(([key, name]) => {
    const match = (rows ?? []).filter(row => row.moduleName === 'market_v8' && row.datatypeName === name);
    if (match.length === 0) return [key, null];
    check(match.length === 1 && exactId.test(match[0].packageId), 'Invalid immutable type origin for ' + name);
    return [key, [match[0].packageId, 'market_v8', name].join('::')];
  }));
  if (Object.values(types).every(value => !value)) return null;
  check(Object.values(types).every(Boolean), 'Incomplete market upgrade.');
  return Object.freeze(types);
}

export async function readStyledGiveawayV1(client, types, offerId) {
  check(exactId.test(offerId) && types?.offer, 'Use a valid public offer ID on a supported market.');
  const { data, error } = await client.getObject({ id: offerId, options: { showType: true, showBcs: true, showOwner: true } });
  check(!error && data?.objectId === offerId && normalizeStructTag(data.type) === types.offer
    && data.owner.Shared && data.bcs?.dataType === 'moveObject', 'Offer object type or custody mismatch.');
  const value = canonical(object, fromBase64(data.bcs.bcsBytes));
  check(value.offer === offerId && exactId.test(value.item) && exactId.test(value.seller) && exactId.test(value.product)
    && value.style.length > 0 && (value.open === (value.recipient === null)), 'Invalid offer identity or state.');
  return value;
}

export function certifyStyledGiveawayEvent(response, types, request, callable) {
  const opening = request.action === 'OFFER_ITEM_FREE';
  const eventType = opening ? types.opened : types.closed;
  const events = response.events.filter(event => normalizeStructTag(event.type) === eventType);
  check(events.length === 1 && events[0].sender === request.signer && events[0].packageId === callable
    && events[0].transactionModule === 'market_v8', 'Finalized event is outside the reviewed market.');
  const event = canonical(opening ? openedEvent : closedEvent, fromBase64(events[0].bcs));
  check(event.item === request.inputs.ownedItem.objectRef.objectId
    && (opening ? event.seller === request.signer && event.product === request.product.productId
      && event.style === request.inputs.product.fields.style_key
      : event.offer === request.inputs.giveaway.objectRef.objectId && event.recipient === request.signer
      && event.cancelled === (request.action === 'CANCEL_ITEM_FREE')), 'Finalized event differs from the reviewed instance.');
  return event;
}

export function assertGiveawayFinalState(history, types, request, event) {
  const opening = request.action === 'OFFER_ITEM_FREE';
  check(normalizeStructTag(history.type) === types.offer && history.owner?.Shared, 'Offer object is not shared.');
  const result = canonical(object, history.contentBcs);
  check(result.offer === event.offer && result.item === event.item && result.product === request.product.productId
    && result.style === request.inputs.product.fields.style_key && result.open === opening
    && result.seller === (opening ? request.signer : request.inputs.giveaway.fields.seller)
    && result.recipient === (opening ? null : request.signer), 'Finalized offer differs from the exact Item or custody.');
  return result;
}
