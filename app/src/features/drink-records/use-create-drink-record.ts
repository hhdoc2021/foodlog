import { useMutation, useQueryClient } from '@tanstack/react-query'
import { insertDrinkRecord } from './api'
import { drinkRecordKeys } from './query-keys'
import type { DrinkCategory } from './types'

export interface CreateDrinkRecordInput {
  date: string
  time: string
  category: DrinkCategory | null
  drinkName: string
  amount: number | null
}

export function useCreateDrinkRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateDrinkRecordInput) =>
      insertDrinkRecord({
        date: input.date,
        time: input.time,
        category: input.category,
        drink_name: input.drinkName,
        amount: input.amount,
      }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: drinkRecordKeys.byDate(variables.date),
      })
    },
  })
}
