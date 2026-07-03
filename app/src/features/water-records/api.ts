import { supabase } from '@/lib/supabase'
import type { WaterRecord, WaterRecordInsert } from './types'

export async function fetchWaterRecordsByDate(
  date: string,
): Promise<WaterRecord[]> {
  const { data, error } = await supabase
    .from('water_records')
    .select('*')
    .eq('date', date)
    .order('time')

  if (error) throw error
  return data
}

export async function insertWaterRecord(
  payload: WaterRecordInsert,
): Promise<WaterRecord> {
  const { data, error } = await supabase
    .from('water_records')
    .insert(payload)
    .select()
    .single()

  if (error) throw error
  return data
}
