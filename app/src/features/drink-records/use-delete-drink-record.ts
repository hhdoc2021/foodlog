import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteDrinkRecord } from './api'
import { drinkRecordKeys } from './query-keys'

export function useDeleteDrinkRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteDrinkRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: drinkRecordKeys.all,
        predicate: (query) => query.queryKey[1] !== 'by-id',
      })
    },
  })
}
