import { useState } from 'react'
import {
  Activity,
  BellRing,
  CalendarClock,
  Copy,
  RotateCcw,
  ShieldAlert,
  Store,
  Repeat2,
} from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { SettingsNotice } from './SettingsNotice'
import {
  createDefaultProtectionPreferences,
  protectionFeatures,
  protectionSensitivityOptions,
} from '../../data/mockProtectionPreferences'

const featureIcons = {
  shield: ShieldAlert,
  merchant: Store,
  duplicate: Copy,
  repeat: Repeat2,
  calendar: CalendarClock,
  activity: Activity,
}

const maximumLimit = 10000000
const maximumLimitLabel = '₹1,00,00,000'

function clonePreferences(preferences) {
  return { ...preferences, features: { ...preferences.features } }
}

function ProtectionToggle({ checked, feature, onChange }) {
  const id = `protection-${feature.id}`
  const Icon = featureIcons[feature.icon]

  return (
    <div className={`rounded-brand-sm border p-3.5 transition-colors sm:p-4 ${checked ? 'border-[#C9D8E6] bg-[#F7FAFC]' : 'border-brand-border bg-white'}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm ${checked ? 'bg-[#E8F0F7] text-brand-primary' : 'bg-slate-100 text-brand-secondary'}`}>
          <Icon size={16} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <label htmlFor={id} className="cursor-pointer text-[11px] font-bold leading-5 text-brand-text">
              {feature.title}
            </label>
            <label htmlFor={id} className="inline-flex shrink-0 cursor-pointer items-center rounded-full p-1 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-accent">
              <input
                id={id}
                type="checkbox"
                role="switch"
                aria-label={feature.title}
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-5 w-9 items-center rounded-full bg-slate-200 transition-colors after:absolute after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent peer-focus-visible:ring-offset-2"
              />
            </label>
          </div>
          <p className="mt-1 text-[10px] leading-5 text-brand-secondary">{feature.description}</p>
          <div className="mt-2">
            <Badge variant={checked ? 'success' : 'neutral'}>{checked ? 'Preference enabled' : 'Preference off'}</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}

function CurrencyLimit({ id, label, description, value, error, onChange }) {
  return (
    <label htmlFor={id} className="block">
      <span className="block text-[11px] font-bold text-brand-text">{label}</span>
      <span className="mt-1 block min-h-10 text-[10px] leading-5 text-brand-secondary">{description}</span>
      <span className={`mt-2 flex h-10 items-center rounded-brand-sm border bg-white focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-accent/20 ${error ? 'border-red-300' : 'border-brand-border'}`}>
        <span aria-hidden="true" className="pl-3 text-[12px] font-semibold text-brand-secondary">₹</span>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          max={maximumLimit}
          step="0.01"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
          className="h-full min-w-0 flex-1 rounded-r-brand-sm bg-transparent px-2.5 text-[12px] font-semibold text-brand-text outline-none"
        />
        <span className="pr-3 text-[9px] text-brand-secondary">INR</span>
      </span>
      {error
        ? <span id={`${id}-error`} className="mt-1.5 block text-[10px] text-red-700">{error}</span>
        : <span id={`${id}-hint`} className="mt-1.5 block text-[9px] text-brand-secondary">Enter an amount from ₹0 to {maximumLimitLabel}.</span>}
    </label>
  )
}

export function ProtectionPreferencesSection() {
  const [preferences, setPreferences] = useState(createDefaultProtectionPreferences)
  const [savedPreferences, setSavedPreferences] = useState(createDefaultProtectionPreferences)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const hasUnsavedChanges = JSON.stringify(preferences) !== JSON.stringify(savedPreferences)
  const enabledCount = protectionFeatures.filter((feature) => preferences.features[feature.id]).length

  const updatePreference = (field, value) => {
    setPreferences((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: null }))
    setNotice(null)
  }

  const updateFeature = (featureId, enabled) => {
    setPreferences((current) => ({
      ...current,
      features: { ...current.features, [featureId]: enabled },
    }))
    setNotice(null)
  }

  const validateLimits = () => {
    const nextErrors = {}
    for (const [field, label] of [
      ['monthlyBudget', 'Monthly recurring payment budget'],
      ['recurringPaymentThreshold', 'Maximum recurring payment alert threshold'],
    ]) {
      const value = preferences[field].trim()
      const amount = Number(value)
      if (!value || !Number.isFinite(amount) || amount < 0 || amount > maximumLimit) {
        nextErrors[field] = `${label} must be between ₹0 and ${maximumLimitLabel}.`
      }
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const savePreferences = (event) => {
    event.preventDefault()
    setNotice(null)
    if (!validateLimits()) {
      setNotice({ type: 'error', text: 'Review the highlighted amount fields before saving.' })
      return
    }

    setSavedPreferences(clonePreferences(preferences))
    setNotice({
      type: 'success',
      text: 'Protection preferences saved for this page session only. Detection is not live or connected to your bank.',
    })
  }

  const resetPreferences = () => {
    const defaults = createDefaultProtectionPreferences()
    const alreadyDefault = JSON.stringify(preferences) === JSON.stringify(defaults)
    setPreferences(defaults)
    setErrors({})
    setNotice({
      type: 'info',
      text: alreadyDefault
        ? 'Protection preferences already match the sample defaults.'
        : 'Sample defaults restored. Save to confirm them for this page session.',
    })
  }

  return (
    <Card id="protection-preferences" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <ShieldAlert size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Protection preferences</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Choose the financial activity signals and thresholds you want to review.</p>
          </div>
        </div>
        <Badge variant="neutral">Local page state</Badge>
      </div>

      <form onSubmit={savePreferences} noValidate className="space-y-5 p-4 sm:p-5">
        {notice && (
          <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>
        )}

        <section aria-labelledby="protection-summary-heading" className="rounded-brand-sm border border-[#DCE6EE] bg-[#F7FAFC] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-white text-brand-primary">
                <BellRing size={17} aria-hidden="true" />
              </div>
              <div>
                <h3 id="protection-summary-heading" className="text-[11px] font-bold text-brand-text">Protection configuration</h3>
                <p className="mt-1 text-[10px] leading-5 text-brand-secondary">
                  {enabledCount} of {protectionFeatures.length} detection and alert preferences enabled
                </p>
              </div>
            </div>
            <Badge variant={enabledCount > 0 ? 'success' : 'neutral'}>
              {enabledCount > 0 ? 'Preferences active' : 'All preferences off'}
            </Badge>
          </div>
          <p className="mt-3 border-t border-[#E3EAF0] pt-3 text-[9px] leading-5 text-brand-secondary">
            These settings describe what a future analysis could flag. They do not monitor live bank activity, block transactions, or cancel mandates.
          </p>
        </section>

        <section aria-labelledby="detection-preferences-heading">
          <div className="mb-3">
            <h3 id="detection-preferences-heading" className="text-[11px] font-bold text-brand-text">Detection and alert preferences</h3>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Each enabled item is a review preference, not an automatic bank action.</p>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2">
            {protectionFeatures.map((feature) => (
              <ProtectionToggle
                key={feature.id}
                feature={feature}
                checked={preferences.features[feature.id]}
                onChange={(enabled) => updateFeature(feature.id, enabled)}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="limits-heading" className="border-t border-brand-border pt-4">
          <div className="mb-3">
            <h3 id="limits-heading" className="text-[11px] font-bold text-brand-text">Recurring payment limits</h3>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Sample INR thresholds for future summaries and alerts. They do not enforce spending limits.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <CurrencyLimit
              id="monthly-recurring-budget"
              label="Monthly recurring payment budget"
              description="Your preferred monthly amount for recurring payments. A future report could show when predicted payments exceed it."
              value={preferences.monthlyBudget}
              error={errors.monthlyBudget}
              onChange={(value) => updatePreference('monthlyBudget', value)}
            />
            <CurrencyLimit
              id="recurring-payment-threshold"
              label="Maximum recurring payment alert threshold"
              description="Flag an individual recurring payment above this amount for review."
              value={preferences.recurringPaymentThreshold}
              error={errors.recurringPaymentThreshold}
              onChange={(value) => updatePreference('recurringPaymentThreshold', value)}
            />
          </div>
        </section>

        <fieldset className="border-t border-brand-border pt-4">
          <legend className="text-[11px] font-bold text-brand-text">Risk alert sensitivity</legend>
          <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Choose how broadly a future analysis should surface possible risks.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {protectionSensitivityOptions.map((option) => (
              <label
                key={option.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-brand-sm border p-3 transition-colors focus-within:ring-2 focus-within:ring-brand-accent/30 ${
                  preferences.sensitivity === option.id
                    ? 'border-brand-primary bg-[#F7FAFC]'
                    : 'border-brand-border bg-white hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="protection-sensitivity"
                  value={option.id}
                  checked={preferences.sensitivity === option.id}
                  onChange={() => updatePreference('sensitivity', option.id)}
                  className="mt-0.5 accent-[#142D4E]"
                />
                <span>
                  <span className="block text-[10px] font-bold text-brand-text">{option.label}</span>
                  <span className="mt-1 block text-[9px] leading-4 text-brand-secondary">{option.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
          <p className="text-[9px] text-brand-secondary">
            {hasUnsavedChanges ? 'You have unsaved protection preference changes.' : 'Preferences match the last saved page state.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={resetPreferences}>
              <RotateCcw size={13} aria-hidden="true" />
              Reset preferences
            </Button>
            <Button type="submit" disabled={!hasUnsavedChanges}>
              Save Protection Settings
            </Button>
          </div>
        </div>
      </form>
    </Card>
  )
}
