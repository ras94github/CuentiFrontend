import { apiClient } from './client'

/** BalanceResponse — saldo por usuario (positivo = le deben). */
export interface Balance {
  userId: string
  balance: number
}

/** SettlementSuggestionResponse — transferencia sugerida. */
export interface SettlementSuggestion {
  fromUserId: string
  toUserId: string
  amount: number
}

/** SettlementsResponse — GET /groups/{id}/settlements */
export interface SettlementsResponse {
  balances: Balance[]
  suggestions: SettlementSuggestion[]
}

export interface CreateSettlementRequest {
  fromUserId: string
  toUserId: string
  amount: number
  date: string // "YYYY-MM-DD"
}

export const settlementsApi = {
  get: (groupId: string) =>
    apiClient.get<SettlementsResponse>(`/groups/${groupId}/settlements`).then((r) => r.data),

  create: (groupId: string, data: CreateSettlementRequest) =>
    apiClient.post(`/groups/${groupId}/settlements`, data).then((r) => r.data),
}
