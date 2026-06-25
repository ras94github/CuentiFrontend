import { useDashboard } from '../hooks/useDashboard'
import { useGroupStore } from '../../../store/groupStore'
import KpiCard from '../components/KpiCard'
import SpendingChart from '../components/SpendingChart'
import RecentMovements from '../components/RecentMovements'
import EmptyState from '../../../shared/components/EmptyState'

function fmt(amount: number) {
  // Devuelve "2.847,50" para que KpiCard lo separe en entero/decimal
  return amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const ALERT_TYPE_LABELS: Record<string, string> = {
  EarlyWarning: 'alerta temprana',
  LimitExceeded: 'límite superado',
  ForecastExceeded: 'previsión superada',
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
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 13 }}
      >
        <KpiCard
          label="Gastado este mes"
          value={isLoading ? '0,00' : fmt(data?.spentThisMonth ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        <KpiCard
          label="Aportado por ti"
          value={isLoading ? '0,00' : fmt(data?.myContribution ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        <KpiCard
          label="Aportado por otros"
          value={isLoading ? '0,00' : fmt(data?.othersContribution ?? 0)}
          currency={currency}
          loading={isLoading}
        />
        {activeGroup.mode === 'Reparto' && data?.netBalance !== undefined ? (
          <KpiCard
            label="Saldo neto"
            value={fmt(Math.abs(data.netBalance ?? 0))}
            currency={currency}
            sub={data.netBalance >= 0 ? 'A tu favor' : 'Debes al grupo'}
            loading={isLoading}
          />
        ) : (
          <KpiCard
            label="Previsión mes siguiente"
            value={isLoading ? '0,00' : fmt(data?.forecastNextMonth ?? 0)}
            currency={currency}
            sub="Estimación basada en ritmo actual"
            loading={isLoading}
          />
        )}
      </div>

      {/* Active alerts */}
      {data?.activeAlerts && data.activeAlerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.activeAlerts.map((alert, i) => {
            const pct = alert.limit > 0 ? Math.round((alert.spent / alert.limit) * 100) : 0
            const isExceeded = alert.alertType === 'LimitExceeded'
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: isExceeded ? 'var(--danger-soft)' : 'var(--warn-soft)',
                  border: `1px solid ${isExceeded ? '#e8c9c1' : '#e8d9c1'}`,
                  borderRadius: 10,
                  font: "500 12.5px 'Hanken Grotesk'",
                  color: isExceeded ? 'var(--danger)' : 'var(--warn)',
                }}
              >
                <span>{isExceeded ? '⚠' : '●'}</span>
                <span>
                  {alert.categoryName ?? 'Categoría'}: {pct}% del límite —{' '}
                  {ALERT_TYPE_LABELS[alert.alertType] ?? alert.alertType}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Spending chart */}
      {(isLoading || (data?.accumulatedSeries && data.accumulatedSeries.length > 0)) && (
        <SpendingChart data={data?.accumulatedSeries ?? []} currency={currency} />
      )}

      {/* Recent movements */}
      <RecentMovements movements={data?.recentMovements ?? []} />
    </div>
  )
}
