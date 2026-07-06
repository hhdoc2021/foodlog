import type { DrinkCategory } from './types'

export const DRINK_CATEGORY_OPTIONS: { value: DrinkCategory; label: string }[] = [
  { value: 'coffee', label: '커피' },
  { value: 'tea', label: '차' },
  { value: 'soda', label: '탄산음료' },
  { value: 'juice', label: '주스' },
  { value: 'beer', label: '맥주' },
  { value: 'soju', label: '소주' },
  { value: 'wine', label: '와인' },
  { value: 'whiskey', label: '위스키' },
  { value: 'other_alcohol', label: '기타 주류' },
]

export type DrinkUnit = 'ml' | 'glass' | 'bottle'

// Fixed unit per category so amounts are comparable for stats: non-alcoholic
// drinks are logged by volume, others by the serving count that's most
// natural for how they're typically consumed/sold.
export const DRINK_CATEGORY_UNIT: Record<DrinkCategory, DrinkUnit> = {
  coffee: 'ml',
  tea: 'ml',
  soda: 'ml',
  juice: 'ml',
  beer: 'bottle',
  soju: 'bottle',
  wine: 'bottle',
  whiskey: 'bottle',
  other_alcohol: 'glass',
}

export const DRINK_UNIT_LABELS: Record<DrinkUnit, string> = {
  ml: 'ml',
  glass: '잔',
  bottle: '병',
}
