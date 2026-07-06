import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateDrinkRecord } from './api'
import { drinkRecordKeys } from './query-keys'
import type { DrinkCategory } from './types'

export interface UpdateDrinkRecordInput {
  id: string
  date: string
  time: string
  category: DrinkCategory | null
  drinkName: string
  amount: number | null
}

export function useUpdateDrinkRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateDrinkRecordInput) =>
      updateDrinkRecord(input.id, {
        date: input.date,
        time: input.time,
        category: input.category,
        drink_name: input.drinkName,
        amount: input.amount,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: drinkRecordKeys.all })
    },
  })
}
