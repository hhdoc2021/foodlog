import { useQuery } from '@tanstack/react-query'
import { fetchWaterRecordDatesInRange } from './api'
import { waterRecordKeys } from './query-keys'

export function useWaterRecordDatesInRange(
  startDate: string,
  endDate: string,
) {
  return useQuery({
    queryKey: waterRecordKeys.byRange(startDate, endDate),
    queryFn: () => fetchWaterRecordDatesInRange(startDate, endDate),
  })
}
