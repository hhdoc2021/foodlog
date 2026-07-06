export const drinkRecordKeys = {
  all: ['drink-records'] as const,
  byDate: (date: string) => ['drink-records', 'by-date', date] as const,
  byRange: (startDate: string, endDate: string) =>
    ['drink-records', 'by-range', startDate, endDate] as const,
  byId: (id: string) => ['drink-records', 'by-id', id] as const,
}
