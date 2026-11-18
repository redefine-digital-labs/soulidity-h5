import type { bcs } from '@mysten/sui/bcs'
import { NativeReceiveError } from './native-receive'
type Effects = ReturnType<typeof bcs.TransactionEffects.parse>
function check(value:unknown,message:string):asserts value {
  if(!value) throw new NativeReceiveError('NATIVE_MARKET_READBACK_INVALID',message)
}
export function nativeMarketSharedOutputReference(effects: Effects, objectId: string) {
  if (effects.V2) {
    const rows = effects.V2.changedObjects.filter(([id]) => id === objectId)
    check(rows.length === 1 && rows[0][1].outputState.ObjectWrite, 'Transaction object output missing')
    const [digest, owner] = rows[0][1].outputState.ObjectWrite
    check(owner.Shared, 'Transaction output must remain shared')
    const change = rows[0][1], version = BigInt(effects.V2.lamportVersion), birth = BigInt(owner.Shared.initialSharedVersion)
    const created = change.idOperation.$kind === 'Created'
    check(version > 0n && birth > 0n && birth <= version, 'Invalid shared output version')
    if (created) check(change.inputState.$kind === 'NotExist' && birth === version, 'Invalid newly created shared output')
    else check(change.idOperation.$kind === 'None' && change.inputState.Exist
      && BigInt(change.inputState.Exist[0][0]) < version && BigInt(change.inputState.Exist[0][0]) >= birth
      && change.inputState.Exist[1].Shared?.initialSharedVersion === owner.Shared.initialSharedVersion,
    'Invalid existing shared object write')
    return { version, digest, birth, created }
  }
  check(effects.V1, 'Unsupported transaction effects')
  const rows = [...effects.V1.created, ...effects.V1.mutated].filter(([ref]) => ref.objectId === objectId)
  check(rows.length === 1 && rows[0][1].Shared, 'Transaction object output missing')
  const version = BigInt(rows[0][0].version), birth = BigInt(rows[0][1].Shared.initialSharedVersion)
  const created = effects.V1.created.some(([ref]) => ref.objectId === objectId)
  check(version > 0n && birth > 0n && (created ? birth === version : birth < version), 'Invalid V1 shared output version')
  return { version, digest: rows[0][0].digest, birth, created }
}

// Shared evidence plumbing for equipment receipts; these helpers neither infer
// a transaction's business outcome nor weaken its concrete graph validator.
