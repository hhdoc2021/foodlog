export type DrinkCategory =
  | 'coffee'
  | 'tea'
  | 'soda'
  | 'juice'
  | 'beer'
  | 'soju'
  | 'wine'
  | 'whiskey'
  | 'other_alcohol'

export interface DrinkRecord {
  id: string
  user_id: string | null
  date: string
  time: string
  drink_name: string
  category: DrinkCategory | null
  quantity: string | null
  amount: number | null
  created_at: string
}

export interface DrinkRecordInsert {
  date: string
  time: string
  drink_name: string
  category: DrinkCategory | null
  amount: number | null
}
