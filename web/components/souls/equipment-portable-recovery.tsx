'use client'

import { useCurrentAccount, useCurrentWallet } from '@mysten/dapp-kit'
import { Button } from '@/components/ui/button'
import { createNativeReceiveClient } from '@/lib/animacraft/native-receive'
import { queryOriginalEquipmentOperation } from '@/lib/animacraft/equipment-operation-query'
import type { EquipmentOperationRecord, EquipmentQueryResult } from '@/lib/animacraft/equipment-operation'
import { EQUIPMENT_RECOVERY_MAX_BYTES, exportEquipmentRecovery, parseEquipmentRecovery } from '@/lib/animacraft/portable-equipment-recovery'
import { useCommittedSession, useSessionState } from '@/lib/hooks/use-committed-session'

const descriptions: Record<EquipmentQueryResult, string> = {
  MISSING: 'Original digest unavailable on this node. Keep the file and check again.',
  PENDING: 'Original transaction found. Checkpoint confirmation is pending.',
  FAILED: 'The original transaction failed on chain.',
  SUCCEEDED: 'The original transaction succeeded. Refresh the wardrobe for its current state.',
}

export function EquipmentPortableRecovery({ soulId, stateId, record }: {
  soulId: string; stateId: string; record?: EquipmentOperationRecord | null
}) {
  const account = useCurrentAccount(), { currentWallet } = useCurrentWallet()
  const session = useCommittedSession(JSON.stringify([soulId, stateId]), account, null, currentWallet)
  const [selected, setSelected] = useSessionState<EquipmentOperationRecord | null>(session, null)
  const [status, setStatus] = useSessionState<EquipmentQueryResult | null>(session, null)
  const [error, setError] = useSessionState<string | null>(session, null)
  const [pending, setPending] = useSessionState(session, false)

  function download() {
    if (!session.matches() || !record || record.soulId !== soulId || record.stateId !== stateId) return
    setError(null)
    try {
      const url = URL.createObjectURL(new Blob([exportEquipmentRecovery(record)], { type: 'application/json' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `equipment-${record.digest}.json`
      try { document.body.appendChild(link); link.click() }
      finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000) }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Equipment recovery export unavailable.')
    }
  }

  async function load(file: File) {
    const lease = session.capture()
    if (!lease?.matches() || lease.isRunning()) return
    lease.setRunning(true)
    setPending(true); setSelected(null); setStatus(null); setError(null)
    try {
      if (file.size > EQUIPMENT_RECOVERY_MAX_BYTES) throw new Error('Equipment recovery file is too large')
      const value = parseEquipmentRecovery(await file.text(), { soulId, stateId })
      if (lease.matches()) setSelected(value)
    } catch (cause) {
      if (lease.matches()) setError(cause instanceof Error ? cause.message : 'Equipment recovery file could not be read.')
    } finally {
      lease.setRunning(false)
      if (lease.matches()) setPending(false)
    }
  }

  async function check() {
    const lease = session.capture()
    if (!selected || !lease?.matches() || lease.isRunning()) return
    const abort = new AbortController()
    lease.requests.add(abort)
    lease.setRunning(true)
    setPending(true); setStatus(null); setError(null)
    try {
      const signal = AbortSignal.any([abort.signal, AbortSignal.timeout(45000)])
      const result = await queryOriginalEquipmentOperation(createNativeReceiveClient(signal), selected, signal)
      if (lease.matches()) setStatus(result)
    } catch (cause) {
      if (lease.matches()) setError(cause instanceof Error ? cause.message : 'Original equipment result could not be verified.')
    } finally {
      lease.requests.delete(abort)
      abort.abort()
      lease.setRunning(false)
      if (lease.matches()) setPending(false)
    }
  }

  return <section aria-label="Portable equipment recovery" className="space-y-2 rounded-xl border border-[var(--border-soft)] p-3 text-sm">
    <h4 className="font-semibold">Portable equipment recovery</h4>
    <p className="text-xs text-muted">Recovery files can contain loadout choices. Import a file to check its original digest on chain.</p>
    <div className="flex flex-wrap items-center gap-2">
      {record && <Button variant="outline" size="sm" disabled={pending} onClick={download}>Export equipment query file</Button>}
      <label className="text-xs">Import equipment query file
        <input type="file" aria-label="Import equipment query file" className="ml-2" accept=".json,application/json" disabled={pending}
          onChange={event => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ''
            if (file) void load(file)
          }} />
      </label>
    </div>
    {selected && <div className="space-y-2">
      <p className="break-all font-mono text-xs">{selected.digest}</p>
      <Button variant="outline" size="sm" disabled={pending} onClick={() => void check()}>Check imported equipment transaction</Button>
    </div>}
    {pending && <p role="status" className="text-xs text-muted">Checking equipment recovery…</p>}
    {status && <p role="status" className="text-xs text-muted">{descriptions[status]}</p>}
    {error && <p role="alert" className="text-xs text-danger">{error}</p>}
  </section>
}
