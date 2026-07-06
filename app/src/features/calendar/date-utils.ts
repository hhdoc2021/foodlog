import { formatDateInputValue } from '@/lib/datetime'

export const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

export function getMonthGridDates(year: number, month: number): Date[] {
  const firstOfMonth = new Date(year, month, 1)
  const gridStart = new Date(year, month, 1 - firstOfMonth.getDay())

  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart)
    d.setDate(gridStart.getDate() + i)
    return d
  })
}

export function getMonthRange(
  year: number,
  month: number,
): { start: string; end: string } {
  return {
    start: formatDateInputValue(new Date(year, month, 1)),
    end: formatDateInputValue(new Date(year, month + 1, 0)),
  }
}

export function getMonthGridRange(
  year: number,
  month: number,
): { start: string; end: string } {
  const gridDates = getMonthGridDates(year, month)
  return {
    start: formatDateInputValue(gridDates[0]),
    end: formatDateInputValue(gridDates[gridDates.length - 1]),
  }
}

export function shiftMonth(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const d = new Date(year, month + delta, 1)
  return { year: d.getFullYear(), month: d.getMonth() }
}

export function formatMonthLabel(year: number, month: number): string {
  return `${year}년 ${month + 1}월`
}

export function isSameMonth(d: Date, year: number, month: number): boolean {
  return d.getFullYear() === year && d.getMonth() === month
}

export function isSameDate(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}
