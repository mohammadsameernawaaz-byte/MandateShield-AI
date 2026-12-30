import { useState } from 'react'
import { BellRing, RotateCcw } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { SettingsNotice } from './SettingsNotice'
import {
  createDefaultNotificationPreferences,
  notificationCategories,
  notificationChannels,
} from '../../data/mockNotifications'

function clonePreferences(preferences) {
  return Object.fromEntries(
    Object.entries(preferences).map(([categoryId, items]) => [
      categoryId,
      Object.fromEntries(Object.entries(items).map(([itemId, channels]) => [itemId, { ...channels }])),
    ]),
  )
}

function NotificationSwitch({ checked, label, onChange, id }) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-center justify-center rounded-full p-1 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-accent">
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative inline-flex h-5 w-9 items-center rounded-full bg-slate-200 transition-colors after:absolute after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent peer-focus-visible:ring-offset-2"
      />
    </label>
  )
}

function getCategoryCounts(category, preferences) {
  const total = category.items.length * notificationChannels.length
  const enabled = category.items.reduce(
    (count, item) => count + notificationChannels.filter(
      (channel) => preferences[category.id][item.id][channel.id],
    ).length,
    0,
  )
  return { enabled, total, allEnabled: enabled === total }
}

export function NotificationsSettingsSection() {
  const [preferences, setPreferences] = useState(createDefaultNotificationPreferences)
  const [savedPreferences, setSavedPreferences] = useState(createDefaultNotificationPreferences)
  const [notice, setNotice] = useState(null)
  const hasUnsavedChanges = JSON.stringify(preferences) !== JSON.stringify(savedPreferences)

  const updatePreference = (categoryId, itemId, channelId, enabled) => {
    setPreferences((current) => ({
      ...current,
      [categoryId]: {
        ...current[categoryId],
        [itemId]: { ...current[categoryId][itemId], [channelId]: enabled },
      },
    }))
    setNotice(null)
  }

  const toggleCategory = (category, enabled) => {
    setPreferences((current) => ({
      ...current,
      [category.id]: Object.fromEntries(
        category.items.map((item) => [
          item.id,
          Object.fromEntries(notificationChannels.map((channel) => [channel.id, enabled])),
        ]),
      ),
    }))
    setNotice(null)
  }

  const savePreferences = () => {
    setSavedPreferences(clonePreferences(preferences))
    setNotice({
      type: 'success',
      text: 'Notification preferences saved for this page session. They are not sent to a server or connected to delivery services.',
    })
  }

  const resetPreferences = () => {
    const defaults = createDefaultNotificationPreferences()
    const alreadyDefault = JSON.stringify(preferences) === JSON.stringify(defaults)
    setPreferences(defaults)
    setNotice({
      type: 'info',
      text: alreadyDefault
        ? 'Notification preferences already match the defaults.'
        : 'Defaults restored. Select Save Preferences to confirm them for this page session.',
    })
  }

  return (
    <Card id="notifications" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <BellRing size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Notification settings</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Choose which updates you want and where each alert should appear.</p>
          </div>
        </div>
        <Badge variant="neutral">Local page state</Badge>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {notice && (
          <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>
        )}

        <div className="rounded-brand-sm border border-[#E6EBF0] bg-[#FAFBFC] px-3.5 py-3">
          <p className="text-[10px] leading-5 text-brand-secondary">
            Email, push, and in-app delivery are not connected in this prototype. Preferences remain available while this Settings page is open and are not saved after leaving it.
          </p>
        </div>

        <div className="space-y-3">
          {notificationCategories.map((category) => {
            const counts = getCategoryCounts(category, preferences)
            return (
              <Card as="section" key={category.id} className="overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 sm:px-4">
                  <div>
                    <h3 className="text-[11px] font-bold text-brand-text">{category.title}</h3>
                    <p className="mt-1 text-[9px] leading-4 text-brand-secondary">{category.description}</p>
                    <p className="mt-1 text-[9px] font-semibold text-brand-secondary">
                      {counts.enabled} of {counts.total} channel preferences enabled
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-semibold text-brand-secondary">Enable all</span>
                    <NotificationSwitch
                      id={`enable-all-${category.id}`}
                      label={`Enable all ${category.title}`}
                      checked={counts.allEnabled}
                      onChange={(enabled) => toggleCategory(category, enabled)}
                    />
                  </div>
                </div>

                <div className="border-t border-brand-border px-2.5 sm:px-4">
                  <table className="w-full table-fixed" aria-label={`${category.title} by notification channel`}>
                    <colgroup>
                      <col className="w-[46%]" />
                      <col className="w-[18%]" />
                      <col className="w-[18%]" />
                      <col className="w-[18%]" />
                    </colgroup>
                    <thead>
                      <tr className="h-9 text-[9px] font-semibold text-brand-secondary">
                        <th scope="col" className="text-left">Alert</th>
                        {notificationChannels.map((channel) => (
                          <th key={channel.id} scope="col" className="text-center font-semibold">{channel.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item) => (
                        <tr key={item.id} className="border-t border-[#EEF1F4]">
                          <th scope="row" className="py-2.5 pr-1 text-left text-[10px] font-medium leading-4 text-brand-text">
                            {item.label}
                          </th>
                          {notificationChannels.map((channel) => {
                            const id = `notification-${category.id}-${item.id}-${channel.id}`
                            return (
                              <td key={channel.id} className="py-2 text-center">
                                <NotificationSwitch
                                  id={id}
                                  label={`${item.label} via ${channel.label}`}
                                  checked={preferences[category.id][item.id][channel.id]}
                                  onChange={(enabled) => updatePreference(category.id, item.id, channel.id, enabled)}
                                />
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
          <div className="text-[9px] text-brand-secondary">
            {hasUnsavedChanges ? 'You have unsaved preference changes.' : 'Preferences match the last saved page state.'}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={resetPreferences}>
              <RotateCcw size={13} aria-hidden="true" />
              Reset to defaults
            </Button>
            <Button type="button" onClick={savePreferences} disabled={!hasUnsavedChanges}>
              Save Preferences
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
