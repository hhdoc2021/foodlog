import { useQuery } from '@tanstack/react-query'
import { fetchFoodRecordById } from './api'
import { foodRecordKeys } from './query-keys'

export function useFoodRecord(id: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: foodRecordKeys.byId(id),
    queryFn: () => fetchFoodRecordById(id),
    enabled: options?.enabled ?? true,
  })
}
