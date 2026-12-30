import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AppPreferencesContext } from './appPreferencesContext'
import {
  defaultAppPreferences,
  loadAppPreferences,
  saveAppPreferences,
} from '../services/appPreferences'

function getSystemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function AppPreferencesProvider({ children }) {
  const [initialState] = useState(loadAppPreferences)
  const [preferences, setPreferences] = useState(initialState.preferences)
  const [storageError, setStorageError] = useState(initialState.error)
  const preferencesRef = useRef(initialState.preferences)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)
  const resolvedTheme = preferences.theme === 'system' ? systemTheme : preferences.theme

  const updatePreferences = useCallback((changes) => {
    const next = { ...preferencesRef.current, ...changes }
    preferencesRef.current = next
    setPreferences(next)
    try {
      saveAppPreferences(next)
      setStorageError(null)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'App preferences could not be saved in this browser.')
    }
  }, [])

  const resetPreferences = useCallback(() => {
    updatePreferences({ ...defaultAppPreferences })
  }, [updatePreferences])

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!media) return undefined

    const handleChange = (event) => setSystemTheme(event.matches ? 'dark' : 'light')
    if (media.addEventListener) {
      media.addEventListener('change', handleChange)
      return () => media.removeEventListener('change', handleChange)
    }

    media.addListener(handleChange)
    return () => media.removeListener(handleChange)
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = resolvedTheme
    root.style.colorScheme = resolvedTheme
  }, [resolvedTheme])

  const value = {
    preferences,
    resolvedTheme,
    storageError,
    updatePreferences,
    resetPreferences,
  }

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  )
}
