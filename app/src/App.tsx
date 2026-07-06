import { Routes, Route, Navigate } from 'react-router'
import { AppShell } from '@/components/layout/app-shell'
import { HomePage } from '@/pages/home-page'
import { CalendarPage } from '@/pages/calendar-page'
import { StatsPage } from '@/pages/stats-page'
import { AddRecordPage } from '@/pages/add-record-page'
import { EditRecordPage } from '@/pages/edit-record-page'
import { SettingsPage } from '@/pages/settings-page'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="add" element={<AddRecordPage />} />
        <Route path="edit/:type/:id" element={<EditRecordPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
