import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoriesApi } from '../../../api/categories'
import type { CreateCategoryRequest, UpdateCategoryRequest } from '../../../api/categories'

export function useCategories(groupId: string | undefined, includeArchived = false) {
  return useQuery({
    queryKey: ['categories', groupId, includeArchived],
    queryFn: () => categoriesApi.list(groupId!, includeArchived),
    enabled: !!groupId,
  })
}

/** Mutaciones de categorías con invalidación del listado del grupo. */
export function useCategoryMutations(groupId: string | undefined) {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['categories', groupId] })

  const create = useMutation({
    mutationFn: (data: CreateCategoryRequest) => categoriesApi.create(groupId!, data),
    onSuccess: invalidate,
  })

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategoryRequest }) =>
      categoriesApi.update(groupId!, id, data),
    onSuccess: invalidate,
  })

  const archive = useMutation({
    mutationFn: (id: string) => categoriesApi.archive(groupId!, id),
    onSuccess: invalidate,
  })

  return { create, update, archive }
}
