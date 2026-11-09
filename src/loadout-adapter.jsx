import React, { createContext, useContext, useState } from 'react'
import { activeRequest, advance, phase } from './model'
import { RecoveryBackup } from './main'
import { useApp } from './ui'

export const LoadoutContext = createContext(null)
export function useNativeLoadouts({ snapshot }) {
  const app = useApp()
  const { soul, trackKeys } = useContext(LoadoutContext)
  const [unlockRevision, setUnlock] = useState(-1)
  const [view, setView] = useState(null)
  const [notice, setNotice] = useState('')
  const [historicalResult, setHistorical] = useState('')
  const key = 'loadouts/' + soul.id
  const pending = activeRequest(app.state,key)
  const connected = app.state.connected
  const manage = connected && app.state.role === soul.owner
  const unlocked = manage && unlockRevision === soul.libraryRevision
  const latest = app.state.requests.find(r => r.actor === app.state.role && r.key === key && r.status === 'complete')
  const content = l => ({
    capturedEquipmentRevision: String(l.revision), look: l.look, itemRefs: l.itemRefs, styles: l.styles || {}, tints: l.tints || {},
    slots: trackKeys.map(partKey => {
      const itemKey = l.look[partKey]
      if (!itemKey || itemKey === 'none') return null
      const itemRef = l.itemRefs?.[partKey]
      const isPack = itemKey.startsWith('PACK-')
      return { partKey,itemKey,styleKey:l.styles?.[partKey] || 'default',swatchKey:l.tints?.[partKey] || null,
        kind: itemRef ? app.state.items.find(i => i.id === itemRef)?.type === 'External Item' ? 'external-item' : 'base-item' : isPack ? 'pack-selection' : 'base-selection',
        sourceDefinitionId: isPack ? itemKey : soul.makerId, accessSubject: itemRef || soul.makerId }
    }),
  })
  const rows = soul.loadouts.map(l => ({ ...l, selectionCount: trackKeys.filter(key => l.look[key] && l.look[key] !== 'none').length, slotCount: trackKeys.length, content: content(l) }))
  const operation = (kind, title, payload) => app.request({ key, kind, title, payload: { ...payload, id: soul.id, name: payload.name || soul.name, epoch: soul.epoch, libraryRevision: soul.libraryRevision },
    phases: [phase('Review private storage cost',.02),phase('Approve private library update',.02,kind)] })
  const command = cmd => {
    const next = app.update(s => advance(s,pending.id,cmd))
    if (cmd === 'rebase') app.nav('/request/' + next.id)
    else setNotice(next.id + ' · ' + next.status)
  }
  const historical = app.state.requests.filter(r => connected && r.actor === app.state.role && r.key === key && r.payload.epoch !== soul.epoch)
  return {
    privacyKey: snapshot.soulId + '/' + soul.epoch + '/' + app.state.role,
    connected, canManage: manage, writesEnabled: manage, unlocked,
    index: unlocked ? { loadouts: rows } : null, selected: unlocked && rows.find(r => r.id === view), pending: !!pending,
    canSave: !!soul.equipment && soul.loadouts.length < 12, endEpoch: null, notice,
    unlock: () => { setUnlock(soul.libraryRevision); setNotice('Private loadouts unlocked for this demo wallet.') },
    refresh: () => { setUnlock(-1); setView(null); setNotice('Library refreshed. Unlock to view current references.') },
    save: name => operation('saveLoadout','Save current loadout',{ name, look: soul.equipment, itemRefs: soul.equippedItems, styles: soul.equippedStyles, tints: soul.equippedTints, revision: soul.revision }),
    rename: (rowId,name) => operation('renameLoadout','Rename loadout',{ rowId, name }),
    remove: rowId => operation('deleteLoadout','Delete loadout',{ rowId }),
    renew: () => operation('renewLoadouts','Renew private storage',{}),
    view: setView, query: () => command('query'), retry: () => app.nav('/request/' + pending.id),
    dismiss: () => command('archive'), rebase: () => command('rebase'),
    historicalScopes: historical.map(r => ({ ownershipEpoch: r.payload.epoch, requestId: r.id })).filter((r,i,rows) => rows.findIndex(x => x.ownershipEpoch === r.ownershipEpoch) === i),
    queryHistory: value => {
      const record = historical.find(r => r.id === value?.requestId || typeof value === 'string' && value.includes(r.id))
      if (!record) throw new Error('No previous ownership receipt matches this wallet.')
      setHistorical(record.id + ' · ' + record.receipts.map(r => r.ref).join(', '))
    },
    historicalResult, backup: <RecoveryBackup record={pending || latest}/>,
  }
}
