export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

/** Paginación estándar `{ items, totalCount, page, pageSize }` (RFC del backend). */
export interface PaginatedResponse<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
  nextCursor?: string | null
}
