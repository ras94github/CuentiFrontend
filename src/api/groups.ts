import { apiClient } from './client'
import type { Group, Member, Invitation, GroupMode, SplitRule, GroupRole } from '../shared/types/group'

export interface CreateGroupRequest {
  name: string
  mode: GroupMode
  currency?: string
  splitRule?: SplitRule
}

export interface UpdateGroupRequest {
  name?: string
  mode?: GroupMode
  splitRule?: SplitRule
}

export interface UpdateMemberRequest {
  role?: GroupRole
  fixedShare?: number
  pctShare?: number
}

export const groupsApi = {
  list: () => apiClient.get<Group[]>('/groups').then((r) => r.data),

  get: (groupId: string) => apiClient.get<Group>(`/groups/${groupId}`).then((r) => r.data),

  create: (data: CreateGroupRequest) =>
    apiClient.post<Group>('/groups', data).then((r) => r.data),

  update: (groupId: string, data: UpdateGroupRequest) =>
    apiClient.put<Group>(`/groups/${groupId}`, data).then((r) => r.data),

  remove: (groupId: string) => apiClient.delete(`/groups/${groupId}`),

  // ── Miembros ──────────────────────────────────────────────────────────────
  getMembers: (groupId: string) =>
    apiClient.get<Member[]>(`/groups/${groupId}/members`).then((r) => r.data),

  invite: (groupId: string, email: string, role?: GroupRole) =>
    apiClient
      .post<Invitation>(`/groups/${groupId}/members`, { email, role })
      .then((r) => r.data),

  updateMemberRole: (groupId: string, userId: string, role: GroupRole) =>
    apiClient
      .put<Member>(`/groups/${groupId}/members/${userId}`, { role })
      .then((r) => r.data),

  /** Actualiza rol y/o cuotas (fija/porcentaje) de un miembro. */
  updateMember: (groupId: string, userId: string, data: UpdateMemberRequest) =>
    apiClient
      .patch<Member>(`/groups/${groupId}/members/${userId}`, data)
      .then((r) => r.data),

  removeMember: (groupId: string, userId: string) =>
    apiClient.delete(`/groups/${groupId}/members/${userId}`),

  // ── Invitaciones ────────────────────────────────────────────────────────────
  getInvitations: (groupId: string) =>
    apiClient.get<Invitation[]>(`/groups/${groupId}/invitations`).then((r) => r.data),

  cancelInvitation: (groupId: string, token: string) =>
    apiClient.delete(`/groups/${groupId}/invitations/${token}`),

  acceptInvitation: (token: string) =>
    apiClient.post<Group>(`/invitations/${token}/accept`).then((r) => r.data),
}
