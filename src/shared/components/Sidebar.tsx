import { NavLink } from 'react-router-dom'
import { useGroupStore } from '../../store/groupStore'
import { useAuthStore } from '../../store/authStore'

const NAV_ITEMS = [
  {
    key: 'resumen',
    to: '/',
    label: 'Resumen',
    icon: (
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="2" width="5" height="5" rx="1" />
        <rect x="9" y="2" width="5" height="5" rx="1" />
        <rect x="2" y="9" width="5" height="5" rx="1" />
        <rect x="9" y="9" width="5" height="5" rx="1" />
      </svg>
    ),
  },
  {
    key: 'movimientos',
    to: '/movements',
    label: 'Movimientos',
    icon: (
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <line x1="3" y1="4" x2="13" y2="4" />
        <line x1="3" y1="8" x2="13" y2="8" />
        <line x1="3" y1="12" x2="13" y2="12" />
      </svg>
    ),
  },
  {
    key: 'prediccion',
    to: '/forecast',
    label: 'Predicción',
    icon: (
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polyline points="2,11 6,6 9,9 14,3" />
      </svg>
    ),
  },
  {
    key: 'grupos',
    to: '/groups',
    label: 'Grupos',
    icon: (
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="6" cy="6" r="2.4" />
        <circle cx="11" cy="7.5" r="2" />
        <path d="M2.5 13c.4-2 2-3 3.5-3s3.1 1 3.5 3" />
      </svg>
    ),
  },
  {
    key: 'ajustes',
    to: '/settings',
    label: 'Ajustes',
    icon: (
      <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="8" r="2.4" />
        <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" />
      </svg>
    ),
  },
]

const navBase: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '9px 11px',
  borderRadius: 9,
  fontSize: 13.5,
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background 0.12s, color 0.12s',
  textDecoration: 'none',
}

export default function Sidebar() {
  const { activeGroup } = useGroupStore()
  const { user, logout } = useAuthStore()

  return (
    <aside
      style={{
        width: 236,
        flex: '0 0 236px',
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 16px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '0 6px' }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 9,
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              border: '2.5px solid var(--on-accent)',
            }}
          />
        </div>
        <div style={{ font: "700 19px 'Hanken Grotesk'", letterSpacing: '-0.02em', color: 'var(--ink)' }}>
          Cuenti
        </div>
      </div>

      {/* Group selector */}
      <NavLink
        to="/groups"
        style={{
          marginTop: 20,
          padding: '11px 12px',
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          textDecoration: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'var(--accent-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              font: "700 11px 'Hanken Grotesk'",
              color: 'var(--accent-ink)',
              flexShrink: 0,
            }}
          >
            {activeGroup ? activeGroup.name.slice(0, 2).toUpperCase() : '—'}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                font: "600 13px 'Hanken Grotesk'",
                color: 'var(--ink)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {activeGroup ? activeGroup.name : 'Crear grupo'}
            </div>
            <div style={{ font: "500 11px 'Hanken Grotesk'", color: 'var(--muted)' }}>
              {activeGroup ? activeGroup.mode : 'Sin grupo activo'}
            </div>
          </div>
        </div>
        <div style={{ color: 'var(--faint)', fontSize: 11 }}>▾</div>
      </NavLink>

      {/* Nav */}
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
        {NAV_ITEMS.map(({ key, to, label, icon }) => (
          <NavLink
            key={key}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              ...navBase,
              background: isActive ? 'var(--accent-soft)' : 'transparent',
              color: isActive ? 'var(--accent-ink)' : 'var(--ink-2)',
            })}
          >
            {icon}
            <span>{label}</span>
          </NavLink>
        ))}
      </div>

      {/* Footer — user */}
      <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)' }}>
        <div style={{ font: "500 10.5px 'Hanken Grotesk'", color: 'var(--muted)', marginBottom: 9, letterSpacing: '0.05em' }}>
          CUENTA
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div
            style={{
              width: 29,
              height: 29,
              borderRadius: '50%',
              background: 'var(--accent)',
              color: 'var(--on-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              font: "600 11px 'Hanken Grotesk'",
              flexShrink: 0,
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase() ?? '?'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: "600 12.5px 'Hanken Grotesk'", color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name ?? 'Usuario'}
            </div>
            <div style={{ font: "400 11px 'Hanken Grotesk'", color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.email}
            </div>
          </div>
          <button
            onClick={logout}
            title="Cerrar sesión"
            style={{
              padding: '5px 6px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--faint)',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M10.5 5.5L13.5 8l-3 2.5M13.5 8H6M6 3H3.5A1 1 0 002.5 4v8a1 1 0 001 1H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}
