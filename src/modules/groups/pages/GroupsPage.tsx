import { useState } from 'react'
import { useGroups } from '../hooks/useGroups'
import { useGroupStore } from '../../../store/groupStore'
import { MODE_LABELS, ROLE_LABELS, SPLIT_RULE_LABELS } from '../../../shared/labels'
import { cardStyle, h1Style, primaryBtn } from '../../../shared/components/ui'
import type { Group } from '../../../shared/types/group'
import CreateGroupModal from '../components/CreateGroupModal'
import EditGroupModal from '../components/EditGroupModal'
import MembersSection from '../components/MembersSection'
import SettlementsSection from '../components/SettlementsSection'

function GroupCard({ group, active, onSelect }: { group: Group; active: boolean; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      style={{
        ...cardStyle,
        textAlign: 'left',
        cursor: 'pointer',
        padding: '14px 15px',
        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: active ? 'var(--accent)' : 'var(--accent-soft)',
          color: active ? 'var(--on-accent)' : 'var(--accent-ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          font: "700 13px 'Hanken Grotesk'",
          flexShrink: 0,
        }}
      >
        {group.name.slice(0, 2).toUpperCase()}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: "600 14px 'Hanken Grotesk'", color: 'var(--ink)' }}>{group.name}</div>
        <div style={{ font: "400 11.5px 'Hanken Grotesk'", color: 'var(--muted)' }}>
          {MODE_LABELS[group.mode]} · {group.memberCount} {group.memberCount === 1 ? 'miembro' : 'miembros'}
        </div>
      </div>
      {active && (
        <span style={{ font: "600 11px 'Hanken Grotesk'", color: 'var(--accent-ink)' }}>Activo</span>
      )}
    </button>
  )
}

export default function GroupsPage() {
  const { data: groups, isLoading } = useGroups()
  const { activeGroup, setActiveGroup } = useGroupStore()
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState(false)

  // Usamos el grupo del listado (datos frescos) que coincide con el activo.
  const selected = groups?.find((g) => g.id === activeGroup?.id) ?? activeGroup

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={h1Style}>Grupos</div>
        <button onClick={() => setCreating(true)} style={primaryBtn}>
          + Nuevo grupo
        </button>
      </div>

      {isLoading ? (
        <div style={{ ...cardStyle, padding: '40px 20px', textAlign: 'center', font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)' }}>
          Cargando grupos…
        </div>
      ) : (groups ?? []).length === 0 ? (
        <div style={{ ...cardStyle, padding: '40px 20px', textAlign: 'center' }}>
          <div style={{ font: "600 15px 'Hanken Grotesk'", color: 'var(--ink)', marginBottom: 6 }}>
            Aún no tienes grupos
          </div>
          <div style={{ font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 18 }}>
            Crea tu primer grupo para empezar a registrar movimientos.
          </div>
          <button onClick={() => setCreating(true)} style={primaryBtn}>
            Crear mi primer grupo
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
          {groups!.map((g) => (
            <GroupCard
              key={g.id}
              group={g}
              active={g.id === activeGroup?.id}
              onSelect={() => setActiveGroup(g)}
            />
          ))}
        </div>
      )}

      {/* Detalle del grupo activo */}
      {selected && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
            <div style={{ font: "700 17px 'Hanken Grotesk'", color: 'var(--ink)' }}>{selected.name}</div>
            <div style={{ font: "400 12px 'Hanken Grotesk'", color: 'var(--muted)' }}>
              {MODE_LABELS[selected.mode]} · {SPLIT_RULE_LABELS[selected.splitRule]} · {ROLE_LABELS[selected.myRole]}
            </div>
            {selected.myRole === 'Admin' && (
              <button
                onClick={() => setEditing(true)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-ink)', font: "600 12.5px 'Hanken Grotesk'" }}
              >
                Editar
              </button>
            )}
          </div>

          <MembersSection group={selected} />

          {selected.mode === 'Reparto' && <SettlementsSection group={selected} />}
        </div>
      )}

      <CreateGroupModal open={creating} onClose={() => setCreating(false)} />
      {selected && <EditGroupModal open={editing} onClose={() => setEditing(false)} group={selected} />}
    </div>
  )
}
