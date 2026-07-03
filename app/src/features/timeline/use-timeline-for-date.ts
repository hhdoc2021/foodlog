import { useMemo } from 'react'
import { useFoodRecordsByDate } from '@/features/food-records/use-food-records-by-date'
import { toTimelineEntry as toFoodTimelineEntry } from '@/features/food-records/to-timeline-entry'
import { useDrinkRecordsByDate } from '@/features/drink-records/use-drink-records-by-date'
import { toTimelineEntry as toDrinkTimelineEntry } from '@/features/drink-records/to-timeline-entry'
import { useWaterRecordsByDate } from '@/features/water-records/use-water-records-by-date'
import { toTimelineEntry as toWaterTimelineEntry } from '@/features/water-records/to-timeline-entry'
import type { TimelineEntry } from './types'

export function useTimelineForDate(date: string) {
  const foodQuery = useFoodRecordsByDate(date)
  const drinkQuery = useDrinkRecordsByDate(date)
  const waterQuery = useWaterRecordsByDate(date)

  const entries = useMemo<TimelineEntry[]>(() => {
    if (!foodQuery.data || !drinkQuery.data || !waterQuery.data) return []

    return [
      ...foodQuery.data.map(toFoodTimelineEntry),
      ...drinkQuery.data.map(toDrinkTimelineEntry),
      ...waterQuery.data.map(toWaterTimelineEntry),
    ].sort(
      (a, b) =>
        a.time.localeCompare(b.time) || a.createdAt.localeCompare(b.createdAt),
    )
  }, [foodQuery.data, drinkQuery.data, waterQuery.data])

  return {
    isPending: foodQuery.isPending || drinkQuery.isPending || waterQuery.isPending,
    isError: foodQuery.isError || drinkQuery.isError || waterQuery.isError,
    error: foodQuery.error ?? drinkQuery.error ?? waterQuery.error,
    entries,
    refetch: () => {
      foodQuery.refetch()
      drinkQuery.refetch()
      waterQuery.refetch()
    },
  }
}
