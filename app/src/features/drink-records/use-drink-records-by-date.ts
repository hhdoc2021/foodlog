import { useQuery } from '@tanstack/react-query'
import { fetchDrinkRecordsByDate } from './api'
import { drinkRecordKeys } from './query-keys'

export function useDrinkRecordsByDate(date: string) {
  return useQuery({
    queryKey: drinkRecordKeys.byDate(date),
    queryFn: () => fetchDrinkRecordsByDate(date),
  })
}
