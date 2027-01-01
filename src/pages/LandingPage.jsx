import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  CreditCard,
  FileText,
  Search,
  ShieldCheck,
  TrendingUp,
  Upload,
  X,
  Zap,
} from 'lucide-react'
import { Badge, Button, Card } from '../components/ui'
import {
  dashboardSummary,
  priceIncreases,
  recurringItems,
  riskAlerts,
} from '../data/mockDashboard'

const currentYear = new Date().getFullYear()

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const features = [
  {
    icon: RefreshIcon,
    title: 'Recurring payment review',
    text: 'A future statement-analysis service could group subscriptions and regular deductions.',
  },
  {
    icon: TrendingUp,
    title: 'Price change signals',
    text: 'Example alerts show how a familiar charge increase could be presented.',
  },
  {
    icon: Zap,
    title: 'Unusual activity review',
    text: 'Sample data illustrates how timing, amounts, and merchant details might be reviewed.',
  },
]

const samplePriceIncrease = priceIncreases[0]
const sampleNextPayment = recurringItems.find((item) => item.id === 'netflix')
const sampleDuplicateCharge = riskAlerts.find((alert) => alert.id === 'duplicate-charge')

function RefreshIcon(props) {
  return <CreditCard {...props} />
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-1.96c-3.14.68-3.8-1.32-3.8-1.32-.51-1.31-1.25-1.66-1.25-1.66-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.16 1.71 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.42.11-2.98 0 0 .95-.3 3.1 1.15a10.75 10.75 0 0 1 5.64 0c2.14-1.45 3.1-1.15 3.1-1.15.61 1.56.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.33-2.63 5.29-5.14 5.56.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D7B56D]">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[clamp(1.75rem,4vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-brand-text">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[14px] leading-7 text-brand-secondary sm:text-[15px]">{description}</p>
      )}
    </div>
  )
}

