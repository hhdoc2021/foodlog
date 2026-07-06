export const waterRecordKeys = {
  all: ['water-records'] as const,
  byDate: (date: string) => ['water-records', 'by-date', date] as const,
  byRange: (startDate: string, endDate: string) =>
    ['water-records', 'by-range', startDate, endDate] as const,
}
