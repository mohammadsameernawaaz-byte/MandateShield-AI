import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Card } from '../ui'
import { SettingsNotice } from './SettingsNotice'

export function AppPreferencesSettingsSection({ dashboardPeriod, onDashboardPeriodChange }) {
  const [notice, setNotice] = useState(null)

  const updateDashboardPeriod = (value) => {
    const error = onDashboardPeriodChange(value)
    setNotice(error
      ? { type: 'error', text: error }
      : { type: 'success', text: 'Dashboard chart range saved in this browser.' })
  }

  return (
    <Card id="app-preferences" className="scroll-mt-24 overflow-hidden">
      <div className="flex items-start gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
          <SlidersHorizontal size={16} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-[12px] font-bold">Dashboard preferences</h2>
          <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Choose the default spending chart range. This setting is saved in this browser.</p>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <label htmlFor="default-dashboard-period" className="block max-w-sm">
          <span className="block text-[10px] font-bold text-brand-text">Default chart period</span>
          <select
            id="default-dashboard-period"
            value={dashboardPeriod}
            onChange={(event) => updateDashboardPeriod(event.target.value)}
            className="mt-2 h-10 w-full rounded-brand-sm border border-brand-border bg-white px-3 text-[11px] text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/20"
          >
            <option>3 months</option>
            <option>6 months</option>
          </select>
        </label>
        {notice && <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>}
      </div>
    </Card>
  )
}
