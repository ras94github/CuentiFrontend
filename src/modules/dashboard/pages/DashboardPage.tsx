import { useDashboard } from '../hooks/useDashboard'
import { useGroupStore } from '../../../store/groupStore'
import KpiCard from '../components/KpiCard'
import SpendingChart from '../components/SpendingChart'
import RecentMovements from '../components/RecentMovements'
import EmptyState from '../../../shared/components/EmptyState'

function fmt(amount: number) {
  const str = amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return str.replace('.', ' ') // thin-space thousands separator look
}

export default function DashboardPage() {
  const { activeGroup } = useGroupStore()
  const { data, isLoading, error } = useDashboard()

  if (!activeGroup) {
    return (
      <EmptyState
        title="Aún no hay datos"
        description="Crea tu primer grupo para empezar a gestionar las finanzas."
        actionLabel="Crear mi primer grupo"
        actionHref="/groups"
      />
    )
  }

  if (error) {
    return (
      <div
        style={{
          padding: '20px 16px',
          background: 'var(--danger-soft)',
          border: '1px solid #e8c9c1',
          borderRadius: 12,
          font: "400 13px 'Hanken Grotesk'",
          color: 'var(--danger)',
        }}
      >
        Error al cargar el dashboard. Inténtalo de nuevo.
      </div>
    )
  }

  const kpis = data?.kpis
  const currency = activeGroup.currency ?? '€'
  const now = new Date()
  const monthLabel = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div>
        <div style={{ font: "700 22px 'Hanken Grotesk'", letterSpacing: '-0.02em', color: 'var(--ink)' }}>
          Resumen
        </div>
        <div style={{ font: "400 13px 'Hanken Grotesk'", color: 'var(--muted)', marginTop: 3 }}>
          {activeGroup.name} · {monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)}
        </div>
      </div>

      {/* KPI grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 13,
        }}
      >
        <KpiCard
          label="Gastado este mes"
          value={isLoading ? '—' : fmt(kpis?.spentThisMonth ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        <KpiCard
          label="Aportado por ti"
          value={isLoading ? '—' : fmt(kpis?.contributedByYou ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        <KpiCard
          label="Aportado por otros"
          value={isLoading ? '—' : fmt(kpis?.contributedByOthers ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        <KpiCard
          label="Previsión del mes"
          value={isLoading ? '—' : fmt(kpis?.forecastThisMonth ?? 0)}
          currency={currency}
          sub="Estimación hasta fin de mes"
          loading={isLoading}
        />
      </div>

      {/* Alerts */}
      {data?.activeAlerts && data.activeAlerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.activeAlerts.map((alert, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 14px',
                background: alert.type === 'exceeded' ? 'var(--danger-soft)' : 'var(--warn-soft)',
                border: `1px solid ${alert.type === 'exceeded' ? '#e8c9c1' : '#e8d9c1'}`,
                borderRadius: 10,
                font: "500 12.5px 'Hanken Grotesk'",
                color: alert.type === 'exceeded' ? 'var(--danger)' : 'var(--warn)',
              }}
            >
              <span>{alert.type === 'exceeded' ? '⚠' : '●'}</span>
              <span>
                {alert.categoryName}: {alert.percentage}% del presupuesto
                {alert.type === 'exceeded' ? ' superado' : alert.type === 'early' ? ' alcanzado' : ' previsto'}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Chart */}
      {(isLoading || (data?.spendingSeries && data.spendingSeries.length > 0)) && (
        <SpendingChart data={data?.spendingSeries ?? []} currency={currency} />
      )}

      {/* Recent movements */}
      <RecentMovements movements={data?.recentMovements ?? []} currency={currency} />
    </div>
  )
}
