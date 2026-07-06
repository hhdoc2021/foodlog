export const drinkStatsKeys = {
  all: ['drink-stats'] as const,
  range: (startDate: string, endDate: string) =>
    ['drink-stats', 'range', startDate, endDate] as const,
}
