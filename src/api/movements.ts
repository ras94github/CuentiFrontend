import { apiClient } from './client'
import type {
  Movement,
  MovementListResponse,
  CreateMovementInput,
  UpdateMovementInput,
} from '../shared/types/movement'

export interface MovementsFilters {
  page?: number
  pageSize?: number
  from?: string
  to?: string
  authorId?: string
  categoryId?: string
  type?: string
  /** Texto libre — el backend lo recibe como `q`. */
  q?: string
  groupBy?: 'Day' | 'Week' | 'Month' | 'Quarter' | 'Year'
  cursor?: string
}

export const movementsApi = {
  list: (groupId: string, filters?: MovementsFilters) =>
    apiClient
      .get<MovementListResponse>(`/groups/${groupId}/movements`, { params: filters })
      .then((r) => r.data),

  get: (groupId: string, id: string) =>
    apiClient.get<Movement>(`/groups/${groupId}/movements/${id}`).then((r) => r.data),

  create: (groupId: string, data: CreateMovementInput) =>
    apiClient.post<Movement>(`/groups/${groupId}/movements`, data).then((r) => r.data),

  update: (groupId: string, id: string, data: UpdateMovementInput) =>
    apiClient.put<Movement>(`/groups/${groupId}/movements/${id}`, data).then((r) => r.data),

  delete: (groupId: string, id: string) =>
    apiClient.delete(`/groups/${groupId}/movements/${id}`),
}
