export type MovementType = 'gasto' | 'ingreso' | 'hucha' | 'liquidacion'

export interface Movement {
  id: string
  groupId: string
  authorId: string
  authorName: string
  authorAvatarUrl?: string
  type: MovementType
  amount: number
  currency: string
  date: string
  categoryId: string
  categoryName: string
  categoryColor: string
  concept: string
  isSaving: boolean
  receiptUrl?: string
  createdAt: string
  deletedAt?: string
}
