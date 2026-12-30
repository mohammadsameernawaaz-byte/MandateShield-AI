import { copyDefaultUserSettings } from '../data/mockSettings'
import { clearAppPreferences } from './appPreferences'

const SETTINGS_KEY = 'mandateshield.user-settings.v1'
const SESSION_KEY = 'mandateshield.mock-session.v1'

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function loadUserSettings() {
  const raw = window.localStorage.getItem(SETTINGS_KEY)
  if (!raw) return null

  let stored
  try {
    stored = JSON.parse(raw)
  } catch {
    throw new Error('Saved settings could not be read. Clear local settings to continue.')
  }

  if (!isRecord(stored)) {
    throw new Error('Saved settings have an invalid format. Clear local settings to continue.')
  }

  const defaults = copyDefaultUserSettings()
  return {
    profile: { ...defaults.profile, ...(isRecord(stored.profile) ? stored.profile : {}) },
    account: { ...defaults.account, ...(isRecord(stored.account) ? stored.account : {}) },
    notifications: { ...defaults.notifications, ...(isRecord(stored.notifications) ? stored.notifications : {}) },
  }
}

export function saveUserSettings(settings) {
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

export function saveUserProfile(profile) {
  const settings = loadUserSettings() || copyDefaultUserSettings()
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, profile }))
}

export function clearLocalUserData() {
  window.localStorage.removeItem(SETTINGS_KEY)
  window.localStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(SESSION_KEY)
  clearAppPreferences()
}

export function saveMockSession(session, remember) {
  clearMockSession()
  const storage = remember ? window.localStorage : window.sessionStorage
  storage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function loadMockSession() {
  const raw = window.localStorage.getItem(SESSION_KEY) || window.sessionStorage.getItem(SESSION_KEY)
  if (!raw) return null

  let session
  try {
    session = JSON.parse(raw)
  } catch {
    throw new Error('The saved mock session could not be read. Sign out and sign in again.')
  }

  if (!isRecord(session) || !isRecord(session.user)) {
    throw new Error('The saved mock session is invalid. Sign out and sign in again.')
  }
  return session
}

export function clearMockSession() {
  window.localStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(SESSION_KEY)
}
