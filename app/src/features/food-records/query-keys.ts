export const foodRecordKeys = {
  all: ['food-records'] as const,
  byDate: (date: string) => ['food-records', 'by-date', date] as const,
}
