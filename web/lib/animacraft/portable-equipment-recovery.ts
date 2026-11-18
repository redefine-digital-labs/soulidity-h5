import { operationCheck, validateEquipmentOperationRecord, type EquipmentOperationRecord } from './equipment-operation'

const SCHEMA = 'soulidity.equipment-query.v1'
export const EQUIPMENT_RECOVERY_MAX_BYTES = 1024 * 1024

/** Export the bytes and validation context, without an authorization signature
 * or a local claim about whether the original operation was finalized. */
export function exportEquipmentRecovery(input: EquipmentOperationRecord): string {
  const r = validateEquipmentOperationRecord(input)
  const { soulId, stateId, owner, ownershipEpoch, equipmentId, revision, release, operation, bytes, digest, expirationEpoch } = r
  const record = { schema: 1, soulId, stateId, owner, ownershipEpoch, equipmentId, revision, release: { ...release, writesEnabled: false },
    operation, bytes, digest, expirationEpoch, source: r.source, provenanceBindingId: r.provenanceBindingId, updateSource: r.updateSource, custody: r.custody,
    phase: 'PREPARED', signature: null }
  const encoded = JSON.stringify({ schema: SCHEMA, record })
  operationCheck(new TextEncoder().encode(encoded).length <= EQUIPMENT_RECOVERY_MAX_BYTES, 'Equipment recovery file is too large')
  return encoded
}

export function parseEquipmentRecovery(encoded: string, scope: { soulId: string; stateId: string }): EquipmentOperationRecord {
  operationCheck(encoded.length <= EQUIPMENT_RECOVERY_MAX_BYTES && new TextEncoder().encode(encoded).length <= EQUIPMENT_RECOVERY_MAX_BYTES,
    'Equipment recovery file is too large')
  const packet: unknown = JSON.parse(encoded)
  operationCheck(packet && typeof packet === 'object' && Object.keys(packet).length === 2
    && 'schema' in packet && packet.schema === SCHEMA && 'record' in packet, 'Invalid equipment query file')
  const record = validateEquipmentOperationRecord(packet.record)
  operationCheck(record.phase === 'PREPARED' && record.signature === null && !record.release.writesEnabled,
    'Equipment query files cannot include a signature or write authorization')
  operationCheck(record.soulId === scope.soulId && record.stateId === scope.stateId, 'Equipment recovery file belongs to another Soul')
  return record
}
