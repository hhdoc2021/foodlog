import { supabase } from '@/lib/supabase'
import type { DrinkCategory } from '@/features/drink-records/types'

export interface DrinkAmountRow {
  category: DrinkCategory | null
  amount: number | null
}

export async function fetchDrinkAmountsInRange(
  startDate: string,
  endDate: string,
): Promise<DrinkAmountRow[]> {
  const { data, error } = await supabase
    .from('drink_records')
    .select('category, amount')
    .gte('date', startDate)
    .lte('date', endDate)

  if (error) throw error
  return data
}
