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
