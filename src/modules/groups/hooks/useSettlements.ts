import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { settlementsApi } from '../../../api/settlements'
import type { CreateSettlementRequest } from '../../../api/settlements'

export function useSettlements(groupId: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ['settlements', groupId],
    queryFn: () => settlementsApi.get(groupId!),
    enabled: !!groupId && enabled,
  })
}

export function useCreateSettlement(groupId: string | undefined) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateSettlementRequest) => settlementsApi.create(groupId!, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['settlements', groupId] })
      qc.invalidateQueries({ queryKey: ['dashboard', groupId] })
      qc.invalidateQueries({ queryKey: ['movements', groupId] })
    },
  })
}
