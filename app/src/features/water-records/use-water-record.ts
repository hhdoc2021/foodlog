import { useQuery } from '@tanstack/react-query'
import { fetchWaterRecordById } from './api'
import { waterRecordKeys } from './query-keys'

export function useWaterRecord(id: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: waterRecordKeys.byId(id),
    queryFn: () => fetchWaterRecordById(id),
    enabled: options?.enabled ?? true,
  })
}
