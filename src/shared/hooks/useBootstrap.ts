import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { authApi } from '../../api/auth'
import { groupsApi } from '../../api/groups'
import { useAuthStore } from '../../store/authStore'
import { useGroupStore } from '../../store/groupStore'

/**
 * Arranque de sesión: con un token presente, refresca el perfil y la lista de grupos,
 * y garantiza que haya un grupo activo válido (el primero si no hay ninguno o el
 * persistido ya no existe).
 */
export function useBootstrap() {
  const { accessToken, user, setUser } = useAuthStore()
  const { activeGroup, setActiveGroup, clearActiveGroup } = useGroupStore()

  // Perfil: solo si hay token y aún no lo tenemos en memoria.
  const profileQuery = useQuery({
    queryKey: ['me'],
    queryFn: authApi.me,
    enabled: !!accessToken && !user,
    staleTime: 1000 * 60 * 10,
  })

  useEffect(() => {
    if (profileQuery.data) setUser(profileQuery.data)
  }, [profileQuery.data, setUser])

  // Grupos: necesarios para fijar el grupo activo.
  const groupsQuery = useQuery({
    queryKey: ['groups'],
    queryFn: groupsApi.list,
    enabled: !!accessToken,
  })

  useEffect(() => {
    const groups = groupsQuery.data
    if (!groups) return
    if (groups.length === 0) {
      clearActiveGroup()
      return
    }
    const stillExists = activeGroup && groups.some((g) => g.id === activeGroup.id)
    if (!stillExists) {
      setActiveGroup(groups[0])
    }
  }, [groupsQuery.data, activeGroup, setActiveGroup, clearActiveGroup])

  return {
    isLoading: profileQuery.isLoading || groupsQuery.isLoading,
    groups: groupsQuery.data ?? [],
  }
}
