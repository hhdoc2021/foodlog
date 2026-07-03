import { getNowDateInputValue } from '@/lib/datetime'
import { QueryState } from '@/components/state/query-state'
import { useFoodRecordsByDate } from './use-food-records-by-date'
import { MEAL_TYPE_OPTIONS } from './constants'

const MEAL_TYPE_LABELS = Object.fromEntries(
  MEAL_TYPE_OPTIONS.map((opt) => [opt.value, opt.label]),
)

export function TodayFoodRecordsList() {
  const today = getNowDateInputValue()
  const { data, isPending, isError, error, refetch } =
    useFoodRecordsByDate(today)

  return (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-muted-foreground">
        오늘 기록한 음식
      </h2>
      <QueryState
        isPending={isPending}
        isError={isError}
        error={error}
        onRetry={refetch}
      >
        {data && data.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            아직 기록한 음식이 없습니다.
          </p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {data?.map((record) => (
              <li
                key={record.id}
                className="flex items-center gap-3 rounded-lg border border-border p-2"
              >
                {record.image_url && (
                  <img
                    src={record.image_url}
                    alt=""
                    className="size-10 rounded-md object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {record.food_name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {record.time.slice(0, 5)}
                    {record.meal_type &&
                      ` · ${MEAL_TYPE_LABELS[record.meal_type]}`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </div>
  )
}
