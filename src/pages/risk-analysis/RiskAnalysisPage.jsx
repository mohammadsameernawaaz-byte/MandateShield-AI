import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  CircleHelp,
  Clock3,
  CreditCard,
  FileSearch,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { Badge, Card } from '../../components/ui'
import {
  averageSignalScore,
  getRiskLevel,
  riskSignals,
} from '../../data/mockRiskAnalysis'

const currency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const categoryIcons = {
  'Subscription price increase': TrendingUp,
  'Unusual transaction': FileSearch,
  'Possible duplicate payment': CreditCard,
  'Recurring payment anomaly': Clock3,
  'Essential payment classification': ShieldCheck,
}

const levelStyles = {
  red: {
    badge: 'danger',
    track: 'bg-red-500',
    surface: 'border-l-red-500',
    score: 'text-red-700',
    icon: 'bg-red-50 text-red-700',
  },
  amber: {
    badge: 'warning',
    track: 'bg-amber-500',
    surface: 'border-l-amber-500',
    score: 'text-amber-700',
    icon: 'bg-amber-50 text-amber-700',
  },
  blue: {
    badge: 'info',
    track: 'bg-blue-600',
    surface: 'border-l-blue-600',
    score: 'text-blue-700',
    icon: 'bg-blue-50 text-blue-700',
  },
  green: {
    badge: 'success',
    track: 'bg-emerald-500',
    surface: 'border-l-emerald-500',
    score: 'text-emerald-700',
    icon: 'bg-emerald-50 text-emerald-700',
  },
}

