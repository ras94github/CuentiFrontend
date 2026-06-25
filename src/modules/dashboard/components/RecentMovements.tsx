import { Link } from 'react-router-dom'
import type { RecentMovement } from '../../../api/dashboard'

interface Props {
  movements: RecentMovement[]
  currency?: string
}

function Avatar({ name, url }: { name: string; url?: string }) {
  if (url)
    return (
      <img
        src={url}
        alt={name}
        style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
      />
    )
  const colors = ['#1f6f54', '#5a6b78', '#9a6b54', '#6b5a9a', '#546b9a']
  const bg = colors[name.charCodeAt(0) % colors.length]
  return (
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: '50%',
        background: bg,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        font: "600 11px 'Hanken Grotesk'",
        flexShrink: 0,
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  )
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
}

export default function RecentMovements({ movements, currency = '€' }: Props) {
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
        <Link
          to="/movements"
          style={{
            font: "500 12px 'Hanken Grotesk'",
            color: 'var(--accent-ink)',
            textDecoration: 'none',
          }}
        >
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
          {movements.map((m, i) => (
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
              <Avatar name={m.authorName} url={m.authorAvatarUrl} />

              {/* Category dot */}
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: m.categoryColor,
                  flexShrink: 0,
                }}
              />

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
                  {m.categoryName} · {fmtDate(m.date)} · {m.authorName}
                </div>
              </div>

              <div
                style={{
                  font: "600 13px 'JetBrains Mono'",
                  letterSpacing: '-0.01em',
                  color: m.type === 'gasto' ? 'var(--danger)' : 'var(--accent)',
                  flexShrink: 0,
                }}
              >
                {m.type === 'gasto' ? '−' : '+'}{m.amount.toLocaleString('es-ES', { minimumFractionDigits: 2 })} {currency}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
