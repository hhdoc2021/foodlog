import { supabase } from '@/lib/supabase'
import type { FoodRecord, FoodRecordInsert } from './types'

export async function fetchFoodRecordsByDate(
  date: string,
): Promise<FoodRecord[]> {
  const { data, error } = await supabase
    .from('food_records')
    .select('*')
    .eq('date', date)
    .order('time')

  if (error) throw error
  return data
}

export async function fetchFoodRecordDatesInRange(
  startDate: string,
  endDate: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from('food_records')
    .select('date')
    .gte('date', startDate)
    .lte('date', endDate)

  if (error) throw error
  return data.map((row) => row.date)
}

export async function fetchFoodRecordById(id: string): Promise<FoodRecord> {
  const { data, error } = await supabase
    .from('food_records')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function uploadFoodImage(file: File): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'jpg'
  const path = `food/${crypto.randomUUID()}.${ext}`

  const { error } = await supabase.storage
    .from('record-images')
    .upload(path, file)

  if (error) throw error

  return supabase.storage.from('record-images').getPublicUrl(path).data
    .publicUrl
}

export async function insertFoodRecord(
  payload: FoodRecordInsert,
): Promise<FoodRecord> {
  const { data, error } = await supabase
    .from('food_records')
    .insert(payload)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateFoodRecord(
  id: string,
  payload: FoodRecordInsert,
): Promise<FoodRecord> {
  const { data, error } = await supabase
    .from('food_records')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteFoodRecord(id: string): Promise<void> {
  const { error } = await supabase.from('food_records').delete().eq('id', id)
  if (error) throw error
}
