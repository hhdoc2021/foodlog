import { MonthCalendar } from '@/features/calendar/month-calendar'
import { useSelectedDate } from '@/features/calendar/use-selected-date'
import { TimelineList } from '@/features/timeline/timeline-list'

export function CalendarPage() {
  const [selectedDate, setSelectedDate] = useSelectedDate()

  return (
    <div>
      <h1 className="text-xl font-semibold">Calendar</h1>

      <MonthCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <h2 className="mt-6 text-sm font-semibold text-muted-foreground">
        {selectedDate} 기록
      </h2>
      <TimelineList date={selectedDate} />
    </div>
  )
}
