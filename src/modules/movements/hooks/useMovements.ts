import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { movementsApi } from '../../../api/movements'
import type { MovementsFilters } from '../../../api/movements'
import type { CreateMovementInput, UpdateMovementInput } from '../../../shared/types/movement'

export function useMovements(groupId: string | undefined, filters?: MovementsFilters) {
  return useQuery({
    queryKey: ['movements', groupId, filters],
    queryFn: () => movementsApi.list(groupId!, filters),
    enabled: !!groupId,
  })
}

/** Mutaciones de movimientos con invalidación de listado y dashboard. */
export function useMovementMutations(groupId: string | undefined) {
  const qc = useQueryClient()
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['movements', groupId] })
    qc.invalidateQueries({ queryKey: ['dashboard', groupId] })
    qc.invalidateQueries({ queryKey: ['settlements', groupId] })
  }

  const create = useMutation({
    mutationFn: (data: CreateMovementInput) => movementsApi.create(groupId!, data),
    onSuccess: invalidate,
  })

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMovementInput }) =>
      movementsApi.update(groupId!, id, data),
    onSuccess: invalidate,
  })

  const remove = useMutation({
    mutationFn: (id: string) => movementsApi.delete(groupId!, id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
