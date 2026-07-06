import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateWaterRecord } from './api'
import { waterRecordKeys } from './query-keys'

export interface UpdateWaterRecordInput {
  id: string
  date: string
  time: string
  ml: number
}

export function useUpdateWaterRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateWaterRecordInput) =>
      updateWaterRecord(input.id, {
        date: input.date,
        time: input.time,
        ml: input.ml,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: waterRecordKeys.all })
    },
  })
}
