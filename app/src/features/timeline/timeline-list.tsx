import { Link } from 'react-router'
import { CalendarX, ChevronRight } from 'lucide-react'
import { QueryState } from '@/components/state/query-state'
import { useTimelineForDate } from './use-timeline-for-date'
import { TIMELINE_TYPE_STYLES } from './constants'

export function TimelineList({ date }: { date: string }) {
  const { isPending, isError, error, entries, refetch } =
    useTimelineForDate(date)

  return (
    <QueryState
      isPending={isPending}
      isError={isError}
      error={error}
      onRetry={refetch}
    >
      {entries.length === 0 ? (
        <div className="mt-4 flex flex-col items-center gap-2 py-8 text-center">
          <CalendarX className="size-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            이 날짜에는 기록이 없습니다.
          </p>
        </div>
      ) : (
        <ul className="mt-2 flex flex-col gap-2">
          {entries.map((entry) => {
            const style = TIMELINE_TYPE_STYLES[entry.type]
            const Icon = style.icon

            return (
              <li key={`${entry.type}-${entry.id}`}>
                <Link
                  to={`/edit/${entry.type}/${entry.id}`}
                  className="flex items-center gap-3 rounded-lg border border-border p-2 transition-colors hover:bg-muted"
                >
                  <div
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full ${style.badgeClassName}`}
                  >
                    <Icon className={`size-4 ${style.iconClassName}`} />
                  </div>
                  {entry.imageUrl && (
                    <img
                      src={entry.imageUrl}
                      alt=""
                      className="size-10 rounded-md object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {entry.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {entry.time.slice(0, 5)}
                      {entry.subtitle && ` · ${entry.subtitle}`}
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </QueryState>
  )
}
