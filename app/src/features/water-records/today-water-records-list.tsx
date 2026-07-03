import { getNowDateInputValue } from '@/lib/datetime'
import { QueryState } from '@/components/state/query-state'
import { useWaterRecordsByDate } from './use-water-records-by-date'

export function TodayWaterRecordsList() {
  const today = getNowDateInputValue()
  const { data, isPending, isError, error, refetch } =
    useWaterRecordsByDate(today)

  const totalMl = data?.reduce((sum, record) => sum + record.ml, 0) ?? 0

  return (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-muted-foreground">
        오늘 마신 물
      </h2>
      <QueryState
        isPending={isPending}
        isError={isError}
        error={error}
        onRetry={refetch}
      >
        {data && data.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            아직 기록한 물 섭취가 없습니다.
          </p>
        ) : (
          <>
            <p className="mt-1 text-lg font-semibold">총 {totalMl}ml</p>
            <ul className="mt-2 flex flex-col gap-2">
              {data?.map((record) => (
                <li
                  key={record.id}
                  className="flex items-center justify-between rounded-lg border border-border p-2"
                >
                  <span className="text-sm font-medium">{record.ml}ml</span>
                  <span className="text-xs text-muted-foreground">
                    {record.time.slice(0, 5)}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </QueryState>
    </div>
  )
}
