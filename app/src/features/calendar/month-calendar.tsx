import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatDateInputValue, parseDateInputValue } from '@/lib/datetime'
import {
  WEEKDAY_LABELS,
  formatMonthLabel,
  getMonthGridDates,
  isSameDate,
  isSameMonth,
  shiftMonth,
} from './date-utils'

interface MonthCalendarProps {
  selectedDate: string
  onSelectDate: (date: string) => void
}

export function MonthCalendar({
  selectedDate,
  onSelectDate,
}: MonthCalendarProps) {
  const selected = parseDateInputValue(selectedDate)
  const [view, setView] = useState({
    year: selected.getFullYear(),
    month: selected.getMonth(),
  })

  useEffect(() => {
    const d = parseDateInputValue(selectedDate)
    setView({ year: d.getFullYear(), month: d.getMonth() })
  }, [selectedDate])

  const today = new Date()
  const gridDates = getMonthGridDates(view.year, view.month)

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

      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-1">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {gridDates.map((date) => {
          const inMonth = isSameMonth(date, view.year, view.month)
          const isSelected = isSameDate(date, selected)
          const isToday = isSameDate(date, today)

          return (
            <button
              key={date.toISOString()}
              type="button"
              onClick={() => onSelectDate(formatDateInputValue(date))}
              className={cn(
                'aspect-square rounded-lg text-sm transition-colors',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : isToday
                    ? 'border border-primary'
                    : 'hover:bg-muted',
                !inMonth && !isSelected && 'text-muted-foreground/50',
              )}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
