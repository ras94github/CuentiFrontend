import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { groupsApi } from '../../../api/groups'
import type {
  CreateGroupRequest,
  UpdateGroupRequest,
  UpdateMemberRequest,
} from '../../../api/groups'
import type { GroupRole } from '../../../shared/types/group'
import { useGroupStore } from '../../../store/groupStore'

export function useGroups() {
  return useQuery({
    queryKey: ['groups'],
    queryFn: groupsApi.list,
  })
}

export function useGroupMembers(groupId: string | undefined) {
  return useQuery({
    queryKey: ['group-members', groupId],
    queryFn: () => groupsApi.getMembers(groupId!),
    enabled: !!groupId,
  })
}

export function useGroupInvitations(groupId: string | undefined) {
  return useQuery({
    queryKey: ['group-invitations', groupId],
    queryFn: () => groupsApi.getInvitations(groupId!),
    enabled: !!groupId,
  })
}

/** Mutaciones de grupo con invalidación de la lista de grupos. */
export function useGroupMutations() {
  const qc = useQueryClient()
  const { activeGroup, setActiveGroup } = useGroupStore()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['groups'] })

  const create = useMutation({
    mutationFn: (data: CreateGroupRequest) => groupsApi.create(data),
    onSuccess: (group) => {
      invalidate()
      setActiveGroup(group) // el grupo recién creado pasa a ser el activo
    },
  })

  const update = useMutation({
    mutationFn: ({ groupId, data }: { groupId: string; data: UpdateGroupRequest }) =>
      groupsApi.update(groupId, data),
    onSuccess: (group) => {
      invalidate()
      if (activeGroup?.id === group.id) setActiveGroup(group)
    },
  })

  const remove = useMutation({
    mutationFn: (groupId: string) => groupsApi.remove(groupId),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}

/** Mutaciones de miembros / invitaciones para un grupo concreto. */
export function useMemberMutations(groupId: string | undefined) {
  const qc = useQueryClient()
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['group-members', groupId] })
    qc.invalidateQueries({ queryKey: ['group-invitations', groupId] })
    qc.invalidateQueries({ queryKey: ['groups'] })
  }

  const invite = useMutation({
    mutationFn: ({ email, role }: { email: string; role?: GroupRole }) =>
      groupsApi.invite(groupId!, email, role),
    onSuccess: invalidate,
  })

  const updateMember = useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: UpdateMemberRequest }) =>
      groupsApi.updateMember(groupId!, userId, data),
    onSuccess: invalidate,
  })

  const removeMember = useMutation({
    mutationFn: (userId: string) => groupsApi.removeMember(groupId!, userId),
    onSuccess: invalidate,
  })

  const cancelInvitation = useMutation({
    mutationFn: (token: string) => groupsApi.cancelInvitation(groupId!, token),
    onSuccess: invalidate,
  })

  return { invite, updateMember, removeMember, cancelInvitation }
}
