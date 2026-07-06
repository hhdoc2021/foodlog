import type { LucideIcon } from 'lucide-react'
import { Home, Calendar, BarChart3, Plus, Settings } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  variant?: 'fab'
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/stats', label: 'Stats', icon: BarChart3 },
  { to: '/add', label: 'Add', icon: Plus, variant: 'fab' },
  { to: '/settings', label: 'Settings', icon: Settings },
]
