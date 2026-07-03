import { supabase } from '@/lib/supabase'
import type { DrinkRecord, DrinkRecordInsert } from './types'

export async function fetchDrinkRecordsByDate(
  date: string,
): Promise<DrinkRecord[]> {
  const { data, error } = await supabase
    .from('drink_records')
    .select('*')
    .eq('date', date)
    .order('time')

  if (error) throw error
  return data
}

export async function insertDrinkRecord(
  payload: DrinkRecordInsert,
): Promise<DrinkRecord> {
  const { data, error } = await supabase
    .from('drink_records')
    .insert(payload)
    .select()
    .single()

  if (error) throw error
  return data
}
