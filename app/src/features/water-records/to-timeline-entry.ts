import type { TimelineEntry } from '@/features/timeline/types'
import type { WaterRecord } from './types'

export function toTimelineEntry(record: WaterRecord): TimelineEntry {
  return {
    id: record.id,
    type: 'water',
    time: record.time,
    createdAt: record.created_at,
    title: `물 ${record.ml}ml`,
    subtitle: null,
    imageUrl: null,
  }
}
