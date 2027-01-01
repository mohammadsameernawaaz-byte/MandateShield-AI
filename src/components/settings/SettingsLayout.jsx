import { useState } from 'react'
import { SettingsHeader } from './SettingsHeader'
import { SettingsSidebar } from './SettingsSidebar'

export function SettingsLayout({ activeSection, children, initials, onLogout, onSectionSelect, profileName }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const selectSection = (sectionId) => {
    onSectionSelect(sectionId)
    setMenuOpen(false)
  }

  const requestLogout = () => {
    setMenuOpen(false)
    onLogout()
  }

  return (
    <div className="settings-page min-h-screen bg-brand-background">
      {menuOpen && (
        <button
          type="button"
          aria-label="Close settings navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/25 lg:hidden"
        />
      )}

      <SettingsSidebar
        activeSection={activeSection}
        isOpen={menuOpen}
        onLogout={requestLogout}
        onSelect={selectSection}
      />

      <div className="min-h-screen lg:pl-[264px]">
        <SettingsHeader
          initials={initials}
          isMenuOpen={menuOpen}
          onMenuToggle={() => setMenuOpen((open) => !open)}
          profileName={profileName}
        />
        <main className="mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
