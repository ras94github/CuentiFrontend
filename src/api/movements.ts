import { apiClient } from './client'
import type { Movement } from '../shared/types/movement'
import type { PaginatedResponse } from '../shared/types/api'

export interface MovementsFilters {
  page?: number
  pageSize?: number
  from?: string
  to?: string
  authorId?: string
  categoryId?: string
  type?: string
  search?: string
}

export const movementsApi = {
  list: (groupId: string, filters?: MovementsFilters) =>
    apiClient
      .get<PaginatedResponse<Movement>>(`/groups/${groupId}/movements`, { params: filters })
      .then((r) => r.data),

  create: (groupId: string, data: Partial<Movement>) =>
    apiClient.post<Movement>(`/groups/${groupId}/movements`, data).then((r) => r.data),

  update: (id: string, data: Partial<Movement>) =>
    apiClient.put<Movement>(`/movements/${id}`, data).then((r) => r.data),

  delete: (id: string) => apiClient.delete(`/movements/${id}`),
}
