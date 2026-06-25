import { useState } from 'react'
import Modal from '../../../shared/components/Modal'
import { inputStyle, labelStyle, primaryBtn, secondaryBtn } from '../../../shared/components/ui'
import { MODE_LABELS, SPLIT_RULE_LABELS } from '../../../shared/labels'
import type { GroupMode, SplitRule } from '../../../shared/types/group'
import { useGroupMutations } from '../hooks/useGroups'

const MODES: GroupMode[] = ['Reparto', 'Hogar']
const SPLIT_RULES: SplitRule[] = ['Equal', 'Percentage', 'Fixed', 'Variable']
const CURRENCIES = ['EUR', 'USD', 'GBP']

export default function CreateGroupModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { create } = useGroupMutations()
  const [name, setName] = useState('')
  const [mode, setMode] = useState<GroupMode>('Hogar')
  const [currency, setCurrency] = useState('EUR')
  const [splitRule, setSplitRule] = useState<SplitRule>('Equal')

  const reset = () => {
    setName('')
    setMode('Hogar')
    setCurrency('EUR')
    setSplitRule('Equal')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    create.mutate(
      { name: name.trim(), mode, currency, splitRule },
      {
        onSuccess: () => {
          reset()
          onClose()
        },
      }
    )
  }

  return (
    <Modal open={open} title="Nuevo grupo" onClose={onClose}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Nombre</label>
          <input
            autoFocus
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Casa, Viaje a Roma, Piso…"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Modo</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  borderRadius: 9,
                  cursor: 'pointer',
                  font: "600 13px 'Hanken Grotesk'",
                  border: `1px solid ${mode === m ? 'var(--accent)' : 'var(--border)'}`,
                  background: mode === m ? 'var(--accent-soft)' : 'var(--surface)',
                  color: mode === m ? 'var(--accent-ink)' : 'var(--ink-2)',
                }}
              >
                {MODE_LABELS[m]}
              </button>
            ))}
          </div>
          <div style={{ font: "400 11.5px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 6 }}>
            {mode === 'Reparto'
              ? 'Para repartir gastos puntuales y saldar cuentas entre miembros.'
              : 'Para la economía familiar continua: presupuesto y previsión.'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Divisa</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={inputStyle}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1.4 }}>
            <label style={labelStyle}>Regla de reparto</label>
            <select
              value={splitRule}
              onChange={(e) => setSplitRule(e.target.value as SplitRule)}
              style={inputStyle}
            >
              {SPLIT_RULES.map((r) => (
                <option key={r} value={r}>
                  {SPLIT_RULE_LABELS[r]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {create.isError && (
          <div style={{ font: "400 12.5px 'Hanken Grotesk'", color: 'var(--danger)' }}>
            No se pudo crear el grupo. Inténtalo de nuevo.
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
          <button type="button" onClick={onClose} style={secondaryBtn}>
            Cancelar
          </button>
          <button type="submit" disabled={create.isPending} style={primaryBtn}>
            {create.isPending ? 'Creando…' : 'Crear grupo'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
