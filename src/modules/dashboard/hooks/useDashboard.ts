import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '../../../api/dashboard'
import { useGroupStore } from '../../../store/groupStore'

export function useDashboard() {
  const { activeGroup } = useGroupStore()

  return useQuery({
    queryKey: ['dashboard', activeGroup?.id],
    queryFn: () => dashboardApi.get(activeGroup!.id),
    enabled: !!activeGroup?.id,
    staleTime: 1000 * 60 * 5,
  })
}
