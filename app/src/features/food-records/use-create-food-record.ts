import { useMutation, useQueryClient } from '@tanstack/react-query'
import { insertFoodRecord, uploadFoodImage } from './api'
import { foodRecordKeys } from './query-keys'
import type { MealType } from './types'

export interface CreateFoodRecordInput {
  date: string
  time: string
  mealType: MealType | null
  foodName: string
  memo: string | null
  imageFile: File | null
}

export function useCreateFoodRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateFoodRecordInput) => {
      const imageUrl = input.imageFile
        ? await uploadFoodImage(input.imageFile)
        : null

      return insertFoodRecord({
        date: input.date,
        time: input.time,
        meal_type: input.mealType,
        food_name: input.foodName,
        memo: input.memo,
        image_url: imageUrl,
      })
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: foodRecordKeys.byDate(variables.date),
      })
    },
  })
}
