import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { QueryState } from '@/components/state/query-state'
import {
  formatMonthLabel,
  getMonthRange,
  shiftMonth,
} from '@/features/calendar/date-utils'
import { useDrinkCategoryTotals } from './use-drink-category-totals'

export function DrinkCategoryStats() {
  const now = new Date()
  const [view, setView] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  })

  const { start, end } = getMonthRange(view.year, view.month)
  const { isPending, isError, error, totals, mlTotal, glassTotal, refetch } =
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
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-border p-3 text-center">
            <p className="text-lg font-semibold">
              {mlTotal.toLocaleString()}ml
            </p>
            <p className="text-xs text-muted-foreground">음료 섭취량</p>
          </div>
          <div className="rounded-lg border border-border p-3 text-center">
            <p className="text-lg font-semibold">
              {glassTotal.toLocaleString()}잔
            </p>
            <p className="text-xs text-muted-foreground">주류 섭취량</p>
          </div>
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
                  ? `${t.total.toLocaleString()}${t.unit === 'ml' ? 'ml' : '잔'} · ${t.count}회`
                  : '기록 없음'}
              </span>
            </li>
          ))}
        </ul>
      </QueryState>
    </div>
  )
}
