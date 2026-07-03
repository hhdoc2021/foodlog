import { useSearchParams } from 'react-router'
import { getNowDateInputValue } from '@/lib/datetime'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function useSelectedDate(): [string, (date: string) => void] {
  const [searchParams, setSearchParams] = useSearchParams()

  const param = searchParams.get('date')
  const selectedDate =
    param && DATE_PATTERN.test(param) ? param : getNowDateInputValue()

  function setSelectedDate(date: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('date', date)
      return next
    }, { replace: true })
  }

  return [selectedDate, setSelectedDate]
}
