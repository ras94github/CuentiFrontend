import { apiClient } from './client'

/** CategoryResponse — GET /groups/{id}/categories */
export interface Category {
  id: string
  name: string
  color?: string
  icon?: string
  archived: boolean
}

export interface CreateCategoryRequest {
  name: string
  color?: string
  icon?: string
}

export interface UpdateCategoryRequest {
  name?: string
  color?: string
  icon?: string
}

export const categoriesApi = {
  list: (groupId: string, includeArchived = false) =>
    apiClient
      .get<Category[]>(`/groups/${groupId}/categories`, { params: { includeArchived } })
      .then((r) => r.data),

  create: (groupId: string, data: CreateCategoryRequest) =>
    apiClient.post<Category>(`/groups/${groupId}/categories`, data).then((r) => r.data),

  update: (groupId: string, id: string, data: UpdateCategoryRequest) =>
    apiClient.put<Category>(`/groups/${groupId}/categories/${id}`, data).then((r) => r.data),

  archive: (groupId: string, id: string) =>
    apiClient.patch(`/groups/${groupId}/categories/${id}/archive`),
}