function RiskScore({ score, level }) {
  const styles = levelStyles[level.color]
  return (
    <div className="w-full max-w-[190px]">
      <div className="flex items-end justify-between">
        <div><span className={`text-[27px] font-bold tracking-tight ${styles.score}`}>{score}</span><span className="ml-1 text-[10px] text-brand-secondary">/ 100</span></div>
        <Badge variant={styles.badge}>{level.label}</Badge>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${styles.track}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

function SignalCard({ signal, reviewed, onReviewed }) {
  const level = getRiskLevel(signal.score)
  const styles = levelStyles[level.color]
  const Icon = categoryIcons[signal.category] || CircleAlert
  const factorTotal = signal.factors.reduce((total, factor) => total + factor.points, 0)

  return (
    <Card className={`overflow-hidden border-l-[3px] ${styles.surface}`}>
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(270px,.92fr)] lg:gap-8">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${styles.icon}`}><Icon size={17} /></div>
              <div className="min-w-0">
                <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-brand-secondary">{signal.category}</div>
                <h2 className="mt-1 text-[13px] font-bold leading-5 text-brand-text">{signal.title}</h2>
                <p className="mt-1 text-[10px] text-brand-secondary">{signal.merchant}</p>
              </div>
            </div>
            <RiskScore score={signal.score} level={level} />
          </div>

          <div className="mt-5 rounded-brand-sm bg-[#F7F8FA] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-text"><CircleHelp size={13} className="text-brand-primary" /> Why this score?</div>
            <p className="mt-1.5 text-[10px] leading-5 text-brand-secondary">{signal.explanation}</p>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[10px] font-bold text-brand-text">Score factors</h3>
              <span className="text-[9px] font-semibold text-brand-secondary">{factorTotal} points total</span>
            </div>
            <div className="space-y-2">
              {signal.factors.map((factor) => (
                <div key={factor.label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 min-w-8 rounded bg-[#EEF3F8] px-1 py-0.5 text-center text-[9px] font-bold text-brand-primary">+{factor.points}</span>
                  <div><div className="text-[9px] font-bold text-brand-text">{factor.label}</div><div className="mt-0.5 text-[9px] leading-4 text-brand-secondary">{factor.detail}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col border-t border-brand-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-brand-text">Supporting transaction evidence</h3>
            <span className="text-[9px] text-brand-secondary">{signal.evidence.length} entries</span>
          </div>
          <div className="mt-2 divide-y divide-[#F1F3F5] rounded-brand-sm border border-brand-border px-3">
            {signal.evidence.map((entry) => (
              <div key={`${entry.date}-${entry.description}`} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0"><div className="truncate text-[9px] font-bold">{entry.description}</div><div className="mt-1 text-[9px] text-brand-secondary">{entry.date}</div></div>
                <div className="shrink-0 text-[9px] font-bold">{entry.amountLabel || currency(entry.amount)}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-brand-sm border border-[#DDE8F0] bg-[#F6F9FC] px-3.5 py-3">
            <div className="text-[9px] font-bold uppercase tracking-wide text-brand-primary">Recommended next action</div>
            <p className="mt-1.5 text-[10px] leading-5 text-brand-text">{signal.nextAction}</p>
            {signal.actionHref && (
              <Link to={signal.actionHref} className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-brand-primary hover:underline">
                {signal.actionLabel} <ArrowRight size={11} />
              </Link>
            )}
          </div>

          <div className="mt-3 flex justify-end">
            <button
              onClick={() => onReviewed(signal.id)}
              disabled={reviewed}
              className={`flex h-8 items-center gap-1.5 rounded-brand-sm border px-3 text-[9px] font-bold ${reviewed ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-brand-border bg-white text-brand-secondary hover:bg-slate-50'}`}
            >
              {reviewed ? <Check size={13} /> : null}
              {reviewed ? 'Reviewed' : 'Mark reviewed'}
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function RiskAnalysisPage() {
  const [reviewedIds, setReviewedIds] = useState([])
  const highPriorityCount = riskSignals.filter((signal) => signal.score >= 75).length
  const reviewedCount = reviewedIds.length
  const scoreLevel = getRiskLevel(averageSignalScore)

  const markReviewed = (id) => {
    setReviewedIds((current) => current.includes(id) ? current : [...current, id])
  }

  return (
    <div className="themed-page risk-page min-h-screen bg-brand-background">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-[13px] font-bold text-brand-text">
            <span className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={17} /></span>
            <span>MandateShield</span>
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-[12px] font-semibold text-brand-secondary hover:text-brand-primary">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to dashboard</span><span className="sm:hidden">Dashboard</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Historical sample signals</div>
            <h1 className="mt-1.5 text-[25px] font-bold tracking-[-0.03em] text-brand-text sm:text-[29px]">Risk analysis</h1>
            <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-brand-secondary">Explore illustrative transaction patterns. Scores are sample review-priority signals, not live findings or fraud probabilities.</p>
          </div>
          <Link to="/upload" className="inline-flex h-9 items-center gap-2 rounded-brand-sm border border-brand-border bg-white px-3 text-[10px] font-bold text-brand-primary hover:bg-slate-50"><FileSearch size={14} /> Try upload demo</Link>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
          <div className="theme-summary-panel relative overflow-hidden rounded-brand-md p-5 sm:p-6">
            <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/10" />
            <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/10" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-300">Average signal score</div>
                <div className="mt-2 flex items-baseline gap-2"><span className="text-[38px] font-bold tracking-[-0.04em]">{averageSignalScore}</span><span className="text-[11px] text-slate-300">/ 100</span><Badge variant={levelStyles[scoreLevel.color].badge}>{scoreLevel.label}</Badge></div>
                <p className="mt-3 max-w-lg text-[10px] leading-5 text-slate-300">Simple average of the {riskSignals.length} illustrative signal scores below. It is not a probability of fraud or a measure of account safety.</p>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-brand-sm border border-white/15 bg-white/10"><ShieldAlert size={20} /></div>
            </div>
            <div className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-[10px] text-slate-200">
              <span><strong className="text-white">{riskSignals.length - reviewedCount}</strong> signals to review</span>
              <span><strong className="text-white">{highPriorityCount}</strong> high-priority signal</span>
              <span>Reviewed <strong className="text-white">{reviewedCount}</strong> of {riskSignals.length}</span>
            </div>
          </div>

          <div className="rounded-brand-md border border-[#F2D9CA] bg-[#FFF9F5] p-5">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-[#FCE9DD] text-[#A34D20]"><CircleAlert size={17} /></div>
              <div><h2 className="text-[12px] font-bold text-[#713D21]">Unusual does not mean fraud</h2><p className="mt-2 text-[10px] leading-5 text-[#865D45]">A score highlights a pattern that differs from the statement sample. Check receipts, merchant records, and pending transactions before deciding what action to take.</p></div>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[#F2D9CA] pt-3 text-[9px] leading-4 text-[#865D45]">
              <CircleHelp size={13} className="shrink-0" />
              <span>Signals are generated from mock statement data for this demo.</span>
            </div>
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div><h2 className="text-[14px] font-bold">Explainable signals</h2><p className="mt-1 text-[10px] text-brand-secondary">Scores are the sum of their visible evidence factors.</p></div>
            <div className="flex flex-wrap gap-2 text-[9px] text-brand-secondary">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />0–29 Low</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-600" />30–59 Moderate</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />60–74 Elevated</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />75–100 High</span>
            </div>
          </div>
          <div className="space-y-3">
            {riskSignals.map((signal) => (
              <SignalCard
                key={signal.id}
                signal={signal}
                reviewed={reviewedIds.includes(signal.id)}
                onReviewed={markReviewed}
              />
            ))}
          </div>
        </section>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border py-5 text-[9px] text-brand-secondary">
          <span>Illustrative financial signals only. Check with the merchant or bank before acting.</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-brand-accent" /> No live bank connection</span>
        </footer>
      </main>
    </div>
  )
}

export { RiskAnalysisPage }
