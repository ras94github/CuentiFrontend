interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
}

export default function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 380,
        textAlign: 'center',
        padding: '0 24px',
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'var(--accent-soft)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 16 16" fill="none" stroke="var(--accent)" strokeWidth="1.4">
          <polyline points="2,11 6,6 9,9 14,3" />
          <circle cx="14" cy="3" r="1.5" fill="var(--accent)" stroke="none" />
        </svg>
      </div>

      <div style={{ font: "700 17px 'Hanken Grotesk'", color: 'var(--ink)', marginBottom: 8 }}>
        {title}
      </div>
      <div style={{ font: "400 13.5px 'Hanken Grotesk'", color: 'var(--muted)', maxWidth: 320, lineHeight: 1.5 }}>
        {description}
      </div>

      {actionLabel && actionHref && (
        <a
          href={actionHref}
          style={{
            marginTop: 24,
            padding: '10px 22px',
            background: 'var(--accent)',
            color: '#fff',
            borderRadius: 9,
            font: "600 13.5px 'Hanken Grotesk'",
            textDecoration: 'none',
            transition: 'background 0.12s',
          }}
        >
          {actionLabel}
        </a>
      )}
    </div>
  )
}
