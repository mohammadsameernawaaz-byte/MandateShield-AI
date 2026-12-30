export const APP_PREFERENCES_KEY = 'mandateshield.app-preferences.v1'

export const defaultAppPreferences = Object.freeze({
  theme: 'system',
  language: 'en',
  currency: 'INR',
  dateFormat: 'DD MMM YYYY',
  timeFormat: '12h',
})

const allowedValues = {
  theme: ['light', 'dark', 'system'],
  language: ['en', 'hi'],
  currency: ['INR', 'USD', 'EUR', 'GBP'],
  dateFormat: ['DD MMM YYYY', 'DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
  timeFormat: ['12h', '24h'],
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function loadAppPreferences() {
  try {
    const raw = window.localStorage.getItem(APP_PREFERENCES_KEY)
    if (!raw) return { preferences: { ...defaultAppPreferences }, error: null }

    const stored = JSON.parse(raw)
    if (!isRecord(stored)) {
      return {
        preferences: { ...defaultAppPreferences },
        error: 'Saved app preferences have an invalid format. Default values are being used.',
      }
    }

    const preferences = { ...defaultAppPreferences }
    let hasInvalidValue = false
    for (const [key, values] of Object.entries(allowedValues)) {
      if (stored[key] === undefined) continue
      if (values.includes(stored[key])) preferences[key] = stored[key]
      else hasInvalidValue = true
    }

    return {
      preferences,
      error: hasInvalidValue
        ? 'Some saved app preference values were invalid. Defaults are being used for those values.'
        : null,
    }
  } catch {
    return {
      preferences: { ...defaultAppPreferences },
      error: 'Saved app preferences could not be read. Default values are being used.',
    }
  }
}

export function saveAppPreferences(preferences) {
  for (const [key, values] of Object.entries(allowedValues)) {
    if (!values.includes(preferences[key])) {
      throw new Error(`The selected ${key} preference is not supported.`)
    }
  }
  window.localStorage.setItem(APP_PREFERENCES_KEY, JSON.stringify(preferences))
}

export function clearAppPreferences() {
  window.localStorage.removeItem(APP_PREFERENCES_KEY)
}
