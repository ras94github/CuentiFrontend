import { useMemo, useState } from 'react'
import { useGroupStore } from '../../../store/groupStore'
import { useAuthStore } from '../../../store/authStore'
import { useCategories } from '../../categories/hooks/useCategories'
import { useGroupMembers } from '../../groups/hooks/useGroups'
import { useMovements, useMovementMutations } from '../hooks/useMovements'
import MovementFormModal from '../components/MovementFormModal'
import EmptyState from '../../../shared/components/EmptyState'
import { cardStyle, h1Style, inputStyle, primaryBtn } from '../../../shared/components/ui'
import { MOVEMENT_TYPE_COLORS, MOVEMENT_TYPE_LABELS } from '../../../shared/labels'
import { fmtAmount, fmtLongDate, currencySymbol } from '../../../shared/utils/format'
import type { Movement, MovementType } from '../../../shared/types/movement'
import type { MovementsFilters } from '../../../api/movements'

const TYPE_FILTERS: { value: string; label: string }[] = [
  { value: '', label: 'Todos' },
  { value: 'Expense', label: 'Gastos' },
  { value: 'Income', label: 'Ingresos' },
  { value: 'Savings', label: 'Ahorro' },
  { value: 'Settlement', label: 'Liquidaciones' },
]

type Granularity = 'Day' | 'Week' | 'Month'

const GRANULARITIES: { value: Granularity; label: string }[] = [
  { value: 'Day', label: 'Día' },
  { value: 'Week', label: 'Semana' },
  { value: 'Month', label: 'Mes' },
]

/** Clave de bucket (ordenable) para una fecha "YYYY-MM-DD" según la granularidad. */
function bucketKey(date: string, g: Granularity): string {
  if (g === 'Month') return date.slice(0, 7) // YYYY-MM
  if (g === 'Week') {
    const d = new Date(date + 'T00:00:00')
    const day = (d.getDay() + 6) % 7 // lunes = 0
    d.setDate(d.getDate() - day)
    return d.toISOString().slice(0, 10)
  }
  return date
}

function bucketLabel(key: string, g: Granularity): string {
  if (g === 'Month') {
    const [y, m] = key.split('-')
    const label = new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
    return label.charAt(0).toUpperCase() + label.slice(1)
  }
  if (g === 'Week') return `Semana del ${fmtLongDate(key)}`
  return fmtLongDate(key)
}

function groupItems(items: Movement[], g: Granularity): [string, Movement[]][] {
  const map = new Map<string, Movement[]>()
  for (const m of items) {
    const key = bucketKey(m.date, g)
    const arr = map.get(key) ?? []
    arr.push(m)
    map.set(key, arr)
  }
  return [...map.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1))
}

