import { useQuery } from '@tanstack/react-query'
import { fetchDrinkRecordDatesInRange } from './api'
import { drinkRecordKeys } from './query-keys'

export function useDrinkRecordDatesInRange(
  startDate: string,
  endDate: string,
) {
  return useQuery({
    queryKey: drinkRecordKeys.byRange(startDate, endDate),
    queryFn: () => fetchDrinkRecordDatesInRange(startDate, endDate),
  })
}
