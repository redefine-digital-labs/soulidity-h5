import { bcs } from '@mysten/sui/bcs'
import type { SuiGrpcClient } from '@mysten/sui/grpc'
import { toBase64 } from '@mysten/sui/utils'
import { profileReadStep } from '@soulidity/sdk'
import { MAINNET_GENESIS_DIGEST } from './mainnet-chain'
import { operationCheck, validateEquipmentOperationRecord, type EquipmentOperationRecord, type EquipmentQueryResult } from './equipment-operation'
import { verifyEquipmentResult } from './equipment-loadout-result'
import { needsEquipmentResult } from './equipment-single-result'

/** Reads the original immutable transaction only. No wallet or writable release
 * is required, and a lookup miss is never proof of failure. */
export async function queryOriginalEquipmentOperation(client: SuiGrpcClient, input: EquipmentOperationRecord,
  signal: AbortSignal = AbortSignal.timeout(45000)): Promise<EquipmentQueryResult> {
  signal.throwIfAborted()
  const record = validateEquipmentOperationRecord(structuredClone(input))
  const { response: { chainId } } = await profileReadStep(signal, () => client.ledgerService.getServiceInfo({}, { abort: signal }))
  operationCheck(chainId === MAINNET_GENESIS_DIGEST, 'Mainnet equipment RPC required')
  let response
  try {
    response = (await profileReadStep(signal, () => client.ledgerService.getTransaction({ digest: record.digest, readMask: { paths: [
      'digest', 'transaction.digest', 'transaction.bcs', 'effects.bcs', 'effects.transaction_digest', 'effects.status', 'checkpoint',
    ] } }, { abort: signal }))).response
  } catch (error) {
    signal.throwIfAborted()
    if (error && typeof error === 'object' && 'code' in error && error.code === 'NOT_FOUND') return 'MISSING'
    throw error
  }
  const value = response.transaction
  operationCheck(value?.digest === record.digest && value.transaction?.digest === record.digest
    && value.transaction.bcs?.value && toBase64(value.transaction.bcs.value) === record.bytes
    && value.effects?.transactionDigest === record.digest && value.effects.bcs?.value,
  'Equipment transaction evidence mismatch')
  const bytes = value.effects.bcs.value
  operationCheck(bytes.length > 0 && bytes.length <= 512 * 1024, 'Equipment result effects exceed read budget')
  const decoded = bcs.TransactionEffects.parse(bytes)
  operationCheck(toBase64(bcs.TransactionEffects.serialize(decoded).toBytes()) === toBase64(bytes), 'Noncanonical equipment effects')
  const effects = decoded.V2 ?? decoded.V1
  operationCheck(effects?.transactionDigest === record.digest && ['Success', 'Failure'].includes(effects.status.$kind)
    && value.effects.status?.success === (effects.status.$kind === 'Success'), 'Equipment transaction status mismatch')
  if (value.checkpoint === undefined) return 'PENDING'
  operationCheck(value.checkpoint >= 0n, 'Invalid equipment checkpoint')
  if (effects.status.$kind === 'Failure') return 'FAILED'
  if (needsEquipmentResult(record.operation)) {
    operationCheck(BigInt(effects.executedEpoch) <= BigInt(record.expirationEpoch), 'Equipment result executed after expiration')
    await profileReadStep(signal, () => verifyEquipmentResult(client, record, decoded))
  }
  return 'SUCCEEDED'
}
