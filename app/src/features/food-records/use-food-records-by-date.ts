import { useQuery } from '@tanstack/react-query'
import { fetchFoodRecordsByDate } from './api'
import { foodRecordKeys } from './query-keys'

export function useFoodRecordsByDate(date: string) {
  return useQuery({
    queryKey: foodRecordKeys.byDate(date),
    queryFn: () => fetchFoodRecordsByDate(date),
  })
}
