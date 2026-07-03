export interface WaterRecord {
  id: string
  user_id: string | null
  date: string
  time: string
  ml: number
  created_at: string
}

export interface WaterRecordInsert {
  date: string
  time: string
  ml: number
}
