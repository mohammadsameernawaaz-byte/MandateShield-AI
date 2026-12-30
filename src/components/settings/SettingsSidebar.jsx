import {
  Bell,
  CircleHelp,
  Database,
  LockKeyhole,
  LogOut,
  ReceiptText,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const navigation = [
  { id: 'account', label: 'Account', icon: UserRound },
  { id: 'security', label: 'Security', icon: LockKeyhole },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'protection-preferences', label: 'Protection Preferences', icon: ShieldCheck },
  { id: 'financial-data', label: 'Financial Data', icon: ReceiptText },
  { id: 'privacy-data', label: 'Privacy & Data', icon: Database },
  { id: 'app-preferences', label: 'App Preferences', icon: SlidersHorizontal },
  { id: 'help-support', label: 'Help & Support', icon: CircleHelp },
]

export function SettingsSidebar({ activeSection, isOpen, onSelect, onLogout }) {
  return (
    <aside
      id="settings-sidebar"
      aria-label="Settings navigation"
      className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-brand-border bg-white transition-transform duration-200 motion-reduce:transition-none lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <Link to="/dashboard" className="flex h-[72px] items-center gap-3 border-b border-brand-border px-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-accent">
        <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white">
          <ShieldCheck size={19} strokeWidth={2} />
        </div>
        <span className="text-[15px] font-bold tracking-[-0.02em] text-brand-text">MandateShield</span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 py-6" aria-label="Settings sections">
        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
          Settings
        </div>
        <ul className="space-y-1">
          {navigation.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => onSelect(id)}
                  className={`flex min-h-10 w-full items-center gap-3 rounded-brand-sm px-3 text-left text-[12px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                    isActive
                      ? 'bg-[#EEF3F8] text-brand-primary'
                      : 'text-brand-secondary hover:bg-slate-50 hover:text-brand-text'
                  }`}
                >
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-brand-border px-3 py-2">
        <Link
          to="/subscriptions"
          className="flex h-10 items-center gap-3 rounded-brand-sm px-3 text-[12px] font-semibold text-brand-secondary transition-colors hover:bg-slate-50 hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        >
          <ReceiptText size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>Subscriptions</span>
        </Link>
      </div>

      <div className="border-t border-brand-border p-3">
        <button
          type="button"
          onClick={onLogout}
          className="flex h-10 w-full items-center gap-3 rounded-brand-sm px-3 text-left text-[12px] font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        >
          <LogOut size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  )
}
