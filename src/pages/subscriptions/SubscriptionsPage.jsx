import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  Info,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react'
import { Badge, Card } from '../../components/ui'
import {
  essentialPayments,
  getMonthlyEquivalent,
  mockSubscriptions,
} from '../../data/mockSubscriptions'

const currency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const dateLabel = (isoDate, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-IN', options)

function RiskBadge({ status }) {
  const variant = status === 'Price increase' ? 'warning' : 'success'
  return <Badge variant={variant}>{status}</Badge>
}

function SubscriptionDetails({ subscription, usage, onUsageChange, onClose }) {
  const monthlyCost = getMonthlyEquivalent(subscription.amount, subscription.frequency)
  const possibleSavings = usage === 'unused' ? monthlyCost : 0
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#142D4E]/35 px-4 py-6" role="dialog" aria-modal="true" aria-labelledby="subscription-details-title">
      <Card className="max-h-full w-full max-w-[560px] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 flex items-center border-b border-brand-border bg-white px-5 py-4">
          <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-[#EEF3F8] text-[12px] font-bold text-brand-primary">{subscription.initials}</div>
          <div className="ml-3"><h2 id="subscription-details-title" className="text-[14px] font-bold">{subscription.merchant}</h2><p className="mt-0.5 text-[10px] text-brand-secondary">{subscription.frequency} · {currency(subscription.amount)}</p></div>
          <button onClick={onClose} className="ml-auto grid h-8 w-8 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-50" aria-label="Close subscription details"><X size={17} /></button>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-brand-sm bg-[#F7F8FA] p-3"><div className="text-[9px] font-bold uppercase tracking-wide text-brand-secondary">Last payment</div><div className="mt-1.5 text-[11px] font-bold">{dateLabel(subscription.lastPayment)}</div></div>
            <div className="rounded-brand-sm bg-[#F7F8FA] p-3"><div className="text-[9px] font-bold uppercase tracking-wide text-brand-secondary">Predicted next payment</div><div className="mt-1.5 text-[11px] font-bold">{dateLabel(subscription.nextPayment)}</div></div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between"><h3 className="text-[11px] font-bold">Price history</h3><RiskBadge status={subscription.riskStatus} /></div>
            <div className="divide-y divide-[#F1F3F5] rounded-brand-sm border border-brand-border px-3">
              {subscription.priceHistory.slice().reverse().map((entry) => (
                <div key={entry.date} className="flex items-center justify-between py-2.5">
                  <span className="text-[10px] text-brand-secondary">{dateLabel(entry.date)}</span>
                  <span className="text-[10px] font-bold">{currency(entry.amount)}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-1.5"><h3 className="text-[11px] font-bold">Do you use this subscription?</h3><CircleHelp size={13} className="text-brand-secondary" /></div>
            <p className="mb-3 text-[10px] leading-5 text-brand-secondary">Your answer updates this page’s sample estimate only. It is not saved, and no payment can be canceled or changed here.</p>
            <div className="grid grid-cols-3 gap-2">
              {['used', 'unused', 'unsure'].map((choice) => (
                <button
                  key={choice}
                  onClick={() => onUsageChange(subscription.id, choice)}
                  aria-pressed={usage === choice}
                  className={`h-9 rounded-brand-sm border text-[10px] font-bold capitalize ${usage === choice ? 'border-brand-primary bg-[#EEF3F8] text-brand-primary' : 'border-brand-border bg-white text-brand-secondary hover:bg-slate-50'}`}
                >
                  {usage === choice && <Check size={12} className="mr-1 inline" />}
                  {choice}
                </button>
              ))}
            </div>
            {usage === 'unused' && (
              <p className="mt-3 rounded-brand-sm bg-emerald-50 px-3 py-2 text-[10px] text-emerald-800">
                Estimated potential savings: <strong>{currency(possibleSavings)} per month</strong>. This is an estimate, not a cancellation.
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}

function SubscriptionRow({ subscription, usage, onOpen }) {
  const changed = subscription.priceHistory.some((entry, index, history) =>
    index > 0 && entry.amount > history[index - 1].amount,
  )

  return (
    <article className="grid gap-3 border-b border-[#F1F3F5] px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(160px,1.15fr)_minmax(95px,.7fr)_minmax(130px,.95fr)_minmax(130px,.95fr)_minmax(130px,.95fr)] sm:items-center sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-[11px] font-bold text-brand-primary">{subscription.initials}</div>
        <div className="min-w-0"><div className="truncate text-[11px] font-bold">{subscription.merchant}</div><div className="mt-1 text-[9px] text-brand-secondary">{subscription.frequency} payment</div></div>
      </div>
      <div><div className="text-[11px] font-bold">{currency(subscription.amount)}</div><div className="mt-1 text-[9px] text-brand-secondary">{subscription.frequency}</div></div>
      <div><div className="text-[9px] text-brand-secondary">Last payment</div><div className="mt-1 text-[10px] font-semibold">{dateLabel(subscription.lastPayment)}</div></div>
      <div><div className="text-[9px] text-brand-secondary">Predicted next</div><div className="mt-1 text-[10px] font-semibold">{dateLabel(subscription.nextPayment, { day: 'numeric', month: 'short' })}</div></div>
      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <div className="flex flex-col items-start gap-1 sm:items-end">
          <RiskBadge status={subscription.riskStatus} />
          <span className={`text-[9px] font-semibold capitalize ${usage === 'unused' ? 'text-emerald-700' : usage === 'used' ? 'text-brand-secondary' : 'text-amber-700'}`}>
            Marked {usage}
          </span>
          {changed && <span className="text-[9px] text-amber-700">Price history changed</span>}
        </div>
        <button onClick={() => onOpen(subscription)} className="flex h-8 shrink-0 items-center gap-1 rounded-brand-sm border border-brand-border px-2.5 text-[10px] font-bold text-brand-primary hover:bg-slate-50">
          Details <ChevronRight size={13} />
        </button>
      </div>
    </article>
  )
}

function SubscriptionsPage() {
  const [usageById, setUsageById] = useState(() =>
    Object.fromEntries(mockSubscriptions.map(({ id }) => [id, 'unsure'])),
  )
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')
  const activeCount = mockSubscriptions.length
  const increaseCount = mockSubscriptions.filter((subscription) => subscription.riskStatus === 'Price increase').length
  const recentSubscriptions = mockSubscriptions.filter((subscription) => subscription.detectedAt >= '2026-06-01')
  const potentialSavings = mockSubscriptions.reduce(
    (total, subscription) => total + (usageById[subscription.id] === 'unused' ? getMonthlyEquivalent(subscription.amount, subscription.frequency) : 0),
    0,
  )
  const visibleSubscriptions = filter === 'Price increases'
    ? mockSubscriptions.filter((subscription) => subscription.riskStatus === 'Price increase')
    : filter === 'Recently detected'
      ? recentSubscriptions
      : mockSubscriptions

  const changeUsage = (id, usage) => {
    setUsageById((current) => ({ ...current, [id]: usage }))
  }

  return (
    <div className="subscriptions-page min-h-screen bg-brand-background">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="flex items-center gap-2 text-[11px] font-semibold text-brand-secondary hover:text-brand-primary"><ArrowLeft size={15} /> Dashboard</Link>
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={17} /></div>
            <span className="text-[13px] font-bold text-brand-text">MandateShield</span>
          </div>
          <Link to="/upcoming" className="text-[11px] font-bold text-brand-primary hover:underline">Upcoming payments</Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Payment management</div>
            <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.03em] text-brand-text sm:text-[29px]">Subscriptions & recurring payments</h1>
            <p className="mt-1.5 text-[12px] text-brand-secondary">Illustrative subscription records from the June 2026 sample; no live account or statement is connected.</p>
          </div>
          <Link to="/upload" className="inline-flex h-9 items-center gap-2 rounded-brand-sm bg-brand-primary px-3.5 text-[11px] font-bold text-white hover:bg-[#1B3A61]"><CreditCard size={14} /> Try upload demo</Link>
        </div>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Subscription summary">
          <Card className="p-4">
            <div className="flex items-center justify-between text-[10px] font-semibold text-brand-secondary"><span>Active subscriptions</span><RefreshCw size={15} className="text-brand-primary" /></div>
            <div className="mt-3 text-[24px] font-bold">{activeCount}</div>
            <div className="mt-1 text-[9px] text-brand-secondary">Detected recurring services</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between text-[10px] font-semibold text-brand-secondary"><span>Price increases</span><TrendingUp size={15} className="text-amber-600" /></div>
            <div className="mt-3 text-[24px] font-bold">{increaseCount}</div>
            <div className="mt-1 text-[9px] text-brand-secondary">Changes found in price history</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between text-[10px] font-semibold text-brand-secondary"><span>Recently detected</span><Clock3 size={15} className="text-emerald-700" /></div>
            <div className="mt-3 text-[24px] font-bold">{recentSubscriptions.length}</div>
            <div className="mt-1 text-[9px] text-brand-secondary">Historical sample · June 2026</div>
          </Card>
          <div className="rounded-brand-md border border-[#CDEADF] bg-[#F0FAF6] p-4">
            <div className="flex items-center justify-between text-[10px] font-semibold text-emerald-800"><span>Potential monthly savings</span><ArrowDownRight size={15} /></div>
            <div className="mt-3 text-[24px] font-bold text-emerald-900">{currency(potentialSavings)}</div>
            <div className="mt-1 text-[9px] text-emerald-800">Only includes items you mark unused</div>
          </div>
        </section>

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(290px,.75fr)]">
          <section id="active-subscriptions">
            <Card className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Detected recurring payments</h2><p className="mt-1 text-[10px] text-brand-secondary">Last and predicted dates are based on observed statement patterns.</p></div>
                <label className="flex items-center gap-2 text-[10px] text-brand-secondary">
                  <span className="sr-only">Filter subscriptions</span>
                  <select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-8 rounded-brand-sm border border-brand-border bg-white px-2.5 text-[10px] font-semibold text-brand-secondary outline-none focus:border-brand-primary">
                    <option>All</option><option>Price increases</option><option>Recently detected</option>
                  </select>
                </label>
              </div>
              <div className="hidden grid-cols-[minmax(160px,1.15fr)_minmax(95px,.7fr)_minmax(130px,.95fr)_minmax(130px,.95fr)_minmax(130px,.95fr)] border-b border-[#F1F3F5] px-5 py-2.5 text-[9px] font-bold uppercase tracking-[0.06em] text-slate-400 sm:grid">
                <span>Merchant</span><span>Amount</span><span>Last payment</span><span>Next payment</span><span className="text-right">Risk / usage</span>
              </div>
              {visibleSubscriptions.length > 0 ? visibleSubscriptions.map((subscription) => (
                <SubscriptionRow
                  key={subscription.id}
                  subscription={subscription}
                  usage={usageById[subscription.id]}
                  onOpen={setSelected}
                />
              )) : (
                <div className="p-8 text-center text-[11px] text-brand-secondary">No subscriptions match this filter.</div>
              )}
              <div className="flex items-start gap-2 border-t border-brand-border bg-[#FAFBFC] px-4 py-3.5 text-[10px] leading-5 text-brand-secondary sm:px-5">
                <Info size={14} className="mt-0.5 shrink-0 text-brand-primary" />
                <p>Usage starts as “Unsure”. We do not assume a subscription is unused; mark one yourself to include its amount in potential savings.</p>
              </div>
            </Card>

            <Card className="mt-5 overflow-hidden">
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Essential payments</h2><p className="mt-1 text-[10px] text-brand-secondary">Core commitments tracked separately from subscriptions.</p></div>
                <Badge variant="neutral">{essentialPayments.length} payments</Badge>
              </div>
              <div className="grid divide-y divide-[#F1F3F5] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {essentialPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-[#F1F5F9] text-brand-secondary">{payment.id === 'home-loan' ? <CreditCard size={16} /> : <ShieldCheck size={16} />}</div>
                    <div className="min-w-0 flex-1"><div className="truncate text-[11px] font-bold">{payment.merchant}</div><div className="mt-1 text-[9px] text-brand-secondary">{payment.frequency} · Next {dateLabel(payment.nextPayment, { day: 'numeric', month: 'short' })}</div></div>
                    <div className="text-right"><div className="text-[11px] font-bold">{currency(payment.amount)}</div><div className="mt-1 text-[9px] text-emerald-700">{payment.riskStatus}</div></div>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          <aside className="space-y-5">
            <div className="overflow-hidden rounded-brand-md border border-[#F2DFB6] bg-[#FFFCF5]">
              <div className="flex items-start gap-2.5 border-b border-[#F2DFB6] px-4 py-4">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#FFF2D6] text-amber-700"><ArrowUpRight size={16} /></div>
                <div><h2 className="text-[12px] font-bold text-[#713F12]">Price increases</h2><p className="mt-1 text-[9px] leading-4 text-[#8A5A24]">Review changes before the next renewal.</p></div>
              </div>
              <div className="divide-y divide-[#F2DFB6] px-4">
                {mockSubscriptions.filter((subscription) => subscription.riskStatus === 'Price increase').map((subscription) => {
                  const previous = subscription.priceHistory[subscription.priceHistory.length - 2]
                  return (
                    <button key={subscription.id} onClick={() => setSelected(subscription)} className="flex w-full items-center gap-3 py-3.5 text-left">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-white text-[10px] font-bold text-brand-primary">{subscription.initials}</div>
                      <div className="min-w-0 flex-1"><div className="truncate text-[10px] font-bold">{subscription.merchant}</div><div className="mt-1 text-[9px] text-[#8A5A24]">{currency(previous?.amount || 0)} → {currency(subscription.amount)}</div></div>
                      <ChevronRight size={14} className="shrink-0 text-[#8A5A24]" />
                    </button>
                  )
                })}
              </div>
            </div>

            <Card className="overflow-hidden">
              <div className="border-b border-brand-border px-4 py-4">
                <div className="flex items-center gap-2"><div className="grid h-7 w-7 place-items-center rounded-brand-sm bg-emerald-50 text-emerald-700"><CalendarDays size={15} /></div><h2 className="text-[12px] font-bold">Recently detected</h2></div>
                <p className="mt-1.5 text-[9px] text-brand-secondary">Illustrative patterns from June 2026</p>
              </div>
              <div className="divide-y divide-[#F1F3F5] px-4">
                {recentSubscriptions.map((subscription) => (
                  <button key={subscription.id} onClick={() => setSelected(subscription)} className="flex w-full items-center gap-3 py-3 text-left">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-[10px] font-bold text-brand-primary">{subscription.initials}</div>
                    <div className="min-w-0 flex-1"><div className="truncate text-[10px] font-bold">{subscription.merchant}</div><div className="mt-1 text-[9px] text-brand-secondary">Detected {dateLabel(subscription.detectedAt, { day: 'numeric', month: 'short' })}</div></div>
                    <span className="text-[10px] font-bold">{currency(subscription.amount)}</span>
                  </button>
                ))}
              </div>
            </Card>

            <div className="rounded-brand-md border border-brand-border bg-white p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold text-brand-primary"><ShieldAlert size={15} /> Risk status is a prompt to review</div>
              <p className="mt-2 text-[10px] leading-5 text-brand-secondary">A price change or irregular pattern is not automatically fraud. Review the statement details and decide what needs action.</p>
            </div>
          </aside>
        </div>

        <footer className="mt-6 flex items-center justify-between border-t border-brand-border py-5 text-[9px] text-brand-secondary">
          <span>Illustrative statement-derived mock data.</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-brand-accent" /> No live bank connection</span>
        </footer>
      </main>
      {selected && (
        <SubscriptionDetails
          subscription={selected}
          usage={usageById[selected.id]}
          onUsageChange={changeUsage}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}

export { SubscriptionsPage }
