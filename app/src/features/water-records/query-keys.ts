export const waterRecordKeys = {
  all: ['water-records'] as const,
  byDate: (date: string) => ['water-records', 'by-date', date] as const,
}
