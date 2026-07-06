import type { LucideIcon } from 'lucide-react'
import { Droplets, GlassWater, Utensils } from 'lucide-react'
import type { TimelineEntryType } from './types'

export const TIMELINE_TYPE_STYLES: Record<
  TimelineEntryType,
  {
    icon: LucideIcon
    label: string
    iconClassName: string
    badgeClassName: string
    dotClassName: string
  }
> = {
  food: {
    icon: Utensils,
    label: '음식',
    iconClassName: 'text-amber-600 dark:text-amber-400',
    badgeClassName: 'bg-amber-500/10',
    dotClassName: 'bg-amber-500',
  },
  drink: {
    icon: GlassWater,
    label: '음료',
    iconClassName: 'text-sky-600 dark:text-sky-400',
    badgeClassName: 'bg-sky-500/10',
    dotClassName: 'bg-sky-500',
  },
  water: {
    icon: Droplets,
    label: '물',
    iconClassName: 'text-cyan-600 dark:text-cyan-400',
    badgeClassName: 'bg-cyan-500/10',
    dotClassName: 'bg-cyan-500',
  },
}
