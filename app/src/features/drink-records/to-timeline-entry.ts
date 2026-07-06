import type { TimelineEntry } from '@/features/timeline/types'
import {
  DRINK_CATEGORY_OPTIONS,
  DRINK_CATEGORY_UNIT,
  DRINK_UNIT_LABELS,
} from './constants'
import type { DrinkRecord } from './types'

const DRINK_CATEGORY_LABELS = Object.fromEntries(
  DRINK_CATEGORY_OPTIONS.map((opt) => [opt.value, opt.label]),
)

export function toTimelineEntry(record: DrinkRecord): TimelineEntry {
  const amountText =
    record.amount != null
      ? `${record.amount}${record.category ? DRINK_UNIT_LABELS[DRINK_CATEGORY_UNIT[record.category]] : ''}`
      : null

  const subtitle = [
    record.category ? DRINK_CATEGORY_LABELS[record.category] : null,
    amountText,
  ]
    .filter(Boolean)
    .join(' · ')

  return {
    id: record.id,
    type: 'drink',
    time: record.time,
    createdAt: record.created_at,
    title: record.drink_name,
    subtitle: subtitle || null,
    imageUrl: null,
  }
}
