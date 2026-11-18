import { toBase58 } from '@mysten/sui/utils'
import { expect, it } from 'vitest'
import { getBrowserWardrobeRelease } from '../../web/lib/soulidity/browser-wardrobe-release'
import { LEGACY_SOUL_PACKAGE, LEGACY_SOUL_PACKAGE_DIGEST } from '../../web/lib/soulidity/browser-legacy-soul-read'
import { browserPrivateLoadoutFixture } from './fixtures/browser-private-loadout'

it('uses explicit P1 storage and Seal configuration only for its exact immutable named-loadout ABI', () => {
  const { config: { target, aggregators, storage, protocolGateId }, scope } = browserPrivateLoadoutFixture()
  const expectedNativeBinding = Object.fromEntries(Object.entries(target.expectedNativeBinding)
    .map(([key, value]) => [key, value.replace(target.soulidityOriginalPackageId, LEGACY_SOUL_PACKAGE)]))
  const native = { ...target, expectedNativeBinding, soulidityOriginalPackageId: LEGACY_SOUL_PACKAGE,
    soulidityCallablePackageId: LEGACY_SOUL_PACKAGE, soulidityCallableDigest: LEGACY_SOUL_PACKAGE_DIGEST,
    marketWritesEnabled: false, equipmentWritesEnabled: false }
  const release = { native, makerRootId: scope.soulId }
  const parse = (value: unknown) => getBrowserWardrobeRelease({
    network: 'mainnet', currentOriginalPackageId: target.soulidityOriginalPackageId, json: JSON.stringify(value),
  })
  expect(parse(release)?.privateLoadouts).toBeNull()
  const privateLoadouts = { aggregators, storage }
  expect(parse({ ...release, privateLoadouts })?.privateLoadouts).toMatchObject({
    config: { ...privateLoadouts, protocolGateId: null, target: native }, upload: null,
  })
  const gate = {id:'0x'+'88'.repeat(32),packageId:'0x'+'89'.repeat(32),digest:toBase58(new Uint8Array(32).fill(6))}
  expect(parse({ ...release, privateLoadouts: { ...privateLoadouts, gate } })?.privateLoadouts).toMatchObject({
    config: { target:native,protocolGateId:gate.id,p1GatePackage:{packageId:gate.packageId,digest:gate.digest} },upload:null,
  })
  const enabled = parse({...release,native:{...native,equipmentWritesEnabled:true},privateLoadouts})
  expect(enabled?.native.equipmentWritesEnabled).toBe(true)
  expect(enabled?.privateLoadouts?.config.target.equipmentWritesEnabled).toBe(false)
  const upload = { network:'mainnet', relayUrl:'https://relay.example.com', wasmUrl:'/walrus/walrus_wasm@0.2.0.wasm', storageEpochs:3 }
  const cutoff = { ...privateLoadouts, gate, upload, originalPaidThroughCheckpoint: '343100000' }
  const writable = { ...release, native: { ...native, equipmentWritesEnabled: true } }
  expect(parse({ ...writable, privateLoadouts: cutoff })?.privateLoadouts?.originalPaidThroughCheckpoint).toBe('343100000')
  const enabledHandoff = { ...cutoff, portableHandoffSigningEnabled: true }
  expect(parse({ ...writable, privateLoadouts: enabledHandoff })?.privateLoadouts?.portableHandoffSigningEnabled).toBe(true)
  expect(() => parse({ ...writable, privateLoadouts: { ...enabledHandoff, originalPaidThroughCheckpoint: undefined } })).toThrow()
  expect(() => parse({ ...writable, privateLoadouts: { ...enabledHandoff, portableHandoffSigningEnabled: false } })).toThrow()
  for (const invalid of ['0', '0343100000', 343100000, '18446744073709551616']) {
    expect(() => parse({ ...writable, privateLoadouts: { ...cutoff, originalPaidThroughCheckpoint: invalid } })).toThrow()
  }
  expect(() => parse({ ...release, privateLoadouts: cutoff })).toThrow()
  expect(() => parse({ ...writable, privateLoadouts: { ...cutoff, gate: undefined } })).toThrow()
  expect(() => parse({ ...writable, privateLoadouts: { ...cutoff, upload: undefined } })).toThrow()
  expect(() => parse({...release,privateLoadouts:{...privateLoadouts,gate:{...gate,packageId:LEGACY_SOUL_PACKAGE}}})).toThrow()
  expect(() => parse({ ...release, privateLoadouts: { ...privateLoadouts, protocolGateId } })).toThrow()
  expect(() => parse({ ...release, privateLoadouts: { ...privateLoadouts, target } })).toThrow()
  expect(() => parse({ ...release, native: { ...native, soulidityCallableDigest: target.soulidityCallableDigest },
    privateLoadouts })).toThrow('LEGACY_SOUL_RELEASE_NOT_PINNED')
  const successor = { ...native, soulidityCallablePackageId: '0x' + '90'.repeat(32),
    soulidityCallableDigest: toBase58(new Uint8Array(32).fill(7)) }
  expect(parse({ ...release, native: successor })?.native).toEqual(successor)
  expect(() => parse({ ...release, native: { ...successor, soulidityOriginalPackageId: target.soulidityOriginalPackageId } })).toThrow()
})
