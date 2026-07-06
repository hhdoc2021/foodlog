import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteWaterRecord } from './api'
import { waterRecordKeys } from './query-keys'

export function useDeleteWaterRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteWaterRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: waterRecordKeys.all,
        predicate: (query) => query.queryKey[1] !== 'by-id',
      })
    },
  })
}
