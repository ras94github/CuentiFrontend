import { useState } from 'react'
import { cardStyle, inputStyle, primaryBtn } from '../../../shared/components/ui'
import type { Group } from '../../../shared/types/group'
import type { Category } from '../../../api/categories'
import { useCategories, useCategoryMutations } from '../hooks/useCategories'

const PALETTE = ['#4E79A7', '#59A14F', '#E15759', '#F28E2B', '#B07AA1', '#76B7B2', '#EDC948', '#BAB0AC']

function Swatches({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {PALETTE.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-label={c}
          style={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: c,
            cursor: 'pointer',
            border: value === c ? '2px solid var(--ink)' : '2px solid transparent',
          }}
        />
      ))}
    </div>
  )
}

function CategoryRow({ group, cat }: { group: Group; cat: Category }) {
  const { update, archive } = useCategoryMutations(group.id)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(cat.name)
  const [color, setColor] = useState(cat.color ?? PALETTE[0])

  const save = () => {
    if (!name.trim()) return
    update.mutate({ id: cat.id, data: { name: name.trim(), color } }, { onSuccess: () => setEditing(false) })
  }

  if (editing) {
    return (
      <li style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        <Swatches value={color} onChange={setColor} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={() => setEditing(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', font: "600 12.5px 'Hanken Grotesk'" }}>
            Cancelar
          </button>
          <button onClick={save} disabled={update.isPending} style={{ ...primaryBtn, padding: '7px 14px' }}>
            Guardar
          </button>
        </div>
      </li>
    )
  }

  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 14px', borderBottom: '1px solid var(--border)', opacity: cat.archived ? 0.5 : 1 }}>
      <div style={{ width: 12, height: 12, borderRadius: '50%', background: cat.color ?? 'var(--muted)', flexShrink: 0 }} />
      <span style={{ flex: 1, font: "500 13px 'Hanken Grotesk'", color: 'var(--ink)' }}>
        {cat.name}
        {cat.archived && <span style={{ color: 'var(--muted)', marginLeft: 6, fontSize: 11 }}>· archivada</span>}
      </span>
      {!cat.archived && (
        <>
          <button onClick={() => setEditing(true)} title="Editar" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', padding: 4, fontSize: 13 }}>
            ✎
          </button>
          <button
            onClick={() => { if (confirm(`¿Archivar la categoría "${cat.name}"?`)) archive.mutate(cat.id) }}
            title="Archivar"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', padding: 4, fontSize: 13 }}
          >
            🗄
          </button>
        </>
      )}
    </li>
  )
}

export default function CategoriesSection({ group }: { group: Group }) {
  const [showArchived, setShowArchived] = useState(false)
  const { data: categories } = useCategories(group.id, showArchived)
  const { create } = useCategoryMutations(group.id)
  const [name, setName] = useState('')
  const [color, setColor] = useState(PALETTE[0])

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    create.mutate({ name: name.trim(), color }, { onSuccess: () => setName('') })
  }

  return (
    <div style={{ ...cardStyle, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ font: "600 13.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>Categorías</div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, font: "500 12px 'Hanken Grotesk'", color: 'var(--muted)', cursor: 'pointer' }}>
          <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />
          Ver archivadas
        </label>
      </div>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {(categories ?? []).map((c) => (
          <CategoryRow key={c.id} group={group} cat={c} />
        ))}
      </ul>

      <form onSubmit={add} style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nueva categoría…" style={{ ...inputStyle, flex: 1 }} />
          <button type="submit" disabled={create.isPending} style={primaryBtn}>
            Añadir
          </button>
        </div>
        <Swatches value={color} onChange={setColor} />
      </form>
    </div>
  )
}
