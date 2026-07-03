export type TimelineEntryType = 'food' | 'drink' | 'water'

export interface TimelineEntry {
  id: string
  type: TimelineEntryType
  time: string
  createdAt: string
  title: string
  subtitle: string | null
  imageUrl: string | null
}
