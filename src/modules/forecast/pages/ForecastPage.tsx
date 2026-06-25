export default function ForecastPage() {
  return (
    <div>
      <div style={{ font: "700 22px 'Hanken Grotesk'", letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 20 }}>
        Predicción
      </div>
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '40px 20px',
          boxShadow: 'var(--shadow)',
          textAlign: 'center',
          font: "400 13px 'Hanken Grotesk'",
          color: 'var(--muted)',
        }}
      >
        Motor de previsión: ritmo actual + media histórica por categoría — próximamente.
      </div>
    </div>
  )
}
