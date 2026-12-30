import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, Button, Card } from '../../components/ui'
import { AccountSettingsSection } from '../../components/settings/AccountSettingsSection'
import { AppPreferencesSettingsSection } from '../../components/settings/AppPreferencesSettingsSection'
import { FinancialDataSettingsSection } from '../../components/settings/FinancialDataSettingsSection'
import { HelpSupportSettingsSection } from '../../components/settings/HelpSupportSettingsSection'
import { PrivacyDataSettingsSection } from '../../components/settings/PrivacyDataSettingsSection'
import { SettingsLayout } from '../../components/settings/SettingsLayout'
import { SettingsDialog } from '../../components/settings/SettingsDialog'
import { SettingsNotice } from '../../components/settings/SettingsNotice'
import { NotificationsSettingsSection } from '../../components/settings/NotificationsSettingsSection'
import { ProtectionPreferencesSection } from '../../components/settings/ProtectionPreferencesSection'
import { SecuritySettingsSection } from '../../components/settings/SecuritySettingsSection'
import { copyDefaultUserSettings, mockAccountInformation } from '../../data/mockSettings'
import { mockFinancialStatements } from '../../data/mockFinancialStatements'
import { useAppPreferences } from '../../contexts/useAppPreferences'
import {
  clearLocalUserData,
  clearMockSession,
  loadMockSession,
  loadUserSettings,
  saveUserProfile,
  saveUserSettings,
} from '../../services/settingsStorage'

const settingsSectionIds = [
  'account',
  'security',
  'notifications',
  'protection-preferences',
  'financial-data',
  'privacy-data',
  'app-preferences',
  'help-support',
]