export default function MovementsPage() {
  const { activeGroup } = useGroupStore()
  const { user } = useAuthStore()

  const [type, setType] = useState('')
  const [q, setQ] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [authorId, setAuthorId] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [granularity, setGranularity] = useState<Granularity>('Day')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Movement | null>(null)

  const filters: MovementsFilters = useMemo(
    () => ({
      type: type || undefined,
      q: q || undefined,
      categoryId: categoryId || undefined,
      authorId: authorId || undefined,
      from: from || undefined,
      to: to || undefined,
      pageSize: 100,
    }),
    [type, q, categoryId, authorId, from, to]
  )

  const { data, isLoading, error } = useMovements(activeGroup?.id, filters)
  const { data: categories } = useCategories(activeGroup?.id)
  const { data: members } = useGroupMembers(activeGroup?.id)
  const { remove } = useMovementMutations(activeGroup?.id)

  const sym = currencySymbol(activeGroup?.currency)
  const catName = (id?: string) => categories?.find((c) => c.id === id)?.name
  const catColor = (id?: string) => categories?.find((c) => c.id === id)?.color
  const authorName = (id: string) =>
    id === user?.id ? 'Tú' : members?.find((m) => m.userId === id)?.name ?? '—'

  if (!activeGroup) {
    return (
      <EmptyState
        title="Selecciona un grupo"
        description="Crea o elige un grupo para ver sus movimientos."
        actionLabel="Ir a Grupos"
        actionHref="/groups"
      />
    )
  }

  const grouped = groupItems(data?.items ?? [], granularity)
  const summary = data?.summary

  const openNew = () => {
    setEditing(null)
    setFormOpen(true)
  }
  const openEdit = (m: Movement) => {
    setEditing(m)
    setFormOpen(true)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={h1Style}>Movimientos</div>
        <button onClick={openNew} style={primaryBtn}>
          + Nuevo
        </button>
      </div>

      {/* Totales del periodo */}
      {summary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {[
            { label: 'Gastos', value: summary.totalExpense, color: 'var(--danger)' },
            { label: 'Ingresos', value: summary.totalIncome, color: 'var(--accent-ink)' },
            { label: 'Ahorro', value: summary.totalSavings, color: '#6b5a9a' },
          ].map((t) => (
            <div key={t.label} style={{ ...cardStyle, padding: '12px 14px' }}>
              <div style={{ font: "500 11.5px 'Hanken Grotesk'", color: 'var(--muted)' }}>{t.label}</div>
              <div style={{ font: "600 18px 'JetBrains Mono'", color: t.color, marginTop: 4 }}>
                {fmtAmount(t.value)} {sym}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Totales por categoría */}
      {summary && summary.byCategory.length > 0 && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {summary.byCategory.map((c) => (
            <div
              key={c.categoryId ?? 'none'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '6px 11px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                font: "500 12px 'Hanken Grotesk'",
                color: 'var(--ink-2)',
              }}
            >
              <span>{c.categoryName ?? 'Sin categoría'}</span>
              <span style={{ font: "600 12px 'JetBrains Mono'", color: 'var(--ink)' }}>
                {fmtAmount(c.total)} {sym}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Filtros */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar concepto…"
          style={{ ...inputStyle, flex: '1 1 180px', minWidth: 0 }}
        />
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ ...inputStyle, width: 'auto' }}>
          {TYPE_FILTERS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{ ...inputStyle, width: 'auto' }}
        >
          <option value="">Todas las categorías</option>
          {(categories ?? []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select value={authorId} onChange={(e) => setAuthorId(e.target.value)} style={{ ...inputStyle, width: 'auto' }}>
          <option value="">Cualquier autor</option>
          {(members ?? []).map((m) => (
            <option key={m.userId} value={m.userId}>
              {m.userId === user?.id ? 'Tú' : m.name}
            </option>
          ))}
        </select>
      </div>

      {/* Filtros de fecha + agrupación */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <label style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--muted)' }}>Desde</label>
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} style={{ ...inputStyle, width: 'auto' }} />
        <label style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--muted)' }}>Hasta</label>
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} style={{ ...inputStyle, width: 'auto' }} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {GRANULARITIES.map((g) => (
            <button
              key={g.value}
              onClick={() => setGranularity(g.value)}
              style={{
                padding: '7px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                font: "600 12px 'Hanken Grotesk'",
                border: `1px solid ${granularity === g.value ? 'var(--accent)' : 'var(--border)'}`,
                background: granularity === g.value ? 'var(--accent-soft)' : 'var(--surface)',
                color: granularity === g.value ? 'var(--accent-ink)' : 'var(--ink-2)',
              }}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Listado */}
      {error ? (
        <div style={{ ...cardStyle, padding: 20, color: 'var(--danger)', font: "400 13px 'Hanken Grotesk'" }}>
          Error al cargar los movimientos.
        </div>
      ) : isLoading ? (
        <div style={{ ...cardStyle, padding: '40px 20px', textAlign: 'center', font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)' }}>
          Cargando movimientos…
        </div>
      ) : grouped.length === 0 ? (
        <div style={{ ...cardStyle, padding: '40px 20px', textAlign: 'center' }}>
          <div style={{ font: "600 14px 'Hanken Grotesk'", color: 'var(--ink)', marginBottom: 6 }}>
            No hay movimientos
          </div>
          <div style={{ font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 16 }}>
            Registra el primero con el botón “Nuevo”.
          </div>
          <button onClick={openNew} style={primaryBtn}>
            Añadir movimiento
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {grouped.map(([key, items]) => (
            <div key={key}>
              <div style={{ font: "600 11.5px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 7, letterSpacing: '0.03em' }}>
                {bucketLabel(key, granularity)}
              </div>
              <div style={{ ...cardStyle, overflow: 'hidden' }}>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {items.map((m, i) => {
                    const t = m.type as MovementType
                    const prefix = t === 'Expense' || t === 'Settlement' ? '−' : '+'
                    return (
                      <li
                        key={m.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 11,
                          padding: '11px 14px',
                          borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none',
                        }}
                      >
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: catColor(m.categoryId) ?? MOVEMENT_TYPE_COLORS[t],
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ font: "500 13px 'Hanken Grotesk'", color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {m.concept}
                          </div>
                          <div style={{ font: "400 11px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 1 }}>
                            {catName(m.categoryId) ?? MOVEMENT_TYPE_LABELS[t]} · {authorName(m.authorId)}
                          </div>
                        </div>
                        <div style={{ font: "600 13px 'JetBrains Mono'", color: MOVEMENT_TYPE_COLORS[t], flexShrink: 0 }}>
                          {prefix}
                          {fmtAmount(m.amount)} {sym}
                        </div>
                        <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                          <button
                            onClick={() => openEdit(m)}
                            title="Editar"
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', padding: 4, fontSize: 13 }}
                          >
                            ✎
                          </button>
                          <button
                            onClick={() => { if (confirm('¿Eliminar este movimiento?')) remove.mutate(m.id) }}
                            title="Eliminar"
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', padding: 4, fontSize: 15 }}
                          >
                            ×
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      <MovementFormModal open={formOpen} onClose={() => setFormOpen(false)} group={activeGroup} editing={editing} />
    </div>
  )
}
