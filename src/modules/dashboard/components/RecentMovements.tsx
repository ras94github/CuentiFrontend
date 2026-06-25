import { Link } from 'react-router-dom'
import { useAuthStore } from '../../../store/authStore'
import type { BackendMovement } from '../../../api/dashboard'

interface Props {
  movements: BackendMovement[]
}

const TYPE_COLORS: Record<string, string> = {
  Expense: 'var(--danger)',
  Income: 'var(--accent)',
  Savings: '#6b5a9a',
  Settlement: 'var(--muted)',
}

const TYPE_LABELS: Record<string, string> = {
  Expense: 'Gasto',
  Income: 'Ingreso',
  Savings: 'Ahorro',
  Settlement: 'Liquidación',
}

function Avatar({ label, isMe }: { label: string; isMe: boolean }) {
  return (
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: '50%',
        background: isMe ? 'var(--accent)' : '#5a6b78',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        font: "600 11px 'Hanken Grotesk'",
        flexShrink: 0,
      }}
    >
      {label}
    </div>
  )
}

function fmtDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
}

export default function RecentMovements({ movements }: Props) {
  const { user } = useAuthStore()

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        boxShadow: 'var(--shadow)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '15px 16px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ font: "600 13.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>
          Últimos movimientos
        </div>
        <Link to="/movements" style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--accent-ink)', textDecoration: 'none' }}>
          Ver todos →
        </Link>
      </div>

      {movements.length === 0 ? (
        <div
          style={{
            padding: '32px 16px',
            textAlign: 'center',
            font: "400 13px 'Hanken Grotesk'",
            color: 'var(--muted)',
          }}
        >
          Aún no hay movimientos este mes.
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {movements.map((m, i) => {
            const isMe = m.authorId === user?.id
            const initials = isMe ? (user?.name?.charAt(0) ?? '?') : m.authorId.slice(0, 2).toUpperCase()
            const amountColor = TYPE_COLORS[m.type] ?? 'var(--muted)'
            const prefix = m.type === 'Expense' || m.type === 'Settlement' ? '−' : '+'

            return (
              <li
                key={m.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '12px 16px',
                  borderBottom: i < movements.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                <Avatar label={initials} isMe={isMe} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      font: "500 13px 'Hanken Grotesk'",
                      color: 'var(--ink)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {m.concept}
                  </div>
                  <div style={{ font: "400 11px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 1 }}>
                    {TYPE_LABELS[m.type]} · {fmtDate(m.date)}
                    {isMe && <span style={{ color: 'var(--accent-ink)', marginLeft: 4 }}>· Tú</span>}
                  </div>
                </div>

                <div
                  style={{
                    font: "600 13px 'JetBrains Mono'",
                    letterSpacing: '-0.01em',
                    color: amountColor,
                    flexShrink: 0,
                  }}
                >
                  {prefix}{m.amount.toLocaleString('es-ES', { minimumFractionDigits: 2 })} {m.currency}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
