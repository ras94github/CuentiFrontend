import { apiClient } from './client'

// ─── Tipos que refleja el backend exactamente ────────────────────────────────

export type MovementType = 'Expense' | 'Income' | 'Savings' | 'Settlement'

export interface SplitResponse {
  userId: string
  allocatedAmount: number
  pct?: number
}

/** MovementResponse tal como devuelve el backend */
export interface BackendMovement {
  id: string
  groupId: string
  authorId: string
  type: MovementType
  amount: number
  currency: string
  date: string        // "YYYY-MM-DD" (DateOnly)
  categoryId?: string
  concept: string
  isSavings: boolean
  splits: SplitResponse[]
}

export interface AccumulatedPoint {
  date: string        // "YYYY-MM-DD"
  amount: number
  projected: boolean
}

export interface DashboardAlertInfo {
  categoryId?: string
  categoryName?: string
  alertType: string   // "EarlyWarning" | "LimitExceeded" | "ForecastExceeded"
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
  recentMovements: BackendMovement[]
}

// ─── API ─────────────────────────────────────────────────────────────────────

export const dashboardApi = {
  get: (groupId: string) =>
    apiClient.get<DashboardResponse>(`/groups/${groupId}/dashboard`).then((r) => r.data),
}
