export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface FoodRecord {
  id: string
  user_id: string | null
  date: string
  time: string
  meal_type: MealType | null
  food_name: string
  memo: string | null
  image_url: string | null
  created_at: string
}

export interface FoodRecordInsert {
  date: string
  time: string
  meal_type: MealType | null
  food_name: string
  memo: string | null
  image_url: string | null
}
