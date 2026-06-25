import { useEffect, useState } from 'react'
import Modal from '../../../shared/components/Modal'
import { inputStyle, labelStyle, primaryBtn, secondaryBtn, dangerBtn } from '../../../shared/components/ui'
import { SPLIT_RULE_LABELS } from '../../../shared/labels'
import type { Group, SplitRule } from '../../../shared/types/group'
import { useGroupMutations } from '../hooks/useGroups'

const SPLIT_RULES: SplitRule[] = ['Equal', 'Percentage', 'Fixed', 'Variable']

interface Props {
  open: boolean
  onClose: () => void
  group: Group
}

export default function EditGroupModal({ open, onClose, group }: Props) {
  const { update, remove } = useGroupMutations()
  const [name, setName] = useState(group.name)
  const [splitRule, setSplitRule] = useState<SplitRule>(group.splitRule)

  useEffect(() => {
    if (open) {
      setName(group.name)
      setSplitRule(group.splitRule)
    }
  }, [open, group])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    update.mutate(
      { groupId: group.id, data: { name: name.trim(), splitRule } },
      { onSuccess: onClose }
    )
  }

  const del = () => {
    if (confirm(`¿Archivar el grupo "${group.name}"? Dejará de aparecer en tu lista.`)) {
      remove.mutate(group.id, { onSuccess: onClose })
    }
  }

  return (
    <Modal open={open} title="Editar grupo" onClose={onClose}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Nombre</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        </div>

        <div>
          <label style={labelStyle}>Regla de reparto</label>
          <select value={splitRule} onChange={(e) => setSplitRule(e.target.value as SplitRule)} style={inputStyle}>
            {SPLIT_RULES.map((r) => (
              <option key={r} value={r}>
                {SPLIT_RULE_LABELS[r]}
              </option>
            ))}
          </select>
          <div style={{ font: "400 11.5px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 6 }}>
            El cambio solo afecta a los movimientos nuevos.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
          <button type="button" onClick={del} style={dangerBtn}>
            Archivar grupo
          </button>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={onClose} style={secondaryBtn}>
              Cancelar
            </button>
            <button type="submit" disabled={update.isPending} style={primaryBtn}>
              {update.isPending ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
