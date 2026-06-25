import { apiClient } from './client'
import type { Group, Member } from '../shared/types/group'

export const groupsApi = {
  list: () => apiClient.get<Group[]>('/groups').then((r) => r.data),

  create: (data: { name: string; mode: string; currency?: string }) =>
    apiClient.post<Group>('/groups', data).then((r) => r.data),

  addMember: (groupId: string, email: string, role: string) =>
    apiClient.post<Member>(`/groups/${groupId}/members`, { email, role }).then((r) => r.data),

  getMembers: (groupId: string) =>
    apiClient.get<Member[]>(`/groups/${groupId}/members`).then((r) => r.data),
}
