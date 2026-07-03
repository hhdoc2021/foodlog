import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getNowDateInputValue, getNowTimeInputValue } from '@/lib/datetime'
import { insertWaterRecord } from './api'
import { waterRecordKeys } from './query-keys'

export function useCreateWaterRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (ml: number) =>
      insertWaterRecord({
        date: getNowDateInputValue(),
        time: getNowTimeInputValue(),
        ml,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: waterRecordKeys.byDate(getNowDateInputValue()),
      })
    },
  })
}
