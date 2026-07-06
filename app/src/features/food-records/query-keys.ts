export const foodRecordKeys = {
  all: ['food-records'] as const,
  byDate: (date: string) => ['food-records', 'by-date', date] as const,
  byRange: (startDate: string, endDate: string) =>
    ['food-records', 'by-range', startDate, endDate] as const,
  byId: (id: string) => ['food-records', 'by-id', id] as const,
}
