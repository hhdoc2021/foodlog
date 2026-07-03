import type { TimelineEntry } from '@/features/timeline/types'
import { MEAL_TYPE_OPTIONS } from './constants'
import type { FoodRecord } from './types'

const MEAL_TYPE_LABELS = Object.fromEntries(
  MEAL_TYPE_OPTIONS.map((opt) => [opt.value, opt.label]),
)

export function toTimelineEntry(record: FoodRecord): TimelineEntry {
  return {
    id: record.id,
    type: 'food',
    time: record.time,
    createdAt: record.created_at,
    title: record.food_name,
    subtitle: record.meal_type ? MEAL_TYPE_LABELS[record.meal_type] : null,
    imageUrl: record.image_url,
  }
}
