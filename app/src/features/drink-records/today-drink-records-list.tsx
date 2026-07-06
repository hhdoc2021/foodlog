import { getNowDateInputValue } from '@/lib/datetime'
import { QueryState } from '@/components/state/query-state'
import { useDrinkRecordsByDate } from './use-drink-records-by-date'
import {
  DRINK_CATEGORY_OPTIONS,
  DRINK_CATEGORY_UNIT,
  DRINK_UNIT_LABELS,
} from './constants'
import type { DrinkCategory } from './types'

const DRINK_CATEGORY_LABELS = Object.fromEntries(
  DRINK_CATEGORY_OPTIONS.map((opt) => [opt.value, opt.label]),
)

function formatAmount(amount: number | null, category: DrinkCategory | null) {
  if (amount == null) return null
  const unitLabel = category ? DRINK_UNIT_LABELS[DRINK_CATEGORY_UNIT[category]] : ''
  return `${amount}${unitLabel}`
}

export function TodayDrinkRecordsList() {
  const today = getNowDateInputValue()
  const { data, isPending, isError, error, refetch } =
    useDrinkRecordsByDate(today)

  return (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-muted-foreground">
        오늘 기록한 음료
      </h2>
      <QueryState
        isPending={isPending}
        isError={isError}
        error={error}
        onRetry={refetch}
      >
        {data && data.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            아직 기록한 음료가 없습니다.
          </p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {data?.map((record) => (
              <li
                key={record.id}
                className="rounded-lg border border-border p-2"
              >
                <p className="truncate text-sm font-medium">
                  {record.drink_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {record.time.slice(0, 5)}
                  {record.category &&
                    ` · ${DRINK_CATEGORY_LABELS[record.category]}`}
                  {formatAmount(record.amount, record.category) &&
                    ` · ${formatAmount(record.amount, record.category)}`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </div>
  )
}
