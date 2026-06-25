import { apiClient } from './client'
import type { Movement } from '../shared/types/movement'

// Tipos canónicos de movimiento viven en shared/types/movement.ts.
// `BackendMovement` se mantiene como alias por compatibilidad con imports existentes.
export type { Movement } from '../shared/types/movement'
export type BackendMovement = Movement

export interface AccumulatedPoint {
  date: string // "YYYY-MM-DD"
  amount: number
  projected: boolean
}

export interface DashboardAlertInfo {
  categoryId?: string
  categoryName?: string
  alertType: string // "EarlyWarning" | "LimitExceeded" | "ForecastExceeded"
  spent: number
  limit: number
}

/** Respuesta exacta de GET /api/v1/groups/{id}/dashboard */
export interface DashboardResponse {
  spentThisMonth: number
  myContribution: number
  othersContribution: number
  netBalance?: number
  forecastNextMonth?: number
  accumulatedSeries: AccumulatedPoint[]
  activeAlerts: DashboardAlertInfo[]
  recentMovements: Movement[]
}

// ─── API ─────────────────────────────────────────────────────────────────────

export const dashboardApi = {
  get: (groupId: string) =>
    apiClient.get<DashboardResponse>(`/groups/${groupId}/dashboard`).then((r) => r.data),
}
