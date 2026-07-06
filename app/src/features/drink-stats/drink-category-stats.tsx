import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { QueryState } from '@/components/state/query-state'
import { DRINK_UNIT_LABELS } from '@/features/drink-records/constants'
import type { DrinkUnit } from '@/features/drink-records/constants'
import {
  formatMonthLabel,
  getMonthRange,
  shiftMonth,
} from '@/features/calendar/date-utils'
import { useDrinkCategoryTotals } from './use-drink-category-totals'

const UNIT_SUMMARY_ORDER: DrinkUnit[] = ['ml', 'glass', 'bottle']

export function DrinkCategoryStats() {
  const now = new Date()
  const [view, setView] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  })

  const { start, end } = getMonthRange(view.year, view.month)
  const { isPending, isError, error, totals, unitTotals, refetch } =
    useDrinkCategoryTotals(start, end)

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          aria-label="이전 달"
          onClick={() => setView((v) => shiftMonth(v.year, v.month, -1))}
        >
          <ChevronLeft />
        </Button>
        <span className="text-sm font-semibold">
          {formatMonthLabel(view.year, view.month)}
        </span>
        <Button
          variant="ghost"
          size="icon"
          aria-label="다음 달"
          onClick={() => setView((v) => shiftMonth(v.year, v.month, 1))}
        >
          <ChevronRight />
        </Button>
      </div>

      <QueryState
        isPending={isPending}
        isError={isError}
        error={error}
        onRetry={refetch}
      >
        <div className="mt-4 grid grid-cols-3 gap-2">
          {UNIT_SUMMARY_ORDER.map((unit) => (
            <div
              key={unit}
              className="rounded-lg border border-border p-3 text-center"
            >
              <p className="text-lg font-semibold">
                {(unitTotals[unit] ?? 0).toLocaleString()}
                {DRINK_UNIT_LABELS[unit]}
              </p>
              <p className="text-xs text-muted-foreground">
                {unit === 'ml' ? '음료 섭취량' : `${DRINK_UNIT_LABELS[unit]} 단위 주류`}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-4 flex flex-col gap-2">
          {totals.map((t) => (
            <li
              key={t.category}
              className="flex items-center justify-between rounded-lg border border-border p-2 text-sm"
            >
              <span>{t.label}</span>
              <span className="text-muted-foreground">
                {t.count > 0
                  ? `${t.total.toLocaleString()}${DRINK_UNIT_LABELS[t.unit]} · ${t.count}회`
                  : '기록 없음'}
              </span>
            </li>
          ))}
        </ul>
      </QueryState>
    </div>
  )
}
