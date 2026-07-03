import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { getNowDateInputValue } from '@/lib/datetime'
import { useTimelineForDate } from '@/features/timeline/use-timeline-for-date'
import { TimelineList } from '@/features/timeline/timeline-list'

export function HomePage() {
  const today = getNowDateInputValue()
  const { isPending, isError, entries } = useTimelineForDate(today)

  const foodCount = entries.filter((e) => e.type === 'food').length
  const drinkCount = entries.filter((e) => e.type === 'drink').length
  const waterCount = entries.filter((e) => e.type === 'water').length

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Home</h1>
        <Button nativeButton={false} render={<Link to="/add" />}>
          기록하기
        </Button>
      </div>

      {!isPending && !isError && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-border p-3 text-center">
            <p className="text-lg font-semibold">{foodCount}</p>
            <p className="text-xs text-muted-foreground">오늘 음식</p>
          </div>
          <div className="rounded-lg border border-border p-3 text-center">
            <p className="text-lg font-semibold">{drinkCount}</p>
            <p className="text-xs text-muted-foreground">오늘 음료</p>
          </div>
          <div className="rounded-lg border border-border p-3 text-center">
            <p className="text-lg font-semibold">{waterCount}</p>
            <p className="text-xs text-muted-foreground">오늘 물</p>
          </div>
        </div>
      )}

      <h2 className="mt-6 text-sm font-semibold text-muted-foreground">
        오늘 기록
      </h2>
      <TimelineList date={today} />
    </div>
  )
}
