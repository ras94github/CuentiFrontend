import { useEffect, useState } from 'react'
import Modal from '../../../shared/components/Modal'
import { inputStyle, labelStyle, primaryBtn, secondaryBtn } from '../../../shared/components/ui'
import { MOVEMENT_TYPE_LABELS, SPLIT_RULE_LABELS } from '../../../shared/labels'
import type { Group } from '../../../shared/types/group'
import type { Movement, MovementType, SplitInput } from '../../../shared/types/movement'
import { useCategories } from '../../categories/hooks/useCategories'
import { useGroupMembers } from '../../groups/hooks/useGroups'
import { useMovementMutations } from '../hooks/useMovements'

const TYPES: MovementType[] = ['Expense', 'Income', 'Savings']

/** Unidad del peso de reparto según la regla del grupo. */
const WEIGHT_UNIT: Record<string, string> = {
  Percentage: '%',
  Fixed: '€',
  Variable: 'partes',
}

interface Props {
  open: boolean
  onClose: () => void
  group: Group
  /** Si se pasa, el modal edita ese movimiento; si no, crea uno nuevo. */
  editing?: Movement | null
}

const today = () => new Date().toISOString().slice(0, 10)

export default function MovementFormModal({ open, onClose, group, editing }: Props) {
  const { data: categories } = useCategories(group.id)
  const { data: members } = useGroupMembers(group.id)
  const { create, update } = useMovementMutations(group.id)

  const [type, setType] = useState<MovementType>('Expense')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today())
  const [concept, setConcept] = useState('')
  const [categoryId, setCategoryId] = useState<string>('')
  // Pesos de reparto por usuario (clave = userId), solo para reglas avanzadas.
  const [weights, setWeights] = useState<Record<string, string>>({})

  const advancedSplit = !editing && group.splitRule !== 'Equal'
  const weightUnit = WEIGHT_UNIT[group.splitRule] ?? ''

  // Sincroniza el formulario con el movimiento en edición (o lo resetea al crear).
  useEffect(() => {
    if (!open) return
    if (editing) {
      setType(editing.type === 'Settlement' ? 'Expense' : editing.type)
      setAmount(String(editing.amount))
      setDate(editing.date)
      setConcept(editing.concept)
      setCategoryId(editing.categoryId ?? '')
    } else {
      setType('Expense')
      setAmount('')
      setDate(today())
      setConcept('')
      setCategoryId('')
      setWeights({})
    }
  }, [open, editing])

  const pending = create.isPending || update.isPending
  const isError = create.isError || update.isError

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = parseFloat(amount.replace(',', '.'))
    if (!concept.trim() || isNaN(value) || value <= 0) return

    const base = {
      amount: value,
      date,
      concept: concept.trim(),
      categoryId: categoryId || undefined,
      isSavings: type === 'Savings',
    }

    if (editing) {
      update.mutate({ id: editing.id, data: base }, { onSuccess: onClose })
    } else {
      // Construye splits a partir de los pesos no vacíos; si no hay ninguno,
      // se omiten y el backend aplica la regla de reparto del grupo.
      let splits: SplitInput[] | undefined
      if (advancedSplit) {
        const entries = Object.entries(weights)
          .map(([userId, w]) => ({ userId, weight: parseFloat(w.replace(',', '.')) }))
          .filter((s) => !isNaN(s.weight) && s.weight > 0)
        if (entries.length > 0) splits = entries
      }
      create.mutate({ ...base, type, currency: group.currency, splits }, { onSuccess: onClose })
    }
  }

  return (
    <Modal open={open} title={editing ? 'Editar movimiento' : 'Nuevo movimiento'} onClose={onClose}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {!editing && (
          <div>
            <label style={labelStyle}>Tipo</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  style={{
                    flex: 1,
                    padding: '9px 0',
                    borderRadius: 9,
                    cursor: 'pointer',
                    font: "600 12.5px 'Hanken Grotesk'",
                    border: `1px solid ${type === t ? 'var(--accent)' : 'var(--border)'}`,
                    background: type === t ? 'var(--accent-soft)' : 'var(--surface)',
                    color: type === t ? 'var(--accent-ink)' : 'var(--ink-2)',
                  }}
                >
                  {MOVEMENT_TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Importe</label>
            <input
              autoFocus
              required
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
              style={inputStyle}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Fecha</label>
            <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} style={inputStyle} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Concepto</label>
          <input
            required
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="Mercadona, alquiler, gasolina…"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Categoría</label>
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} style={inputStyle}>
            <option value="">Sin categoría</option>
            {(categories ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {advancedSplit && (
          <div>
            <label style={labelStyle}>
              Reparto · {SPLIT_RULE_LABELS[group.splitRule]}
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {(members ?? []).map((m) => (
                <div key={m.userId} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ flex: 1, font: "500 12.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>
                    {m.name}
                  </span>
                  <input
                    value={weights[m.userId] ?? ''}
                    onChange={(e) => setWeights((w) => ({ ...w, [m.userId]: e.target.value }))}
                    placeholder="—"
                    inputMode="decimal"
                    style={{ ...inputStyle, width: 80, textAlign: 'right' }}
                  />
                  <span style={{ width: 42, font: "500 11.5px 'Hanken Grotesk'", color: 'var(--muted)' }}>
                    {weightUnit}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ font: "400 11px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 6 }}>
              Déjalo vacío para aplicar la regla del grupo automáticamente.
            </div>
          </div>
        )}

        {isError && (
          <div style={{ font: "400 12.5px 'Hanken Grotesk'", color: 'var(--danger)' }}>
            No se pudo guardar el movimiento. Revisa los datos e inténtalo de nuevo.
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
          <button type="button" onClick={onClose} style={secondaryBtn}>
            Cancelar
          </button>
          <button type="submit" disabled={pending} style={primaryBtn}>
            {pending ? 'Guardando…' : editing ? 'Guardar' : 'Añadir'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