export function SettingsPage() {
  const navigate = useNavigate()
  const { resetPreferences: resetAppPreferences } = useAppPreferences()
  const [initialState] = useState(() => {
    try {
      const saved = loadUserSettings()
      const session = loadMockSession()
      const defaults = copyDefaultUserSettings()
      return {
        settings: saved || {
          ...defaults,
          profile: session?.user
            ? {
                ...defaults.profile,
                fullName: session.user.name || defaults.profile.fullName,
                email: session.user.email || defaults.profile.email,
              }
            : defaults.profile,
        },
        notice: null,
      }
    } catch (error) {
      return {
        settings: copyDefaultUserSettings(),
        notice: {
          type: 'error',
          text: error instanceof Error ? error.message : 'Local account settings could not be loaded.',
        },
      }
    }
  })
  const [settings, setSettings] = useState(initialState.settings)
  const [statements, setStatements] = useState(mockFinancialStatements)
  const [notice, setNotice] = useState(initialState.notice)
  const [activeSection, setActiveSection] = useState('account')
  const pendingSectionRef = useRef(null)
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false)

  useEffect(() => {
    const sections = settingsSectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter(Boolean)
    let frameId = 0
    const clearPendingSection = () => {
      pendingSectionRef.current = null
    }
    const updateActiveSection = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const pendingSectionId = pendingSectionRef.current
        if (pendingSectionId) {
          const pendingSection = sections.find((section) => section.id === pendingSectionId)
          const pendingTop = pendingSection?.getBoundingClientRect().top
          if (pendingTop === undefined || pendingTop < 0 || pendingTop > window.innerHeight * 0.2) return
          pendingSectionRef.current = null
        }

        const anchor = window.innerHeight * 0.25
        let currentSection = sections[0]
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= anchor) currentSection = section
        })
        if (currentSection) setActiveSection(currentSection.id)
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    window.addEventListener('wheel', clearPendingSection, { passive: true })
    window.addEventListener('touchstart', clearPendingSection, { passive: true })
    updateActiveSection()
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('wheel', clearPendingSection)
      window.removeEventListener('touchstart', clearPendingSection)
    }
  }, [])

  const selectSection = (sectionId) => {
    pendingSectionRef.current = sectionId
    setActiveSection(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const saveAccountProfile = (profile) => {
    saveUserProfile(profile)
    setSettings((current) => ({ ...current, profile }))
  }

  const updateDashboardPeriod = (defaultPeriod) => {
    const updatedSettings = {
      ...settings,
      account: { ...settings.account, defaultPeriod },
    }
    setSettings(updatedSettings)
    try {
      saveUserSettings(updatedSettings)
      return ''
    } catch (error) {
      return error instanceof Error ? error.message : 'Dashboard preference could not be saved in this browser.'
    }
  }

  const clearSavedData = () => {
    try {
      resetAppPreferences()
      clearLocalUserData()
      setSettings(copyDefaultUserSettings())
      setNotice({ type: 'success', text: 'Saved preferences and the mock session were removed from this browser.' })
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'Local data could not be cleared.' })
    }
  }

  const signOut = () => {
    try {
      clearMockSession()
      navigate('/login')
    } catch (error) {
      setNotice({ type: 'error', text: error instanceof Error ? error.message : 'Could not clear the mock session.' })
    }
  }

  const confirmSidebarLogout = () => {
    setLogoutConfirmationOpen(false)
    signOut()
  }

  const initials = settings.profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <SettingsLayout
      activeSection={activeSection}
      initials={initials}
      onLogout={() => setLogoutConfirmationOpen(true)}
      onSectionSelect={selectSection}
      profileName={settings.profile.fullName || 'Your account'}
    >
      <div className="mb-6">
        <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Account workspace</div>
        <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.03em] text-brand-text sm:text-[29px]">Settings</h1>
        <p className="mt-1.5 text-[12px] text-brand-secondary">Manage your account, security and financial protection.</p>
      </div>

      <Card className="mb-5 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#EAF0F6] text-[12px] font-bold text-brand-primary">
            {initials || 'SP'}
          </div>
          <div className="min-w-0">
            <div className="truncate text-[12px] font-bold text-brand-text">{settings.profile.fullName || 'Your name'}</div>
            <div className="mt-1 truncate text-[10px] text-brand-secondary">{settings.profile.email || 'Your email'}</div>
          </div>
          <Badge variant="neutral" className="ml-auto shrink-0">Personal account</Badge>
        </div>
      </Card>

      <AccountSettingsSection
        accountInfo={mockAccountInformation}
        onNavigateToSecurity={() => selectSection('security')}
        onSaveProfile={saveAccountProfile}
        profile={settings.profile}
      />

      <SecuritySettingsSection onSignOut={signOut} />
      <NotificationsSettingsSection />
      <ProtectionPreferencesSection />
      <FinancialDataSettingsSection statements={statements} setStatements={setStatements} />
      <PrivacyDataSettingsSection
        accountPreferences={settings.account}
        onClearLocalData={clearSavedData}
        onDeleteStatements={() => setStatements([])}
        onNavigateToAccount={() => selectSection('account')}
        onNavigateToFinancialData={() => selectSection('financial-data')}
        profile={settings.profile}
        statements={statements}
      />
      <AppPreferencesSettingsSection
        dashboardPeriod={settings.account.defaultPeriod}
        onDashboardPeriodChange={updateDashboardPeriod}
      />

      {notice && (
        <SettingsNotice type={notice.type} className="mb-5 text-[11px]">{notice.text}</SettingsNotice>
      )}

      <HelpSupportSettingsSection profile={settings.profile} />

      {logoutConfirmationOpen && (
        <SettingsDialog
          title="Log out of MandateShield?"
          description="This clears the mock sign-in for this browser and returns to the login screen. No server session or remote devices are connected in this prototype."
          tone="info"
          onClose={() => setLogoutConfirmationOpen(false)}
          actions={(
            <>
              <Button type="button" variant="secondary" onClick={() => setLogoutConfirmationOpen(false)}>Cancel</Button>
              <Button type="button" variant="danger" onClick={confirmSidebarLogout}>Log out</Button>
            </>
          )}
        />
      )}

      <footer className="mt-6 border-t border-brand-border py-5 text-[9px] text-brand-secondary">MandateShield prototype · Preferences are stored locally only.</footer>
    </SettingsLayout>
  )
}
