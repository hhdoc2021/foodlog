import type { TimelineEntry } from '@/features/timeline/types'
import { DRINK_CATEGORY_OPTIONS } from './constants'
import type { DrinkRecord } from './types'

const DRINK_CATEGORY_LABELS = Object.fromEntries(
  DRINK_CATEGORY_OPTIONS.map((opt) => [opt.value, opt.label]),
)

export function toTimelineEntry(record: DrinkRecord): TimelineEntry {
  const subtitle = [
    record.category ? DRINK_CATEGORY_LABELS[record.category] : null,
    record.quantity,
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
