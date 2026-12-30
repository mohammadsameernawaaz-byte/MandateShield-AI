import { useState } from 'react'
import { CheckCircle2, MonitorCog, Moon, RotateCcw, Sun } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { useAppPreferences } from '../../contexts/useAppPreferences'
import { SettingsNotice } from './SettingsNotice'

const themeOptions = [
  { value: 'light', label: 'Light', description: 'Use the standard light appearance.', icon: Sun },
  { value: 'dark', label: 'Dark', description: 'Use a low-light appearance throughout the app.', icon: Moon },
  { value: 'system', label: 'System', description: 'Follow your device’s light or dark setting.', icon: MonitorCog },
]

const selectClassName = 'h-10 w-full rounded-brand-sm border border-brand-border bg-white px-3 text-[10px] text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/20'

function PreferenceSelect({ id, label, value, onChange, children, description }) {
  return (
    <label htmlFor={id} className="block">
      <span className="block text-[10px] font-bold text-brand-text">{label}</span>
      <span className="mt-1 block min-h-9 text-[9px] leading-4 text-brand-secondary">{description}</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={`mt-2 ${selectClassName}`}>
        {children}
      </select>
    </label>
  )
}

export function AppPreferencesSettingsSection({ dashboardPeriod, onDashboardPeriodChange }) {
  const { preferences, resolvedTheme, storageError, updatePreferences, resetPreferences } = useAppPreferences()
  const [feedback, setFeedback] = useState('')

  const updatePreference = (field, value) => {
    updatePreferences({ [field]: value })
    setFeedback('Preference updated and saved in this browser.')
  }

  const reset = () => {
    resetPreferences()
    onDashboardPeriodChange('6 months')
    setFeedback('App preferences were reset to defaults and saved in this browser.')
  }

  const updateDashboardPeriod = (value) => {
    const error = onDashboardPeriodChange(value)
    setFeedback(error || 'Dashboard period updated and saved in this browser.')
  }

  return (
    <Card id="app-preferences" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <MonitorCog size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">App preferences</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Set your appearance, language, currency, and date/time preferences.</p>
          </div>
        </div>
        <Badge variant={storageError ? 'neutral' : 'success'}>{storageError ? 'Storage needs attention' : 'Saved locally'}</Badge>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {storageError && (
          <SettingsNotice type="warning">{storageError} Changes are available until you leave this page, but may not persist.</SettingsNotice>
        )}

        <section aria-labelledby="theme-preference-heading">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 id="theme-preference-heading" className="text-[10px] font-bold text-brand-text">Theme</h3>
              <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Applied immediately across MandateShield and saved to this browser.</p>
            </div>
            <Badge variant="neutral">Active: {resolvedTheme === 'dark' ? 'Dark' : 'Light'}</Badge>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {themeOptions.map(({ value, label, description, icon: Icon }) => {
              const selected = preferences.theme === value
              return (
                <label
                  key={value}
                  className={`flex cursor-pointer items-start gap-3 rounded-brand-sm border p-3.5 transition-colors focus-within:ring-2 focus-within:ring-brand-accent/30 ${
                    selected
                      ? 'border-brand-primary bg-[#F7FAFC]'
                      : 'border-brand-border bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="app-theme"
                    value={value}
                    checked={selected}
                    onChange={() => updatePreference('theme', value)}
                    className="sr-only"
                  />
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm ${selected ? 'bg-[#E8F0F7] text-brand-primary' : 'bg-slate-100 text-brand-secondary'}`}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-brand-text">{label}</span>
                      {selected && <CheckCircle2 size={14} className="shrink-0 text-brand-primary" aria-label="Selected" />}
                    </span>
                    <span className="mt-1 block text-[9px] leading-4 text-brand-secondary">{description}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="regional-preferences-heading">
          <h3 id="regional-preferences-heading" className="text-[10px] font-bold text-brand-text">Regional formats</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">These choices are stored locally. Translation, currency conversion, and formatting across existing screens are not connected yet.</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <PreferenceSelect
              id="default-dashboard-period"
              label="Default dashboard period"
              description="Choose the initial range shown on the dashboard."
              value={dashboardPeriod}
              onChange={updateDashboardPeriod}
            >
              <option>3 months</option>
              <option>6 months</option>
            </PreferenceSelect>
            <PreferenceSelect
              id="app-language"
              label="Language"
              description="Choose a preferred interface language."
              value={preferences.language}
              onChange={(value) => updatePreference('language', value)}
            >
              <option value="en">English (India)</option>
              <option value="hi">Hindi (हिन्दी)</option>
            </PreferenceSelect>
            <PreferenceSelect
              id="app-currency"
              label="Currency"
              description="Choose a preferred currency for future financial views."
              value={preferences.currency}
              onChange={(value) => updatePreference('currency', value)}
            >
              <option value="INR">INR · ₹ Indian Rupee</option>
              <option value="USD">USD · $ US Dollar</option>
              <option value="EUR">EUR · € Euro</option>
              <option value="GBP">GBP · £ British Pound</option>
            </PreferenceSelect>
            <PreferenceSelect
              id="app-date-format"
              label="Date format"
              description="Select how dates should be presented."
              value={preferences.dateFormat}
              onChange={(value) => updatePreference('dateFormat', value)}
            >
              <option value="DD MMM YYYY">DD MMM YYYY · 30 Dec 2026</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY · 30/12/2026</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY · 12/30/2026</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD · 2026-12-30</option>
            </PreferenceSelect>
            <PreferenceSelect
              id="app-time-format"
              label="Time format"
              description="Select a 12-hour or 24-hour clock preference."
              value={preferences.timeFormat}
              onChange={(value) => updatePreference('timeFormat', value)}
            >
              <option value="12h">12-hour · 6:30 PM</option>
              <option value="24h">24-hour · 18:30</option>
            </PreferenceSelect>
          </div>
        </section>

        {feedback && !storageError && (
          <SettingsNotice type="success">{feedback}</SettingsNotice>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
          <p className="text-[9px] leading-4 text-brand-secondary">
            Theme: {preferences.theme === 'system' ? `System (${resolvedTheme})` : preferences.theme === 'dark' ? 'Dark' : 'Light'} · {preferences.language === 'en' ? 'English' : 'Hindi'} · {preferences.currency}
          </p>
          <Button type="button" variant="secondary" onClick={reset}>
            <RotateCcw size={13} aria-hidden="true" />
            Reset preferences
          </Button>
        </div>
      </div>
    </Card>
  )
}
