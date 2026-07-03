import { NavLink } from 'react-router'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from './nav-items'

export function BottomNav() {
  return (
    <nav
      className="sticky bottom-0 z-10 flex items-end border-t border-border bg-background pb-[env(safe-area-inset-bottom)]"
      aria-label="Primary"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon, variant }) =>
        variant === 'fab' ? (
          <div key={to} className="flex flex-1 justify-center">
            <NavLink
              to={to}
              aria-label={label}
              className="-mt-5 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
            >
              <Icon className="size-6" />
            </NavLink>
          </div>
        ) : (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-1 py-2 text-xs',
                isActive ? 'text-primary' : 'text-muted-foreground',
              )
            }
          >
            <Icon className="size-5" />
            {label}
          </NavLink>
        ),
      )}
    </nav>
  )
}
