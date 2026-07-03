import { useQuery } from '@tanstack/react-query'
import { fetchWaterRecordsByDate } from './api'
import { waterRecordKeys } from './query-keys'

export function useWaterRecordsByDate(date: string) {
  return useQuery({
    queryKey: waterRecordKeys.byDate(date),
    queryFn: () => fetchWaterRecordsByDate(date),
  })
}
