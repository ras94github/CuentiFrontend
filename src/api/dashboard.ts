import { apiClient } from './client'

export interface DashboardKpi {
  spentThisMonth: number
  contributedByYou: number
  contributedByOthers: number
  forecastThisMonth: number
  netBalance?: number
}

export interface SpendingPoint {
  date: string
  accumulated: number
  forecast?: number
}

export interface RecentMovement {
  id: string
  authorName: string
  authorAvatarUrl?: string
  categoryName: string
  categoryColor: string
  amount: number
  currency: string
  date: string
  concept: string
  type: string
}

export interface ActiveAlert {
  categoryName: string
  percentage: number
  type: 'early' | 'exceeded' | 'forecast'
}

export interface DashboardData {
  kpis: DashboardKpi
  spendingSeries: SpendingPoint[]
  recentMovements: RecentMovement[]
  activeAlerts: ActiveAlert[]
}

export const dashboardApi = {
  get: (groupId: string) =>
    apiClient.get<DashboardData>(`/groups/${groupId}/dashboard`).then((r) => r.data),
}
