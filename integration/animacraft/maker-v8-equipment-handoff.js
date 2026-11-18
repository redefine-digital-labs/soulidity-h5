const exactId = /^0x(?!0{64}$)[0-9a-f]{64}$/;

// The market rereads ownership, custody and transferability before listing the exact object.
export function equipmentMarketUrl({ itemId, rootId, transferable, equipped }) {
  if (transferable !== true || equipped !== false || !exactId.test(itemId) || !exactId.test(rootId)) return '';
  const url = new URL('https://www.soulidity.ai/market');
  url.search = new URLSearchParams({ view:'equipment', item:itemId, maker:rootId, kind:'external' });
  return url.href;
}
