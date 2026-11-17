import React from 'react'
import { Layers } from 'lucide-react'
import { Art } from './ui'

export function EquipmentBoard({ slots, activeSlot, onSlot, avatar, actions, children }) {
  return <div className="equipment-board">
    <section className="equipment-slots stack" aria-label="Equipment slots">
      <h3>Equipment slots</h3>
      <div className="equipment-slot-list">
        {slots.map(slot => <button type="button" data-slot={slot.key} key={slot.key}
          aria-label={slot.name + ' slot'} aria-pressed={slot.key === activeSlot} onClick={() => onSlot(slot.key)}
          className="equipment-slot">
          <span className="equipment-thumb">{slot.art ? <Art src={slot.art} alt="" /> : <Layers size={20}/>}</span>
          <span><strong>{slot.name}</strong><small>{slot.itemName || 'Empty'}</small></span>
        </button>)}
      </div>
    </section>
    <div className="equipment-avatar stack">{avatar}{actions}</div>
    <section className="equipment-inventory stack" aria-label="Equipment inventory">{children}</section>
  </div>
}
