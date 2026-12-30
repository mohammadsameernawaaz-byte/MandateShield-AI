import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  CreditCard,
  FileUp,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Upload,
  UserRound,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Badge, Button, Card } from '../../components/ui'
import {
  dashboardSummary,
  monthlySpending,
  priceIncreases,
  recentTransactions,
  riskAlerts,
  subscriptionCategories,
  upcomingPayments,
} from '../../data/mockDashboard'
import {
  clearMockSession,
  loadMockSession,
  loadUserSettings,
} from '../../services/settingsStorage'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, href: '#overview' },
  { label: 'Transactions', icon: CreditCard, href: '#transactions' },
  { label: 'Subscriptions', icon: TrendingUp, href: '#subscriptions' },
  { label: 'Upcoming Payments', icon: CalendarDays, href: '#upcoming-payments' },
  { label: 'Risk Analysis', icon: ShieldAlert, href: '#risk-analysis' },
  { label: 'Settings', icon: Settings, href: '#settings' },
]

function BrandMark() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white">
        <ShieldCheck size={19} />
      </div>
      <div>
        <div className="text-[14px] font-bold leading-4 text-brand-text">MandateShield</div>
        <div className="mt-0.5 text-[9px] font-bold tracking-[0.11em] text-brand-secondary">FINANCIAL MONITORING</div>
      </div>
    </Link>
  )
}

