import { Outlet } from 'react-router'
import { BottomNav } from './bottom-nav'

export function AppShell() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border px-4 py-3">
        <span className="text-sm font-semibold">Food Log</span>
      </header>
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
