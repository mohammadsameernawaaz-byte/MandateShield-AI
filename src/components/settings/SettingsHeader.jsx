import { Menu, ShieldCheck, X } from 'lucide-react'

export function SettingsHeader({ initials, isMenuOpen, onMenuToggle, profileName }) {
  return (
    <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between border-b border-brand-border bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={isMenuOpen ? 'Close settings navigation' : 'Open settings navigation'}
          aria-controls="settings-sidebar"
          aria-expanded={isMenuOpen}
          onClick={onMenuToggle}
          className="grid h-9 w-9 place-items-center rounded-brand-sm text-brand-secondary transition-colors hover:bg-slate-100 hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:hidden"
        >
          {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className="flex items-center gap-2 text-[12px] font-semibold text-brand-secondary">
          <ShieldCheck size={15} className="text-brand-primary" aria-hidden="true" />
          <span>Account workspace</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5" role="group" aria-label={`Signed in as ${profileName}`}>
        <div className="hidden text-right sm:block">
          <div className="text-[11px] font-semibold text-brand-text">{profileName}</div>
          <div className="mt-0.5 text-[9px] text-brand-secondary">Personal account</div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-[#EAF0F6] text-[11px] font-bold text-brand-primary">
          {initials || 'MS'}
        </div>
      </div>
    </header>
  )
}
