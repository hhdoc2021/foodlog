import { useMemo } from 'react'
import { useFoodRecordDatesInRange } from '@/features/food-records/use-food-record-dates-in-range'
import { useDrinkRecordDatesInRange } from '@/features/drink-records/use-drink-record-dates-in-range'
import { useWaterRecordDatesInRange } from '@/features/water-records/use-water-record-dates-in-range'
import type { TimelineEntryType } from '@/features/timeline/types'

export function useMonthRecordIndicators(startDate: string, endDate: string) {
  const foodQuery = useFoodRecordDatesInRange(startDate, endDate)
  const drinkQuery = useDrinkRecordDatesInRange(startDate, endDate)
  const waterQuery = useWaterRecordDatesInRange(startDate, endDate)

  const indicators = useMemo(() => {
    const map: Record<string, Set<TimelineEntryType>> = {}

    function addAll(dates: string[] | undefined, type: TimelineEntryType) {
      for (const date of dates ?? []) {
        if (!map[date]) map[date] = new Set()
        map[date].add(type)
      }
    }

    addAll(foodQuery.data, 'food')
    addAll(drinkQuery.data, 'drink')
    addAll(waterQuery.data, 'water')

    return map
  }, [foodQuery.data, drinkQuery.data, waterQuery.data])

  return { indicators }
}
