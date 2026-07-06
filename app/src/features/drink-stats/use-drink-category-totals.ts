import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  DRINK_CATEGORY_OPTIONS,
  DRINK_CATEGORY_UNIT,
} from '@/features/drink-records/constants'
import type { DrinkCategory } from '@/features/drink-records/types'
import type { DrinkUnit } from '@/features/drink-records/constants'
import { fetchDrinkAmountsInRange } from './api'
import { drinkStatsKeys } from './query-keys'

export interface CategoryTotal {
  category: DrinkCategory
  label: string
  unit: DrinkUnit
  total: number
  count: number
}

export function useDrinkCategoryTotals(startDate: string, endDate: string) {
  const query = useQuery({
    queryKey: drinkStatsKeys.range(startDate, endDate),
    queryFn: () => fetchDrinkAmountsInRange(startDate, endDate),
  })

  const { totals, mlTotal, glassTotal } = useMemo(() => {
    const rows = query.data ?? []

    const totals: CategoryTotal[] = DRINK_CATEGORY_OPTIONS.map((opt) => {
      const categoryRows = rows.filter((r) => r.category === opt.value)
      return {
        category: opt.value,
        label: opt.label,
        unit: DRINK_CATEGORY_UNIT[opt.value],
        total: categoryRows.reduce((sum, r) => sum + (r.amount ?? 0), 0),
        count: categoryRows.length,
      }
    })

    const mlTotal = totals
      .filter((t) => t.unit === 'ml')
      .reduce((sum, t) => sum + t.total, 0)
    const glassTotal = totals
      .filter((t) => t.unit === 'glass')
      .reduce((sum, t) => sum + t.total, 0)

    return { totals, mlTotal, glassTotal }
  }, [query.data])

  return {
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    totals,
    mlTotal,
    glassTotal,
    refetch: query.refetch,
  }
}
