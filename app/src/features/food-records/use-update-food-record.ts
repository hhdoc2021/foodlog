import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateFoodRecord, uploadFoodImage } from './api'
import { foodRecordKeys } from './query-keys'
import type { MealType } from './types'

export interface UpdateFoodRecordInput {
  id: string
  date: string
  time: string
  mealType: MealType | null
  foodName: string
  memo: string | null
  imageFile: File | null
  existingImageUrl: string | null
}

export function useUpdateFoodRecord() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: UpdateFoodRecordInput) => {
      const imageUrl = input.imageFile
        ? await uploadFoodImage(input.imageFile)
        : input.existingImageUrl

      return updateFoodRecord(input.id, {
        date: input.date,
        time: input.time,
        meal_type: input.mealType,
        food_name: input.foodName,
        memo: input.memo,
        image_url: imageUrl,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodRecordKeys.all })
    },
  })
}
