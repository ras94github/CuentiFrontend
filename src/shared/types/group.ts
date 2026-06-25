// Enums del backend serializados como string PascalCase (JsonStringEnumConverter)
export type GroupMode = 'Reparto' | 'Hogar'
export type SplitRule = 'Equal' | 'Percentage' | 'Fixed' | 'Variable'
export type GroupRole = 'Reader' | 'Editor' | 'Admin'
export type GroupStatus = 'Active' | 'Archived'
export type InvitationStatus = 'Pending' | 'Accepted' | 'Cancelled'

/** GroupResponse — GET/POST /groups, GET /groups/{id} */
export interface Group {
  id: string
  name: string
  mode: GroupMode
  currency: string
  splitRule: SplitRule
  status: GroupStatus
  myRole: GroupRole
  memberCount: number
  createdAt: string
}

/** MemberResponse — GET /groups/{id}/members */
export interface Member {
  userId: string
  name: string
  email: string
  role: GroupRole
  joinedAt: string
}

/** InvitationResponse — GET /groups/{id}/invitations */
export interface Invitation {
  id: string
  email: string
  role: GroupRole
  token: string
  status: InvitationStatus
  expiresAt: string
}