function Sidebar({ open, onClose, onUpload }) {
  return (
    <>
      {open && (
        <button
          aria-label="Close dashboard navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#142D4E]/30 lg:hidden"
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col border-r border-brand-border bg-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[72px] items-center border-b border-brand-border px-5">
          <BrandMark />
          <button onClick={onClose} className="ml-auto text-brand-secondary lg:hidden" aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="px-4 pt-6">
          <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Workspace</div>
          <nav aria-label="Dashboard navigation">
            {navItems.slice(0, 5).map(({ label, icon: Icon, href }, index) => (
              <Link
                key={label}
                to={
                  label === 'Subscriptions'
                    ? '/subscriptions'
                    : label === 'Upcoming Payments'
                      ? '/upcoming'
                      : label === 'Risk Analysis'
                        ? '/risk-analysis'
                      : href
                }
                onClick={onClose}
                className={`mb-1 flex min-h-10 items-center gap-3 rounded-brand-sm px-3 text-[12px] font-semibold ${index === 0 ? 'bg-[#EEF3F8] text-brand-primary' : 'text-brand-secondary hover:bg-slate-50 hover:text-brand-text'}`}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{label}</span>
                {label === 'Risk Analysis' && riskAlerts.length > 0 && (
                  <span className="ml-auto rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-red-600">{riskAlerts.length}</span>
                )}
              </Link>
            ))}
          </nav>
          <div className="mb-2 mt-7 px-2 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Manage</div>
          <button onClick={onUpload} className="flex h-10 w-full items-center gap-3 rounded-brand-sm px-3 text-left text-[12px] font-semibold text-brand-secondary hover:bg-slate-50 hover:text-brand-text">
            <FileUp size={17} strokeWidth={1.8} />
            Upload Statement
          </button>
          <Link to="/settings" onClick={onClose} className="mt-1 flex h-10 items-center gap-3 rounded-brand-sm px-3 text-[12px] font-semibold text-brand-secondary hover:bg-slate-50 hover:text-brand-text">
            <Settings size={17} strokeWidth={1.8} /> Settings
          </Link>
        </div>
        <div className="mt-auto border-t border-brand-border p-4">
          <div className="rounded-brand-md bg-[#F4F7FA] p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-bold text-brand-primary"><ShieldCheck size={15} /> Statement analysis</div>
            <p className="mt-2 text-[10px] leading-5 text-brand-secondary">Using uploaded statements only. No live bank connection.</p>
          </div>
          <Link to="/#faq" onClick={onClose} className="mt-3 flex h-9 w-full items-center gap-2 rounded-brand-sm px-2 text-[11px] font-semibold text-brand-secondary hover:bg-slate-50">
            <CircleHelp size={15} /> Help & support
          </Link>
        </div>
      </aside>
    </>
  )
}

function Metric({ label, value, supporting, icon: Icon, accent, id }) {
  return (
    <Card id={id} className="relative min-h-[145px] overflow-hidden p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="text-[11px] font-semibold text-brand-secondary">{label}</div>
        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm ${accent}`}><Icon size={16} /></div>
      </div>
      <div className="mt-4 text-[24px] font-bold tracking-[-0.03em] text-brand-text sm:text-[27px]">{value}</div>
      <div className="mt-1.5 text-[10px] text-brand-secondary">{supporting}</div>
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-brand-primary/50 to-transparent" />
    </Card>
  )
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-brand-sm border border-brand-border bg-white px-3 py-2 shadow-lg">
      <div className="text-[10px] text-brand-secondary">{label || payload[0].name}</div>
      <div className="mt-1 text-[12px] font-bold">{formatCurrency(payload[0].value)}</div>
    </div>
  )
}

function DashboardPage() {
  const navigate = useNavigate()
  const [accountState] = useState(() => {
    try {
      const saved = loadUserSettings()
      const session = loadMockSession()
      const user = saved?.profile || session?.user
      return {
        profile: {
          fullName: user?.fullName || user?.name || 'Sameer Patel',
          email: user?.email || 'sameer.patel@example.com',
        },
        period: saved?.account.defaultPeriod || '6 months',
        notice: '',
      }
    } catch (error) {
      return {
        profile: { fullName: 'Sameer Patel', email: 'sameer.patel@example.com' },
        period: '6 months',
        notice: error instanceof Error ? error.message : 'Account preferences could not be loaded.',
      }
    }
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [profileNotice, setProfileNotice] = useState(accountState.notice)
  const [profile] = useState(accountState.profile)
  const [period, setPeriod] = useState(accountState.period)
  const monthsToShow = period === '3 months' ? 3 : monthlySpending.length
  const spendingTrend = useMemo(() => monthlySpending.slice(-monthsToShow), [monthsToShow])
  const upcomingTotal = useMemo(
    () => upcomingPayments.reduce((total, payment) => total + payment.amount, 0),
    [],
  )

  const exportTransactions = () => {
    const rows = [
      ['Merchant', 'Category', 'Date', 'Amount (INR)', 'Status'],
      ...recentTransactions.map(({ merchant, category, date, amount, status }) => [merchant, category, date, amount, status]),
    ]
    const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'mandateshield-transactions.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const dismissMenus = () => {
    setNotificationsOpen(false)
    setProfileOpen(false)
  }

  const handleSignOut = () => {
    try {
      clearMockSession()
      navigate('/login')
    } catch (error) {
      setProfileNotice(error instanceof Error ? error.message : 'Could not clear the mock session.')
    }
  }

  return (
    <div className="min-h-screen bg-brand-background">
      <Sidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} onUpload={() => navigate('/upload')} />
      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center border-b border-brand-border bg-white px-4 sm:px-6 lg:px-8">
          <button onClick={() => setMobileMenuOpen(true)} className="mr-3 text-brand-secondary lg:hidden" aria-label="Open dashboard navigation"><Menu size={21} /></button>
          <div className="hidden text-[11px] text-brand-secondary sm:block">Personal account <span className="mx-1.5 text-slate-300">/</span> <span className="font-bold text-brand-text">Overview</span></div>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false) }} className="relative grid h-9 w-9 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-50" aria-label="Notifications" aria-expanded={notificationsOpen}>
                <Bell size={17} />
                {riskAlerts.length > 0 && <span className="absolute right-[7px] top-[6px] h-2 w-2 rounded-full border border-white bg-red-500" />}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 top-11 z-50 w-[290px] rounded-brand-md border border-brand-border bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between border-b border-brand-border pb-2"><span className="text-[12px] font-bold">Notifications</span><Badge variant="danger">{riskAlerts.length} new</Badge></div>
                  {riskAlerts.map((alert) => <div key={alert.id} className="border-b border-[#F1F3F5] py-3 last:border-0"><div className="text-[11px] font-bold">{alert.title}</div><div className="mt-1 text-[10px] text-brand-secondary">{alert.date}</div></div>)}
                  <Link to="/risk-analysis" onClick={dismissMenus} className="mt-1 block text-[10px] font-bold text-brand-primary">Review all alerts</Link>
                </div>
              )}
            </div>
            <div className="relative">
              <button onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false) }} className="flex h-9 items-center gap-2 rounded-full pl-1 pr-1 sm:rounded-brand-sm sm:border sm:border-brand-border sm:pl-1.5 sm:pr-2.5" aria-expanded={profileOpen} aria-label="Open user profile menu">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EAF0F6] text-brand-primary"><UserRound size={15} /></span>
                <span className="hidden text-left sm:block"><span className="block text-[10px] font-bold">{profile.fullName}</span><span className="block text-[9px] text-brand-secondary">Personal</span></span>
                <ChevronDown size={13} className="hidden text-brand-secondary sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-11 z-50 w-48 rounded-brand-md border border-brand-border bg-white p-2 shadow-xl">
                  <div className="border-b border-brand-border px-2 py-2"><div className="text-[11px] font-bold">{profile.fullName}</div><div className="mt-0.5 text-[9px] text-brand-secondary">{profile.email}</div></div>
                  {profileNotice && <p role="alert" className="px-2 py-1 text-[9px] text-red-700">{profileNotice}</p>}
                  <Link to="/settings" onClick={dismissMenus} className="mt-1 flex items-center gap-2 rounded px-2 py-2 text-[11px] text-brand-secondary hover:bg-slate-50"><Settings size={14} /> Settings</Link>
                  <button onClick={handleSignOut} className="flex w-full items-center gap-2 rounded px-2 py-2 text-left text-[11px] text-brand-secondary hover:bg-slate-50"><LogOut size={14} /> Sign out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main id="overview" className="mx-auto max-w-[1390px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {(notificationsOpen || profileOpen) && <button className="fixed inset-0 z-20 cursor-default" aria-label="Close menus" onClick={dismissMenus} />}
          <section className="relative z-10 mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Tuesday, 30 June 2026</div>
              <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.035em] text-brand-text sm:text-[29px]">Good afternoon, {profile.fullName.split(/\s+/)[0]}.</h1>
              <p className="mt-1.5 text-[12px] text-brand-secondary">Your recurring payments and account activity at a glance.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={exportTransactions} className="hidden sm:inline-flex"><ArrowDownRight size={14} /> Export</Button>
              <Button size="sm" onClick={() => navigate('/upload')}><Upload size={14} /> Upload statement</Button>
            </div>
          </section>

          <section aria-label="Financial summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Monthly recurring expenses" value={formatCurrency(dashboardSummary.monthlyRecurringExpenses)} supporting="Across all detected mandates" icon={CreditCard} accent="bg-[#EEF3F8] text-brand-primary" />
            <Metric label="Active subscriptions" value={dashboardSummary.activeSubscriptions} supporting="Entertainment and shopping" icon={TrendingUp} accent="bg-emerald-50 text-emerald-700" id="subscriptions" />
            <Metric label="Upcoming payments" value={dashboardSummary.upcomingPayments} supporting={`${formatCurrency(upcomingTotal)} scheduled in July`} icon={CalendarDays} accent="bg-amber-50 text-amber-700" />
            <Metric label="Potential savings" value={formatCurrency(dashboardSummary.potentialSavings)} supporting="Charges flagged for review" icon={ArrowDownRight} accent="bg-rose-50 text-rose-700" />
          </section>

          <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,.75fr)]">
            <Card className="min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Monthly recurring spending</h2><p className="mt-1 text-[10px] text-brand-secondary">Statement-detected payments · INR</p></div>
                <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Spending chart period" className="h-8 rounded-brand-sm border border-brand-border bg-white px-2.5 text-[10px] font-semibold text-brand-secondary outline-none focus:border-brand-primary"><option>6 months</option><option>3 months</option></select>
              </div>
              <div className="h-[245px] px-2 py-4 sm:h-[270px] sm:px-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spendingTrend} margin={{ top: 6, right: 12, left: 0, bottom: 0 }}>
                    <defs><linearGradient id="spendingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#142D4E" stopOpacity={0.16} /><stop offset="100%" stopColor="#142D4E" stopOpacity={0.01} /></linearGradient></defs>
                    <CartesianGrid stroke="#EDF0F3" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 9 }} tickFormatter={(value) => `₹${Math.round(value / 1000)}k`} width={38} domain={['dataMin - 500', 'dataMax + 500']} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="amount" stroke="#142D4E" strokeWidth={2.2} fill="url(#spendingFill)" activeDot={{ r: 4, fill: '#10B981', stroke: '#fff', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="min-w-0">
              <div className="border-b border-brand-border px-4 py-4 sm:px-5">
                <h2 className="text-[13px] font-bold">Subscription category breakdown</h2>
                <p className="mt-1 text-[10px] text-brand-secondary">Monthly recurring by category</p>
              </div>
              <div className="flex flex-col items-center gap-3 px-4 py-3 sm:flex-row sm:justify-around sm:gap-1">
                <div className="h-[190px] w-full max-w-[215px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={subscriptionCategories} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke="none">
                        {subscriptionCategories.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                      </Pie>
                      <Tooltip content={<ChartTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full max-w-[220px] space-y-3 pb-2">
                  {subscriptionCategories.map(({ name, value, color }) => (
                    <div key={name} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                      <span className="flex-1 text-[10px] text-brand-secondary">{name}</span>
                      <span className="text-[10px] font-bold text-brand-text">{formatCurrency(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>

          <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(320px,.8fr)_minmax(0,1.2fr)]">
            <Card id="upcoming-payments" className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Upcoming payment timeline</h2><p className="mt-1 text-[10px] text-brand-secondary">Scheduled from your statement pattern</p></div>
                <Badge variant="neutral">July</Badge>
              </div>
              <div className="px-4 py-1 sm:px-5">
                {upcomingPayments.map((payment, index) => {
                  const date = new Date(`${payment.date}T12:00:00`)
                  return (
                    <div key={payment.id} className="relative flex min-h-[65px] items-center gap-3">
                      {index < upcomingPayments.length - 1 && <span className="absolute bottom-0 left-[15px] top-[39px] w-px bg-slate-200" />}
                      <div className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#DDE5ED] bg-white text-[9px] font-bold text-brand-primary">{date.getDate()}</div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[11px] font-bold">{payment.name}</div>
                        <div className="mt-1 text-[9px] text-brand-secondary">{date.toLocaleDateString('en-IN', { month: 'short', weekday: 'short' })} · {payment.kind === 'loan' ? 'Loan repayment' : payment.category}</div>
                      </div>
                      <div className="text-[11px] font-bold">{formatCurrency(payment.amount)}</div>
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center justify-between border-t border-brand-border bg-[#FAFBFC] px-4 py-3 sm:px-5">
                <span className="text-[10px] text-brand-secondary">Expected total</span>
                <span className="text-[11px] font-bold">{formatCurrency(upcomingTotal)}</span>
              </div>
            </Card>

            <Card id="transactions" className="min-w-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Recent transactions</h2><p className="mt-1 text-[10px] text-brand-secondary">Latest processed statement activity</p></div>
                <button onClick={exportTransactions} className="flex items-center gap-1 text-[10px] font-bold text-brand-primary">Export <ArrowRight size={12} /></button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[510px] text-left">
                  <thead><tr className="h-9 border-b border-[#F1F3F5] text-[9px] font-bold uppercase tracking-[0.06em] text-slate-400"><th className="px-4 sm:px-5">Merchant</th><th className="px-3">Date</th><th className="px-3">Category</th><th className="px-4 text-right sm:px-5">Amount</th></tr></thead>
                  <tbody className="divide-y divide-[#F1F3F5]">
                    {recentTransactions.map((transaction) => (
                      <tr key={transaction.id} className="h-[51px] hover:bg-[#FAFBFC]">
                        <td className="px-4 sm:px-5"><div className="flex items-center gap-2.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#EEF3F8] text-[9px] font-bold text-brand-primary">{transaction.merchant.split(' ').map((word) => word[0]).slice(0, 2).join('')}</span><span className="text-[10px] font-bold">{transaction.merchant}</span></div></td>
                        <td className="px-3 text-[9px] text-brand-secondary">{transaction.date}</td>
                        <td className="px-3"><Badge variant="neutral">{transaction.category}</Badge></td>
                        <td className="px-4 text-right text-[10px] font-bold sm:px-5">{formatCurrency(transaction.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </section>

          <section id="risk-analysis" className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(290px,.8fr)]">
            <div className="overflow-hidden rounded-brand-md border border-[#F1D4BD] bg-[#FFF9F4]">
              <div className="flex items-start gap-3 border-b border-[#F1D4BD] px-4 py-4 sm:px-5">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#FDEBDD] text-[#B45309]"><AlertTriangle size={16} /></div>
                <div><h2 className="text-[13px] font-bold text-[#78350F]">Financial risk alerts</h2><p className="mt-1 text-[10px] text-[#9A5A31]">Review these statement signals before the next billing cycle.</p></div>
                <Badge variant="warning" className="ml-auto">{riskAlerts.length} open</Badge>
              </div>
              <div className="divide-y divide-[#F1D4BD]">
                {riskAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-3 px-4 py-4 sm:px-5">
                    <AlertCircle size={15} className={`mt-0.5 shrink-0 ${alert.severity === 'danger' ? 'text-red-600' : 'text-amber-600'}`} />
                    <div className="min-w-0 flex-1"><div className="text-[11px] font-bold text-brand-text">{alert.title}</div><p className="mt-1 text-[10px] leading-5 text-brand-secondary">{alert.description}</p></div>
                    <div className="shrink-0 text-right"><div className="text-[10px] font-bold">{formatCurrency(alert.amount)}</div><div className="mt-1 text-[9px] text-brand-secondary">{alert.date}</div></div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="overflow-hidden">
              <div className="flex items-start justify-between border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Subscription price increases</h2><p className="mt-1 text-[10px] text-brand-secondary">Changes detected against previous statements</p></div>
                <TrendingUp size={17} className="text-[#B45309]" />
              </div>
              <div className="px-4 py-1 sm:px-5">
                {priceIncreases.map((increase) => (
                  <div key={increase.id} className="flex items-center gap-3 py-4">
                    <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-[#EEF3F8] text-[10px] font-bold text-brand-primary">{increase.merchant.split(' ').map((word) => word[0]).slice(0, 2).join('')}</div>
                    <div className="min-w-0 flex-1"><div className="text-[11px] font-bold">{increase.merchant}</div><div className="mt-1 text-[9px] text-brand-secondary">{increase.cadence} · detected {increase.detectedDate}</div></div>
                    <div className="text-right"><div className="text-[11px] font-bold text-[#B45309]">+{formatCurrency(increase.currentAmount - increase.previousAmount)}</div><div className="mt-1 text-[9px] text-brand-secondary">{formatCurrency(increase.previousAmount)} → {formatCurrency(increase.currentAmount)}</div></div>
                  </div>
                ))}
                <div className="flex items-center gap-3 border-t border-[#F1F3F5] py-4">
                  <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-emerald-50 text-emerald-700"><Search size={16} /></div>
                  <div className="min-w-0 flex-1"><div className="text-[11px] font-bold">Review other renewals</div><div className="mt-1 text-[9px] text-brand-secondary">Compare upcoming charges at a glance</div></div>
                  <a href="#upcoming-payments" className="text-[10px] font-bold text-brand-primary">Review <ArrowRight size={12} className="ml-0.5 inline" /></a>
                </div>
              </div>
            </Card>
          </section>

          <footer id="settings" className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border py-5 text-[9px] text-brand-secondary">
            <span>Demo account · Data shown is illustrative and statement-derived mock data.</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-brand-accent" /> No live bank connection</span>
          </footer>
        </main>
      </div>
    </div>
  )
}

export { DashboardPage }
