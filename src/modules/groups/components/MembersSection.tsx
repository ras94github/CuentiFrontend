import { useState } from 'react'
import { useAuthStore } from '../../../store/authStore'
import { inputStyle, primaryBtn, cardStyle } from '../../../shared/components/ui'
import { ROLE_LABELS } from '../../../shared/labels'
import type { Group, GroupRole } from '../../../shared/types/group'
import { useGroupMembers, useGroupInvitations, useMemberMutations } from '../hooks/useGroups'

const ROLES: GroupRole[] = ['Reader', 'Editor', 'Admin']

/** Editor write-only de cuota por miembro (el backend no devuelve el valor actual). */
function ShareInput({
  unit,
  onSave,
  pending,
}: {
  unit: '%' | '€'
  onSave: (value: number) => void
  pending: boolean
}) {
  const [value, setValue] = useState('')
  const commit = () => {
    const n = parseFloat(value.replace(',', '.'))
    if (!isNaN(n)) onSave(n)
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
        placeholder={unit}
        inputMode="decimal"
        disabled={pending}
        style={{
          width: 56,
          padding: '5px 7px',
          borderRadius: 7,
          border: '1px solid var(--border)',
          background: 'var(--field)',
          font: "500 12px 'JetBrains Mono'",
          color: 'var(--ink)',
          outline: 'none',
        }}
      />
      <span style={{ font: "500 11px 'Hanken Grotesk'", color: 'var(--muted)' }}>{unit}</span>
    </div>
  )
}

function Avatar({ name }: { name: string }) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'var(--accent)',
        color: 'var(--on-accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        font: "600 12px 'Hanken Grotesk'",
        flexShrink: 0,
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  )
}

export default function MembersSection({ group }: { group: Group }) {
  const { user } = useAuthStore()
  const isAdmin = group.myRole === 'Admin'
  const { data: members } = useGroupMembers(group.id)
  const { data: invitations } = useGroupInvitations(group.id)
  const { invite, updateMember, removeMember, cancelInvitation } = useMemberMutations(group.id)

  const [email, setEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<GroupRole>('Editor')
  const [copied, setCopied] = useState<string | null>(null)

  // Cuotas por miembro solo aplican a reglas con peso por persona.
  const shareUnit: '%' | '€' | null =
    group.splitRule === 'Percentage' ? '%' : group.splitRule === 'Fixed' ? '€' : null

  const pending = (invitations ?? []).filter((i) => i.status === 'Pending')

  const submitInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    invite.mutate(
      { email: email.trim(), role: inviteRole },
      { onSuccess: () => setEmail('') }
    )
  }

  const copyLink = (token: string) => {
    const url = `${window.location.origin}/invite/${token}`
    navigator.clipboard?.writeText(url)
    setCopied(token)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div style={{ ...cardStyle, overflow: 'hidden' }}>
      <div
        style={{
          padding: '15px 16px',
          borderBottom: '1px solid var(--border)',
          font: "600 13.5px 'Hanken Grotesk'",
          color: 'var(--ink)',
        }}
      >
        Miembros ({group.memberCount})
      </div>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {(members ?? []).map((m, i) => {
          const isMe = m.userId === user?.id
          return (
            <li
              key={m.userId}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                padding: '12px 16px',
                borderBottom: i < (members?.length ?? 0) - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <Avatar name={m.name} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: "500 13px 'Hanken Grotesk'", color: 'var(--ink)' }}>
                  {m.name}
                  {isMe && <span style={{ color: 'var(--accent-ink)', marginLeft: 5 }}>· Tú</span>}
                </div>
                <div
                  style={{
                    font: "400 11.5px 'Hanken Grotesk'",
                    color: 'var(--muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {m.email}
                </div>
              </div>

              {isAdmin && !isMe ? (
                <select
                  value={m.role}
                  onChange={(e) =>
                    updateMember.mutate({ userId: m.userId, data: { role: e.target.value as GroupRole } })
                  }
                  style={{ ...inputStyle, width: 'auto', padding: '6px 8px', font: "500 12px 'Hanken Grotesk'" }}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {ROLE_LABELS[r]}
                    </option>
                  ))}
                </select>
              ) : (
                <span style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--muted)' }}>
                  {ROLE_LABELS[m.role]}
                </span>
              )}

              {isAdmin && shareUnit && (
                <ShareInput
                  unit={shareUnit}
                  pending={updateMember.isPending}
                  onSave={(value) =>
                    updateMember.mutate({
                      userId: m.userId,
                      data: shareUnit === '%' ? { pctShare: value } : { fixedShare: value },
                    })
                  }
                />
              )}

              {isAdmin && !isMe && (
                <button
                  onClick={() => removeMember.mutate(m.userId)}
                  title="Eliminar miembro"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--faint)',
                    fontSize: 16,
                    padding: 2,
                  }}
                >
                  ×
                </button>
              )}
            </li>
          )
        })}
      </ul>

      {/* Invitaciones pendientes */}
      {pending.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '12px 16px' }}>
          <div style={{ font: "500 11px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 8, letterSpacing: '0.04em' }}>
            INVITACIONES PENDIENTES
          </div>
          {pending.map((inv) => (
            <div
              key={inv.id}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0' }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: "500 12.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>{inv.email}</div>
                <div style={{ font: "400 11px 'Hanken Grotesk'", color: 'var(--muted)' }}>
                  {ROLE_LABELS[inv.role]}
                </div>
              </div>
              <button
                onClick={() => copyLink(inv.token)}
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-ink)',
                  border: 'none',
                  borderRadius: 7,
                  padding: '5px 10px',
                  font: "600 11.5px 'Hanken Grotesk'",
                  cursor: 'pointer',
                }}
              >
                {copied === inv.token ? '¡Copiado!' : 'Copiar enlace'}
              </button>
              {isAdmin && (
                <button
                  onClick={() => cancelInvitation.mutate(inv.token)}
                  title="Cancelar invitación"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', fontSize: 16 }}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Invitar */}
      {isAdmin && (
        <form
          onSubmit={submitInvite}
          style={{ borderTop: '1px solid var(--border)', padding: '14px 16px', display: 'flex', gap: 8, alignItems: 'center' }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Invitar por email…"
            style={{ ...inputStyle, flex: 1 }}
          />
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as GroupRole)}
            style={{ ...inputStyle, width: 'auto', padding: '10px 8px' }}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r]}
              </option>
            ))}
          </select>
          <button type="submit" disabled={invite.isPending} style={primaryBtn}>
            {invite.isPending ? '…' : 'Invitar'}
          </button>
        </form>
      )}
    </div>
  )
}