export function LandingPage() {
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    if (!hash) return

    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    })

    return () => cancelAnimationFrame(frame)
  }, [hash])

  const scrollTo = (id) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById(id)?.scrollIntoView({ behavior })
    setMobileOpen(false)
  }

  const faqs = [
    ['Is MandateShield a bank or account aggregator?', 'No. MandateShield is a statement analysis concept. This demo does not connect to banks or transmit financial data.'],
    ['Which statement formats can I try?', 'The demo accepts PDF and CSV files for local type-and-size checks only. It does not read or analyze their contents.'],
    ['What happens to a selected statement?', 'The file stays in your browser and is not uploaded or analyzed. Settings can add its filename and format as page-session metadata.'],
    ['Can MandateShield cancel a subscription?', 'MandateShield can help identify and surface recurring charges. It should not cancel mandates or move money without a separate, explicit action and the required bank controls.'],
    ['Does the demo analyze my actual statement?', 'No. The upload flow does not read or send file contents, and any results shown are illustrative sample figures, not findings from your statement.'],
    ['Do I need to share my bank login?', 'No. MandateShield does not connect to your bank or ask for login credentials.'],
    ['What is the maximum statement file size?', 'The demo accepts one PDF or CSV file at a time, up to 10 MB.'],
    ['Are the potential savings guaranteed?', 'No. Figures shown in the demo are illustrative examples, not guaranteed outcomes or financial advice.'],
  ]

  return (
    <div className="landing-page min-h-screen overflow-hidden bg-[#F3F7FC]">
      <header className="landing-header sticky top-0 z-50 border-b border-brand-border/90 bg-[#090908]">
        <div className="mx-auto flex h-[72px] max-w-[1180px] items-center px-5 sm:px-7 lg:px-8">
          <button onClick={() => scrollTo('top')} className="flex items-center gap-2.5" aria-label="MandateShield home">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={20} /></div>
            <div className="text-left">
              <div className="text-[15px] font-bold leading-4 text-brand-primary">MandateShield</div>
              <div className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-brand-secondary">SAMPLE DATA DEMO</div>
            </div>
          </button>

          <nav className="ml-auto hidden items-center gap-7 md:flex" aria-label="Landing navigation">
            <button onClick={() => scrollTo('features')} className="landing-nav-link text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">Features</button>
            <button onClick={() => scrollTo('how-it-works')} className="landing-nav-link text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">How it works</button>
            <button onClick={() => scrollTo('security')} className="landing-nav-link text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">Demo limits</button>
          </nav>
          <div className="ml-7 hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Demo sign-in</Button>
            <Button size="sm" onClick={() => navigate('/register')}>Start demo</Button>
          </div>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="ml-auto text-brand-secondary md:hidden" aria-label="Toggle navigation">
            {mobileOpen ? <X size= {22} /> : <span className="block h-[18px] w-[22px] border-y-[5px] border-y-brand-secondary" />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="border-t border-brand-border bg-white px-5 py-4 md:hidden">
            {[
              ['Features', 'features'],
              ['How it works', 'how-it-works'],
              ['Demo limits', 'security'],
              ['FAQ', 'faq'],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block h-11 w-full text-left text-[13px] font-semibold text-brand-secondary">{label}</button>
            ))}
            <Button className="mt-2 w-full" onClick={() => navigate('/register')}>Start demo</Button>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="landing-hero relative grid min-h-[calc(100svh-72px)] place-items-center border-b border-[#D6E2F0] bg-white">
          <div className="landing-hero__spotlight" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 py-12 sm:px-7 sm:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-10">
            <div className="landing-reveal landing-hero-copy relative z-10 max-w-xl">
              <span className="mb-6 inline-flex h-7 items-center rounded-full bg-[#EAF2FB] px-2.5 text-[10px] font-bold text-[#1769D2]">
                Built for everyday financial clarity
              </span>
              <h1 className="font-serif text-[clamp(2.5rem,6.2vw,4rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-brand-text">
                A clearer view of recurring charges starts here.
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-7 text-brand-secondary sm:text-[18px]">
                Explore how statement insights could work. This prototype uses historical sample data; selected files are not analyzed.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => navigate('/upload')}><Upload size={17} /> Try the upload demo</Button>
                <Button size="lg" variant="secondary" onClick={() => scrollTo('features')}>Explore Features <ArrowRight className="landing-arrow" size={16} /></Button>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-brand-secondary">
                <span className="flex items-center gap-1.5"><Check size={13} className="text-[#1769D2]" /> No bank login required</span>
                <span className="flex items-center gap-1.5"><Check size={13} className="text-[#1769D2]" /> PDF and CSV support</span>
              </div>
            </div>

            <div className="landing-reveal landing-hero-visual relative z-10 lg:pl-8">
              <Card className="landing-card preview-card relative overflow-hidden shadow-[0_24px_70px_rgba(20,45,78,0.12)]">
                <div className="flex h-12 items-center border-b border-brand-border px-4">
                  <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /></div>
                  <div className="ml-4 text-[10px] font-bold text-brand-secondary">Account overview</div>
                  <div className="ml-auto flex h-7 items-center gap-1.5 rounded-brand-sm border border-brand-border px-2 text-[9px] font-bold text-brand-secondary"><FileText size={11} /> Sample · Jun 2026</div>
                </div>
                <div className="grid grid-cols-2 border-b border-brand-border sm:grid-cols-3">
                  {[
                    ['Monthly recurring', formatCurrency(dashboardSummary.monthlyRecurringExpenses), 'red'],
                    ['Active subscriptions', String(dashboardSummary.activeSubscriptions), 'blue'],
                    ['Potential saving', formatCurrency(dashboardSummary.potentialSavings), 'green'],
                  ].map(([label, value, colour], index) => (
                    <div key={label} className={`landing-card landing-spec-card p-4 ${index < 2 ? 'border-r border-brand-border' : ''} ${index === 2 ? 'hidden sm:block' : ''}`}>
                      <div className="stat-label text-[9px] font-bold uppercase tracking-[0.08em] text-slate-400">{label}</div>
                      <div className="mt-2 text-[18px] font-bold text-brand-text">{value}</div>
                      <div className={`mt-2 h-1 w-12 rounded-full ${colour === 'green' ? 'bg-brand-accent' : colour === 'blue' ? 'bg-brand-primary/40' : 'bg-red-300'}`} />
                    </div>
                  ))}
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-[12px] font-bold">Detected activity</div>
                      <div className="detected-subtitle mt-1 text-[9px] text-slate-400">Illustrative sample activity</div>
                    </div>
                    <Badge variant="danger">{riskAlerts.length} sample alerts</Badge>
                  </div>
                  {[
                    [samplePriceIncrease.merchant, 'Price increased', formatCurrency(samplePriceIncrease.currentAmount), `${formatCurrency(samplePriceIncrease.currentAmount - samplePriceIncrease.previousAmount)} more`, 'warning'],
                    [sampleNextPayment.name, 'Next in sample', formatCurrency(sampleNextPayment.amount), '02 Jul', 'neutral'],
                    ['Possible duplicate charge', 'Two similar sample charges', formatCurrency(sampleDuplicateCharge.amount), 'Review', 'danger'],
                  ].map(([name, status, amount, meta, tone]) => (
                    <div key={name} className="flex items-center border-t border-[#F1F3F5] py-3">
                      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${tone === 'warning' ? 'bg-amber-50 text-amber-700' : tone === 'danger' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-brand-secondary'}`}>
                        {tone === 'warning' ? <TrendingUp size={16} /> : tone === 'danger' ? <Search size={16} /> : <CreditCard size={16} />}
                      </div>
                      <div className="ml-3 min-w-0">
                        <div className="truncate text-[11px] font-bold">{name}</div>
                        <div className="activity-subtitle mt-0.5 text-[9px] text-slate-400">{status}</div>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-[11px] font-bold">{amount}</div>
                        <div className={`activity-delta mt-0.5 text-[9px] ${tone === 'danger' ? 'activity-action font-bold text-red-600' : 'text-slate-400'}`}>{meta}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <div className="shield-badge absolute hidden items-center gap-3 rounded-brand-md border border-brand-border bg-white px-4 py-3 shadow-lg sm:flex">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-brand-accent"><FileText size={16} /></div>
                <div><div className="text-[10px] font-bold">Demo preview</div><div className="mt-0.5 text-[9px] text-slate-400">File contents not read</div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#D6E2F0] bg-[#F3F7FC] py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-7 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <SectionHeading eyebrow="The hidden cost" title="Small charges add up quietly." description="Recurring payments are easy to forget. Price changes are easy to miss. Together, they can reshape a monthly budget without a clear warning." />
            <div className="grid gap-px overflow-hidden rounded-brand-md border border-brand-border bg-brand-border sm:grid-cols-3">
              {[
                [formatCurrency(dashboardSummary.monthlyRecurringExpenses), 'Sample monthly recurring', 'Historical sample statement data'],
                [String(dashboardSummary.upcomingPayments), 'Sample scheduled payments', 'Historical dates, not live reminders'],
                [formatCurrency(dashboardSummary.potentialSavings), 'Illustrative savings estimate', 'Example only, not a financial outcome'],
              ].map(([value, title, text]) => (
                <div key={title} className="landing-card bg-white p-5 sm:p-6">
                  <div className="text-[26px] font-bold tracking-[-0.03em] text-brand-primary">{value}</div>
                  <div className="mt-3 text-[12px] font-bold">{title}</div>
                  <p className="mt-2 text-[11px] leading-5 text-brand-secondary">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-b border-[#D6E2F0] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <SectionHeading eyebrow="How the demo works" title="Preview a statement-insight workflow." description="The selected file stays on your device. The result screen shows fixed examples rather than analyzing its contents." align="center" />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                ['01', 'Select a local file', 'Choose a PDF or CSV to preview the interface. The demo does not upload or read it.', Upload],
                ['02', 'View sample signals', 'Fixed sample values illustrate recurring payments, price changes, and review alerts.', Search],
                ['03', 'Explore the dashboard', 'Browse the sample views. No payment is changed, blocked, or canceled.', CircleCheck],
              ].map(([number, title, text, Icon]) => (
                <Card key={title} className="landing-card landing-feature-card relative p-6">
                  <div className="flex items-center justify-between"><div className="grid h-10 w-10 place-items-center rounded-brand-sm bg-[#EAF2FB] text-brand-primary"><Icon size={18} /></div><span className="text-[11px] font-bold text-slate-300">{number}</span></div>
                  <h3 className="mt-8 text-[16px] font-bold">{title}</h3>
                  <p className="mt-3 text-[12px] leading-6 text-brand-secondary">{text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-b border-[#D6E2F0] bg-[#F3F7FC] py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <SectionHeading eyebrow="Concept features" title="A design for clearer payment reviews." description="This prototype previews possible statement-insight features using fixed sample figures; it does not analyze selected statements." />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => (
                <Card key={title} className="landing-card landing-feature-card group p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-brand-sm bg-brand-primary text-white"><Icon size={19} /></div>
                  <h3 className="mt-8 text-[15px] font-bold">{title}</h3>
                  <p className="mt-3 text-[12px] leading-6 text-brand-secondary">{text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="border-b border-[#D6E2F0] bg-[#082F52] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-7 lg:grid-cols-[1fr_1fr] lg:px-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8FC1FF]">Demo boundaries</p>
              <h2 className="mt-3 max-w-lg font-serif text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[38px]">What this prototype does—and doesn’t do.</h2>
              <p className="mt-4 max-w-lg text-[14px] leading-7 text-slate-300">No live bank connection or statement analysis is active. The screens use illustrative examples only.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-brand-md border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                [ShieldCheck, 'No bank connection', 'The demo never connects to bank accounts.'],
                [FileText, 'Files stay local', 'Selected file contents are not read or sent.'],
                [CircleCheck, 'Sample results only', 'Figures shown are mock examples, not analysis findings.'],
                [CreditCard, 'No automated actions', 'No payments are changed, blocked, or canceled.'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="bg-[#123D68] p-5">
                  <Icon size={18} className="text-[#8FC1FF]" />
                  <h3 className="mt-4 text-[12px] font-bold">{title}</h3>
                  <p className="mt-2 text-[11px] leading-5 text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="border-b border-[#D6E2F0] bg-[#F3F7FC] py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <SectionHeading eyebrow="FAQ" title="Questions, answered." />
              <div className="border-t border-brand-border">
                {faqs.map(([question, answer], index) => (
                  <div key={question} className="border-b border-brand-border">
                    <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between py-5 text-left" aria-expanded={openFaq === index}>
                      <span className="pr-4 text-[13px] font-bold">{question}</span>
                      <ChevronDown size={17} className={`shrink-0 text-brand-secondary transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === index && <p className="pb-5 pr-8 text-[12px] leading-6 text-brand-secondary">{answer}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-5 px-5 sm:px-7 md:flex-row md:items-center lg:px-8">
          <div><h2 className="font-serif text-[22px] font-semibold tracking-[-0.02em] text-brand-primary">See what a payment-review dashboard could show.</h2><p className="mt-2 text-[12px] text-brand-secondary">Explore recurring-payment examples in this prototype.</p></div>
            <Button size="lg" onClick={() => navigate('/upload')}>Try the upload demo <ArrowRight className="landing-arrow" size={16} /></Button>
          </div>
        </section>
      </main>

      <footer className="landing-footer border-t border-white/10 bg-[#0D1930] text-white">
        <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-7 sm:py-14 lg:px-8">
          <div className="landing-footer-grid grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-[#1769D2] text-white"><ShieldCheck size={18} /></div>
                <span className="text-[15px] font-bold">MandateShield</span>
              </div>
              <p className="mt-4 text-[12px] leading-6 text-[#B7C6D9]">
                A frontend prototype for exploring recurring-payment insights.
              </p>
              <p className="mt-4 flex items-center gap-2 text-[11px] text-[#B7C6D9]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Demo mode · sample data only</span>
              </p>
              <nav className="mt-5 flex items-center gap-2.5" aria-label="Project link">
                <a className="landing-footer-social" href="https://github.com/mohammadsameernawaaz-byte/MandateShield-AI" target="_blank" rel="noreferrer" aria-label="MandateShield GitHub repository"><GitHubMark /></a>
              </nav>
            </div>
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">Explore</h2>
              <nav className="landing-footer-links mt-4 flex flex-col items-start gap-3 text-[12px] text-[#B7C6D9]" aria-label="Footer navigation">
                <button onClick={() => scrollTo('features')} className="landing-nav-link hover:text-white">Features</button>
                <button onClick={() => scrollTo('how-it-works')} className="landing-nav-link hover:text-white">How it works</button>
                <button onClick={() => scrollTo('faq')} className="landing-nav-link hover:text-white">FAQ</button>
              </nav>
            </div>
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">Prototype limits</h2>
              <p className="mt-4 max-w-xs text-[12px] leading-6 text-[#B7C6D9]">
                Files are not analyzed, notifications are not delivered, and no bank or support service is connected. Published legal documents are not available in this demo.
              </p>
            </div>
          </div>
          <div className="landing-footer-bottom mt-8 grid gap-4 border-t border-white/10 pt-5 text-[10px] text-[#8FA2BC] lg:grid-cols-[1fr_auto] lg:items-center">
            <p>© {currentYear} MandateShield · Demo experience</p>
            <div className="flex flex-wrap items-center gap-4 lg:justify-self-end">
              <button onClick={() => scrollTo('top')} className="landing-back-to-top text-[#B7C6D9] hover:text-white">Back to top <span aria-hidden="true">↑</span></button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
