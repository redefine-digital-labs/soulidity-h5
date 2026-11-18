import { expect, it } from 'vitest'
import { nativeEquipmentFixture } from './fixtures/native-equipment'
import { getBrowserNativeMarketReleases } from '../../web/lib/animacraft/browser-native-market-releases'

const id = (n: number) => '0x' + n.toString(16).padStart(64, '0')
const usdc = '0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC'
function fixture() {
  const target = nativeEquipmentFixture().target
  return { stateTypeOrigin: `${target.soulidityOriginalPackageId}::soul::SoulState`, target,
    buyTarget: { marketConfigV2Id: id(100), kioskRegistryId: id(101), soulTransferPolicyId: id(102), kioskPackageId: id(103), paymentCoinType: usdc } }
}
const read = (releases: unknown[]) => getBrowserNativeMarketReleases({ network: 'mainnet',
  json: JSON.stringify({ schema: 'soulidity.native-market-releases.v1', releases }) })
it('keeps new Market configuration independent from Create and freezes exact approved scopes', () => {
  const release = fixture()
  expect(getBrowserNativeMarketReleases({ network: 'mainnet', json: undefined })).toEqual([])
  const parsed = read([release])
  expect(parsed).toEqual([release]); expect(Object.isFrozen(parsed[0].target)).toBe(true)
})
it('accepts disjoint exact Soul scopes while rejecting overlapping or partial scopes', () => {
  const release = fixture()
  expect(read([{ ...release, soulId: id(201), stateId: id(202) }, { ...release, soulId: id(203), stateId: id(204) }])).toHaveLength(2)
  expect(() => read([release, release])).toThrow('overlap')
  expect(() => read([release, { ...release, soulId: id(201), stateId: id(202) }])).toThrow('overlap')
  expect(() => read([{ ...release, soulId: id(201) }])).toThrow()
})
it.each(['network', 'lineage', 'payment', 'zero ID', 'unknown field'])('rejects an unapproved Market %s', reason => {
  const release = fixture()
  if (reason === 'network') expect(() => getBrowserNativeMarketReleases({ network: 'testnet', json: JSON.stringify({ schema: 'soulidity.native-market-releases.v1', releases: [release] }) })).toThrow()
  else {
    if (reason === 'lineage') release.stateTypeOrigin = `${id(999)}::soul::SoulState`
    if (reason === 'payment') release.buyTarget.paymentCoinType = '0x2::sui::SUI'
    if (reason === 'zero ID') release.buyTarget.marketConfigV2Id = id(0)
    if (reason === 'unknown field') Object.assign(release, { writesEnabled: true })
    expect(() => read([release])).toThrow()
  }
})
