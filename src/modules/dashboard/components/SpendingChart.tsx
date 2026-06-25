import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { SpendingPoint } from '../../../api/dashboard'

interface SpendingChartProps {
  data: SpendingPoint[]
  currency?: string
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}

function fmtAmount(v: number, currency: string) {
  return `${v.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`
}

export default function SpendingChart({ data, currency = '€' }: SpendingChartProps) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '18px 20px',
        boxShadow: 'var(--shadow)',
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <div style={{ font: "600 13.5px 'Hanken Grotesk'", color: 'var(--ink)' }}>
          Acumulado vs previsto por categoría
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8, font: "500 11px 'Hanken Grotesk'", color: 'var(--ink-2)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 12, height: 8, background: 'var(--accent)', borderRadius: 2, display: 'inline-block' }} />
            Gastado
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 2, height: 12, background: 'var(--muted)', display: 'inline-block' }} />
            Previsto fin de mes
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="gradAccum" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1f6f54" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#1f6f54" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#98a09b" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#98a09b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9eceb" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={fmtDate}
            tick={{ fontSize: 11, fill: '#98a09b', fontFamily: 'Hanken Grotesk' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#98a09b', fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${v} ${currency}`}
            width={68}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 9,
              boxShadow: 'var(--shadow)',
              fontFamily: 'Hanken Grotesk',
              fontSize: 12,
            }}
            formatter={(value, name) => [
              fmtAmount(Number(value), currency),
              name === 'accumulated' ? 'Gastado' : 'Previsión',
            ]}
            labelFormatter={(l) => fmtDate(String(l))}
          />
          <Area
            type="monotone"
            dataKey="accumulated"
            name="accumulated"
            stroke="#1f6f54"
            strokeWidth={2}
            fill="url(#gradAccum)"
            dot={false}
            activeDot={{ r: 4, fill: '#1f6f54', strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="forecast"
            name="forecast"
            stroke="#b6bdb8"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            fill="url(#gradForecast)"
            dot={false}
            activeDot={{ r: 3, fill: '#98a09b', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
