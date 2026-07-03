export const drinkRecordKeys = {
  all: ['drink-records'] as const,
  byDate: (date: string) => ['drink-records', 'by-date', date] as const,
}
