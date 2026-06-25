// Tipos canónicos de movimientos — reflejan los contratos del backend
// (propiedades camelCase, MovementType como string PascalCase).
export type MovementType = 'Expense' | 'Income' | 'Savings' | 'Settlement'

/** SplitResponse */
export interface Split {
  userId: string
  allocatedAmount: number
  pct?: number
}

/** MovementResponse — listado, dashboard y detalle */
export interface Movement {
  id: string
  groupId: string
  authorId: string
  type: MovementType
  amount: number
  currency: string
  date: string // "YYYY-MM-DD" (DateOnly)
  categoryId?: string
  concept: string
  isSavings: boolean
  splits: Split[]
}

export interface CategorySummaryItem {
  categoryId?: string
  categoryName?: string
  total: number
}

/** MovementSummary — cabecera del listado */
export interface MovementSummary {
  totalExpense: number
  totalIncome: number
  totalSavings: number
  byCategory: CategorySummaryItem[]
}

/** MovementListResponse — GET /groups/{id}/movements */
export interface MovementListResponse {
  items: Movement[]
  totalCount: number
  page: number
  pageSize: number
  summary: MovementSummary
  nextCursor?: string | null
}

// Alta / edición -------------------------------------------------------------

/** SplitInput — peso opcional por usuario (vacío = regla del grupo) */
export interface SplitInput {
  userId: string
  weight?: number
}

/** CreateMovementRequest */
export interface CreateMovementInput {
  type: MovementType
  amount: number
  currency?: string
  date: string
  concept: string
  categoryId?: string
  isSavings?: boolean
  splits?: SplitInput[]
}

/** UpdateMovementRequest (todos opcionales salvo el id de ruta) */
export interface UpdateMovementInput {
  amount?: number
  date?: string
  concept?: string
  categoryId?: string
  isSavings?: boolean
  splits?: SplitInput[]
}
