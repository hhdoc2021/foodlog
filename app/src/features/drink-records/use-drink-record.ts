import { useQuery } from '@tanstack/react-query'
import { fetchDrinkRecordById } from './api'
import { drinkRecordKeys } from './query-keys'

export function useDrinkRecord(id: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: drinkRecordKeys.byId(id),
    queryFn: () => fetchDrinkRecordById(id),
    enabled: options?.enabled ?? true,
  })
}
