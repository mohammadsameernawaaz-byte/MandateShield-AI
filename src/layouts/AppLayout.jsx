import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  AlertTriangle,
  CircleHelp,
  LayoutDashboard,
  Menu,
  ReceiptText,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserRound,
  X,
} from 'lucide-react'
import { Button } from '../components/ui'

const navigation = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/subscriptions', label: 'Subscriptions', icon: RefreshCw },
  { to: '/alerts', label: 'Alerts', icon: AlertTriangle },
]

function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white">
        <ShieldCheck size={20} strokeWidth={2.2} />
      </div>
      <div>
        <div className="text-[15px] font-bold leading-4 text-brand-text">MandateShield</div>
        <div className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-brand-secondary">STATEMENT ANALYSIS</div>
      </div>
    </div>
  )
}

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-brand-background">
      {menuOpen && (
        <button
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/20 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[232px] flex-col border-r border-brand-border bg-white transition-transform lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[72px] items-center px-5">
          <Brand />
          <button
            className="ml-auto text-brand-secondary lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4" aria-label="Primary navigation">
          <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Workspace
          </div>
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `mb-1 flex h-10 items-center gap-3 rounded-brand-sm px-3 text-[13px] font-semibold ${
                  isActive
                    ? 'bg-[#EEF3F8] text-brand-primary'
                    : 'text-brand-secondary hover:bg-slate-50 hover:text-brand-text'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-brand-border p-3">
          <button className="flex h-10 w-full items-center gap-3 rounded-brand-sm px-3 text-[13px] font-semibold text-brand-secondary hover:bg-slate-50">
            <CircleHelp size={18} /> Help & support
          </button>
          <button className="flex h-10 w-full items-center gap-3 rounded-brand-sm px-3 text-[13px] font-semibold text-brand-secondary hover:bg-slate-50">
            <Settings size={18} /> Settings
          </button>
        </div>
      </aside>

      <div className="lg:pl-[232px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-brand-border bg-white px-4 lg:px-8">
          <button
            className="mr-3 text-brand-secondary lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
              Sign in
            </Button>
            <button
              className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-[#EAF0F6] text-brand-primary"
              aria-label="Profile"
            >
              <UserRound size={17} />
            </button>
          </div>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
