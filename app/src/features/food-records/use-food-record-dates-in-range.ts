import { useQuery } from '@tanstack/react-query'
import { fetchFoodRecordDatesInRange } from './api'
import { foodRecordKeys } from './query-keys'

export function useFoodRecordDatesInRange(startDate: string, endDate: string) {
  return useQuery({
    queryKey: foodRecordKeys.byRange(startDate, endDate),
    queryFn: () => fetchFoodRecordDatesInRange(startDate, endDate),
  })
}
