import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  ShieldCheck,
} from 'lucide-react'
import { Badge, Card } from '../../components/ui'
import {
  availablePaymentMonths,
  paymentCategories,
  upcomingPayments,
} from '../../data/mockUpcomingPayments'

const currency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const dateLabel = (isoDate, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-IN', options)

const monthLabel = (monthValue) => {
  const [year, month] = monthValue.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
}

const toIsoDate = (year, monthIndex, day) =>
  [year, String(monthIndex + 1).padStart(2, '0'), String(day).padStart(2, '0')].join('-')

function MonthlyCalendar({ month, payments, selectedDate, onSelectDate }) {
  const [year, monthNumber] = month.split('-').map(Number)
  const monthIndex = monthNumber - 1
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const numberOfDays = new Date(year, monthIndex + 1, 0).getDate()
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: numberOfDays }, (_, index) => index + 1)]
  while (cells.length % 7 !== 0) cells.push(null)

  const dailyPayments = payments.reduce((byDate, payment) => {
    byDate[payment.date] = [...(byDate[payment.date] || []), payment]
    return byDate
  }, {})

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-brand-border px-4 py-4">
        <div><h2 className="text-[13px] font-bold">Monthly calendar</h2><p className="mt-1 text-[10px] text-brand-secondary">Select a day to narrow the timeline.</p></div>
        <CalendarDays size={17} className="text-brand-secondary" />
      </div>
      <div className="p-3 sm:p-4">
        <div className="grid grid-cols-7 pb-2 text-center text-[9px] font-bold uppercase text-slate-400">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((weekday) => <span key={weekday}>{weekday}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((day, index) => {
            if (!day) return <div key={`empty-${index}`} className="h-[54px] sm:h-[62px]" />
            const isoDate = toIsoDate(year, monthIndex, day)
            const dayPayments = dailyPayments[isoDate] || []
            const active = selectedDate === isoDate
            return (
              <button
                key={isoDate}
                onClick={() => onSelectDate(active ? '' : isoDate)}
                aria-label={`${dateLabel(isoDate, { day: 'numeric', month: 'long' })}${dayPayments.length ? `, ${dayPayments.length} expected payment${dayPayments.length > 1 ? 's' : ''}` : ''}`}
                aria-pressed={active}
                className={`mx-auto flex h-[52px] w-full max-w-[48px] flex-col items-center justify-start rounded-md pt-1.5 text-[10px] ${active ? 'bg-brand-primary text-[#090908]' : dayPayments.length ? 'bg-[#F3F7FA] text-brand-text hover:bg-[#E9F0F6]' : 'text-brand-secondary hover:bg-slate-50'}`}
              >
                <span className="font-semibold">{day}</span>
                <span className="mt-1 flex h-2 items-center gap-0.5">
                  {dayPayments.slice(0, 3).map((payment) => (
                    <span key={payment.id} className={`h-1 w-1 rounded-full ${active ? 'bg-[#090908]' : payment.scheduleType === 'confirmed' ? 'bg-[#10B981]' : 'bg-[#D7B56D]'}`} />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-brand-border pt-3 text-[9px] text-brand-secondary">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-brand-primary" /> Predicted</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> Confirmed mandate</span>
        </div>
      </div>
    </Card>
  )
}

function UpcomingPaymentsPage() {
  const [month, setMonth] = useState(availablePaymentMonths[0] || '')
  const [category, setCategory] = useState('All categories')
  const [selectedDate, setSelectedDate] = useState('')

  const monthPayments = useMemo(
    () => upcomingPayments.filter((payment) => payment.date.startsWith(month)),
    [month],
  )
  const categoryPayments = useMemo(
    () => monthPayments.filter((payment) => category === 'All categories' || payment.category === category),
    [monthPayments, category],
  )
  const visiblePayments = useMemo(
    () => categoryPayments.filter((payment) => !selectedDate || payment.date === selectedDate),
    [categoryPayments, selectedDate],
  )
  const expectedTotal = visiblePayments.reduce((total, payment) => total + payment.amount, 0)
  const confirmedTotal = visiblePayments
    .filter((payment) => payment.scheduleType === 'confirmed')
    .reduce((total, payment) => total + payment.amount, 0)
  const predictedTotal = expectedTotal - confirmedTotal
  const confirmedCount = visiblePayments.filter((payment) => payment.scheduleType === 'confirmed').length
  const predictedCount = visiblePayments.length - confirmedCount

  const setMonthFilter = (value) => {
    setMonth(value)
    setSelectedDate('')
  }

  const shiftMonth = (direction) => {
    const currentIndex = availablePaymentMonths.indexOf(month)
    const nextMonth = availablePaymentMonths[currentIndex + direction]
    if (nextMonth) setMonthFilter(nextMonth)
  }

  return (
    <div className="themed-page upcoming-page min-h-screen bg-brand-background">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="flex items-center gap-2 text-[11px] font-semibold text-brand-secondary hover:text-brand-primary"><ArrowLeft size={15} /> Dashboard</Link>
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={17} /></div>
            <span className="text-[13px] font-bold text-brand-text">MandateShield</span>
          </div>
          <Link to="/subscriptions" className="text-[11px] font-bold text-brand-primary hover:underline">Subscriptions</Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Historical sample calendar</div>
            <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.03em] text-brand-text sm:text-[29px]">Upcoming payments</h1>
            <p className="mt-1.5 text-[12px] text-brand-secondary">Illustrative dates generated from mock records—not live or current payment reminders.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[10px] font-semibold text-brand-secondary">
              <span className="sr-only">Filter by month</span>
              <select value={month} onChange={(event) => setMonthFilter(event.target.value)} className="h-9 rounded-brand-sm border border-brand-border bg-white px-3 text-[11px] font-semibold text-brand-text outline-none focus:border-brand-primary">
                {availablePaymentMonths.map((value) => <option key={value} value={value}>{monthLabel(value)}</option>)}
              </select>
            </label>
            <label className="text-[10px] font-semibold text-brand-secondary">
              <span className="sr-only">Filter by category</span>
              <select value={category} onChange={(event) => { setCategory(event.target.value); setSelectedDate('') }} className="h-9 rounded-brand-sm border border-brand-border bg-white px-3 text-[11px] font-semibold text-brand-text outline-none focus:border-brand-primary">
                <option>All categories</option>
                {paymentCategories.map((paymentCategory) => <option key={paymentCategory}>{paymentCategory}</option>)}
              </select>
            </label>
          </div>
        </div>

        <section className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,.85fr)_minmax(0,.85fr)]">
          <div className="theme-summary-panel rounded-brand-md p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div><div className="text-[10px] font-semibold text-slate-300">{selectedDate ? dateLabel(selectedDate) : monthLabel(month)}</div><h2 className="mt-2 text-[12px] font-semibold text-slate-200">Total expected deductions</h2></div>
              <CalendarDays size={18} className="text-[#9BB1CA]" />
            </div>
            <div className="mt-4 text-[28px] font-bold tracking-tight">{currency(expectedTotal)}</div>
            <div className="mt-2 text-[10px] text-slate-300">{visiblePayments.length} payment{visiblePayments.length === 1 ? '' : 's'} matching your filters</div>
          </div>
          <Card className="flex items-center gap-3 p-5">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-emerald-50 text-emerald-700"><ShieldCheck size={17} /></div>
            <div><div className="text-[10px] font-semibold text-brand-secondary">Confirmed mandate records</div><div className="mt-1 text-[18px] font-bold">{currency(confirmedTotal)}</div><div className="mt-1 text-[9px] text-brand-secondary">{confirmedCount} scheduled item{confirmedCount === 1 ? '' : 's'}</div></div>
          </Card>
          <Card className="flex items-center gap-3 p-5">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><Clock3 size={17} /></div>
            <div><div className="text-[10px] font-semibold text-brand-secondary">Predicted from patterns</div><div className="mt-1 text-[18px] font-bold">{currency(predictedTotal)}</div><div className="mt-1 text-[9px] text-brand-secondary">{predictedCount} predicted payment{predictedCount === 1 ? '' : 's'}</div></div>
          </Card>
        </section>

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(330px,.82fr)]">
          <section>
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-4 sm:px-5">
                <div><h2 className="text-[13px] font-bold">Upcoming payment timeline</h2><p className="mt-1 text-[10px] text-brand-secondary">{selectedDate ? `Payments on ${dateLabel(selectedDate)}` : `Expected in ${monthLabel(month)}`}</p></div>
                {selectedDate && <button onClick={() => setSelectedDate('')} className="text-[10px] font-bold text-brand-primary">Clear day</button>}
              </div>

              {visiblePayments.length ? (
                <div className="divide-y divide-[#F1F3F5]">
                  {visiblePayments.map((payment) => (
                    <div key={payment.id} className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(150px,1.1fr)_minmax(90px,.65fr)_minmax(110px,.75fr)_minmax(130px,.85fr)_minmax(90px,.6fr)] sm:items-center sm:px-5">
                      <div className="flex items-center gap-3">
                        <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${payment.scheduleType === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-[#EEF3F8] text-brand-primary'}`}>
                          <span className="text-[9px] font-bold">{new Date(`${payment.date}T12:00:00`).getDate()}</span>
                        </div>
                        <div><div className="text-[11px] font-bold">{payment.merchant}</div><div className="mt-1 text-[9px] text-brand-secondary">{payment.frequency} deduction</div></div>
                      </div>
                      <div><div className="text-[9px] text-brand-secondary">Expected amount</div><div className="mt-1 text-[11px] font-bold">{currency(payment.amount)}</div></div>
                      <div><div className="text-[9px] text-brand-secondary">{payment.scheduleType === 'confirmed' ? 'Confirmed date' : 'Predicted date'}</div><div className="mt-1 text-[10px] font-semibold">{dateLabel(payment.date, { day: 'numeric', month: 'short' })}</div></div>
                      <div><div className="text-[9px] text-brand-secondary">Category</div><div className="mt-1 text-[10px] font-semibold">{payment.category}</div></div>
                      <div className="flex items-center justify-between gap-2 sm:block sm:text-right"><div className="text-[9px] text-brand-secondary">Confidence</div><Badge variant={payment.scheduleType === 'confirmed' ? 'success' : payment.confidence === 'High' ? 'info' : 'neutral'}>{payment.confidence}</Badge></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-5 py-12 text-center">
                  <CalendarDays size={22} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-[11px] font-semibold text-brand-text">No payments match this selection.</p>
                  <p className="mt-1 text-[10px] text-brand-secondary">Try another date or category.</p>
                </div>
              )}
            </Card>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button onClick={() => shiftMonth(-1)} disabled={availablePaymentMonths.indexOf(month) === 0} className="grid h-8 w-8 place-items-center rounded-brand-sm border border-brand-border bg-white text-brand-secondary disabled:opacity-40" aria-label="Previous month"><ChevronLeft size={16} /></button>
                <h2 className="min-w-[140px] text-center text-[13px] font-bold">{monthLabel(month)}</h2>
                <button onClick={() => shiftMonth(1)} disabled={availablePaymentMonths.indexOf(month) === availablePaymentMonths.length - 1} className="grid h-8 w-8 place-items-center rounded-brand-sm border border-brand-border bg-white text-brand-secondary disabled:opacity-40" aria-label="Next month"><ChevronRight size={16} /></button>
              </div>
              <span className="text-[9px] text-brand-secondary">Calendar view</span>
            </div>
            <MonthlyCalendar
              month={month}
              payments={categoryPayments}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
            <div className="mt-4 flex items-start gap-2 rounded-brand-sm border border-brand-border bg-white px-3.5 py-3 text-[10px] leading-5 text-brand-secondary">
              <CircleHelp size={14} className="mt-0.5 shrink-0 text-brand-primary" />
              <p>Predicted dates are estimates from recurring activity. A confirmed label refers to illustrative mock mandate data, not live bank verification.</p>
            </div>
          </section>
        </div>

        <footer className="mt-6 flex items-center justify-between border-t border-brand-border py-5 text-[9px] text-brand-secondary">
          <span>Payment dates and amounts are illustrative mock data.</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-brand-accent" /> No live bank connection</span>
        </footer>
      </main>
    </div>
  )
}

export { UpcomingPaymentsPage }
