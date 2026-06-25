export type GroupMode = 'Reparto' | 'Hogar'
export type MemberRole = 'admin' | 'editor' | 'lector'

export interface Group {
  id: string
  name: string
  mode: GroupMode
  currency: string
  status: 'active' | 'archived'
  createdAt: string
}

export interface Member {
  userId: string
  name: string
  email: string
  avatarUrl?: string
  role: MemberRole
  fixedContribution?: number
  percentContribution?: number
}
