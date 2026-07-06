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

export async function fetchDrinkRecordDatesInRange(
  startDate: string,
  endDate: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from('drink_records')
    .select('date')
    .gte('date', startDate)
    .lte('date', endDate)

  if (error) throw error
  return data.map((row) => row.date)
}

export async function fetchDrinkRecordById(id: string): Promise<DrinkRecord> {
  const { data, error } = await supabase
    .from('drink_records')
    .select('*')
    .eq('id', id)
    .single()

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

export async function updateDrinkRecord(
  id: string,
  payload: DrinkRecordInsert,
): Promise<DrinkRecord> {
  const { data, error } = await supabase
    .from('drink_records')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteDrinkRecord(id: string): Promise<void> {
  const { error } = await supabase.from('drink_records').delete().eq('id', id)
  if (error) throw error
}
