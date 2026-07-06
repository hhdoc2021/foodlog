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

export async function fetchWaterRecordDatesInRange(
  startDate: string,
  endDate: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from('water_records')
    .select('date')
    .gte('date', startDate)
    .lte('date', endDate)

  if (error) throw error
  return data.map((row) => row.date)
}

export async function fetchWaterRecordById(id: string): Promise<WaterRecord> {
  const { data, error } = await supabase
    .from('water_records')
    .select('*')
    .eq('id', id)
    .single()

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

export async function updateWaterRecord(
  id: string,
  payload: WaterRecordInsert,
): Promise<WaterRecord> {
  const { data, error } = await supabase
    .from('water_records')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteWaterRecord(id: string): Promise<void> {
  const { error } = await supabase.from('water_records').delete().eq('id', id)
  if (error) throw error
}
