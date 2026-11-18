import { expect, it } from 'vitest'
import { nativeMarketBuyFixture, bid as id } from './fixtures/native-market-buy'
import { NativeSoulStateBcs } from '../../web/lib/animacraft/native-receive'
import { resolveBrowserNativeMarketConfig } from '../../web/lib/animacraft/browser-native-market-scope'
function fixture() {
  const f = nativeMarketBuyFixture()
  const release = { stateTypeOrigin:`${id(6)}::soul::SoulState`,target:f.target,buyTarget:f.config }
  const input = { soulId:id(12),stateId:id(14),releases:[release] }
  const dependencies = { client:() => f.client }
  return { ...f,release,input,dependencies }
}
it('resolves the original Soul lineage using raw State without the Create tuple', async () => {
  const f = fixture()
  const result = await resolveBrowserNativeMarketConfig(f.input,f.dependencies)
  expect(result).toEqual({target:f.target,buyTarget:f.config})
  expect(Object.isFrozen(result)).toBe(true)
})
it.each(['missing','wrong lineage','ambiguous','wrong scope'])('rejects %s release selection', async reason => {
  const f = fixture()
  if (reason === 'missing') f.input.releases = []
  if (reason === 'wrong lineage') f.release.stateTypeOrigin = `${id(99)}::soul::SoulState`
  if (reason === 'ambiguous') f.input.releases.push(structuredClone(f.release))
  if (reason === 'wrong scope') Object.assign(f.release,{soulId:id(90),stateId:id(91)})
  await expect(resolveBrowserNativeMarketConfig(f.input,f.dependencies)).rejects.toThrow('unique admitted')
})
it('verifies the exact Soul ID in the selected State', async () => {
  const f = fixture()
  f.edit(id(14),NativeSoulStateBcs,row => { row.soul_id = id(98) })
  await expect(resolveBrowserNativeMarketConfig(f.input,f.dependencies)).rejects.toThrow('scope mismatch')
})
it('captures release data before asynchronous RPC and verifies mainnet', async () => {
  const f = fixture()
  const pending = resolveBrowserNativeMarketConfig(f.input,f.dependencies)
  const original = structuredClone(f.target)
  f.release.target.soulidityOriginalPackageId = id(97)
  expect((await pending).target).toEqual(original)
  f.client.core.getChainIdentifier = async () => ({chainIdentifier:'other-network'}) as never
  await expect(resolveBrowserNativeMarketConfig(f.input,f.dependencies)).rejects.toThrow('Mainnet')
})
