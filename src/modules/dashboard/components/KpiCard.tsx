interface KpiCardProps {
  label: string
  value: string
  currency?: string
  sub?: string
  trend?: { value: string; positive: boolean }
  loading?: boolean
}

export default function KpiCard({ label, value, currency = '€', sub, trend, loading }: KpiCardProps) {
  const cardStyle: React.CSSProperties = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: '15px 16px',
    boxShadow: 'var(--shadow)',
  }

  if (loading) {
    return (
      <div style={cardStyle}>
        <div style={{ height: 12, background: 'var(--field)', borderRadius: 4, width: 100, marginBottom: 10 }} />
        <div style={{ height: 28, background: 'var(--field)', borderRadius: 4, width: 130 }} />
      </div>
    )
  }

  const [intPart, decPart] = value.split(',')

  return (
    <div style={cardStyle}>
      <div style={{ font: "500 12px 'Hanken Grotesk'", color: 'var(--muted)' }}>{label}</div>
      <div style={{ marginTop: 7, display: 'flex', alignItems: 'baseline', gap: 2 }}>
        <span style={{ font: "600 24px 'JetBrains Mono'", letterSpacing: '-0.02em', color: 'var(--ink)' }}>
          {intPart}
          {decPart !== undefined && (
            <span style={{ fontSize: 15, color: 'var(--muted)' }}>,{decPart}</span>
          )}
        </span>
        <span style={{ font: "500 14px 'JetBrains Mono'", color: 'var(--muted)', marginLeft: 3 }}>
          {currency}
        </span>
      </div>
      {trend && (
        <div
          style={{
            marginTop: 6,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            padding: '2px 7px',
            borderRadius: 5,
            font: "600 11px 'Hanken Grotesk'",
            background: trend.positive ? 'var(--accent-soft)' : 'var(--danger-soft)',
            color: trend.positive ? 'var(--accent-ink)' : 'var(--danger)',
          }}
        >
          {trend.positive ? '↑' : '↓'} {trend.value}
        </div>
      )}
      {sub && !trend && (
        <div style={{ marginTop: 6, font: "500 11px 'Hanken Grotesk'", color: 'var(--muted)' }}>
          {sub}
        </div>
      )}
    </div>
  )
}
