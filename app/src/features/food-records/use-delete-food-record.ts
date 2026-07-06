import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteFoodRecord } from './api'
import { foodRecordKeys } from './query-keys'

export function useDeleteFoodRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteFoodRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: foodRecordKeys.all,
        predicate: (query) => query.queryKey[1] !== 'by-id',
      })
    },
  })
}
