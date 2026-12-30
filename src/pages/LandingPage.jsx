import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  CreditCard,
  FileText,
  LockKeyhole,
  Search,
  ShieldCheck,
  TrendingUp,
  Upload,
  X,
  Zap,
} from 'lucide-react'
import { Badge, Button, Card } from '../components/ui'

const features = [
  {
    icon: RefreshIcon,
    title: 'Recurring payment mapping',
    text: 'Identify subscriptions and regular deductions across every statement.',
  },
  {
    icon: TrendingUp,
    title: 'Price increase detection',
    text: 'Get an alert when a familiar charge quietly costs more.',
  },
  {
    icon: Zap,
    title: 'Unexpected transaction checks',
    text: 'Spot unusual timing, amounts, and merchants before they add up.',
  },
]

function RefreshIcon(props) {
  return <CreditCard {...props} />
}

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#138A6A]">{eyebrow}</p>
      <h2 className="mt-3 text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-brand-text sm:text-[38px]">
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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const faqs = [
    ['Is MandateShield a bank or account aggregator?', 'No. MandateShield is a statement analysis concept. This demo does not connect to banks or transmit financial data.'],
    ['Which statement formats can be analysed?', 'A production workflow could support PDF and CSV statements, subject to bank formatting and data quality.'],
    ['What happens to uploaded statements?', 'The current demo has no upload service and does not retain files. Any live implementation should use clear consent and secure processing controls.'],
    ['Can MandateShield cancel a subscription?', 'MandateShield can help identify and surface recurring charges. It should not cancel mandates or move money without a separate, explicit action and the required bank controls.'],
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-brand-background">
      <header className="sticky top-0 z-50 border-b border-brand-border/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-[1180px] items-center px-5 sm:px-7 lg:px-8">
          <button onClick={() => scrollTo('top')} className="flex items-center gap-2.5" aria-label="MandateShield home">
            <div className="grid h-9 w-9 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={20} /></div>
            <div className="text-left">
              <div className="text-[15px] font-bold leading-4 text-brand-text">MandateShield</div>
              <div className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-brand-secondary">STATEMENT ANALYSIS</div>
            </div>
          </button>

          <nav className="ml-auto hidden items-center gap-7 md:flex" aria-label="Landing navigation">
            <button onClick={() => scrollTo('features')} className="text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">Features</button>
            <button onClick={() => scrollTo('how-it-works')} className="text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">How it works</button>
            <button onClick={() => scrollTo('security')} className="text-[13px] font-semibold text-brand-secondary hover:text-brand-primary">Security</button>
          </nav>
          <div className="ml-7 hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
            <Button size="sm" onClick={() => navigate('/register')}>Get Started</Button>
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
              ['Security', 'security'],
              ['FAQ', 'faq'],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block h-11 w-full text-left text-[13px] font-semibold text-brand-secondary">{label}</button>
            ))}
            <Button className="mt-2 w-full" onClick={() => navigate('/register')}>Get Started</Button>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative border-b border-brand-border bg-white">
          <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-[#EEF3F8] lg:block" />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 px-5 py-16 sm:px-7 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-24">
            <div className="relative z-10 max-w-xl">
              <Badge variant="success" className="mb-6 h-7">Built for everyday financial clarity</Badge>
              <h1 className="text-[42px] font-bold leading-[1.04] tracking-[-0.045em] text-brand-primary sm:text-[56px] lg:text-[64px]">
                Your money deserves better <span className="text-[#138A6A]">protection.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-7 text-brand-secondary sm:text-[18px]">
                Track recurring payments, detect unexpected price increases, and stay ahead of upcoming deductions.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => navigate('/upload')}><Upload size={17} /> Analyse My Statement</Button>
                <Button size="lg" variant="secondary" onClick={() => scrollTo('features')}>Explore Features <ArrowRight size={16} /></Button>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-brand-secondary">
                <span className="flex items-center gap-1.5"><Check size={13} className="text-brand-accent" /> No bank login required</span>
                <span className="flex items-center gap-1.5"><Check size={13} className="text-brand-accent" /> PDF and CSV support</span>
              </div>
            </div>

            <div className="relative z-10 lg:pl-8">
              <Card className="relative overflow-hidden shadow-[0_24px_70px_rgba(20,45,78,0.12)]">
                <div className="flex h-12 items-center border-b border-brand-border px-4">
                  <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /></div>
                  <div className="ml-4 text-[10px] font-bold text-brand-secondary">Account overview</div>
                  <div className="ml-auto flex h-7 items-center gap-1.5 rounded-brand-sm border border-brand-border px-2 text-[9px] font-bold text-brand-secondary"><FileText size={11} /> June statement</div>
                </div>
                <div className="grid grid-cols-2 border-b border-brand-border sm:grid-cols-3">
                  {[
                    ['Monthly spend', '₹14,160', 'red'],
                    ['Recurring', '₹8,540', 'blue'],
                    ['Potential saving', '₹2,340', 'green'],
                  ].map(([label, value, colour], index) => (
                    <div key={label} className={`p-4 ${index < 2 ? 'border-r border-brand-border' : ''} ${index === 2 ? 'hidden sm:block' : ''}`}>
                      <div className="text-[9px] font-bold uppercase tracking-[0.08em] text-slate-400">{label}</div>
                      <div className="mt-2 text-[18px] font-bold text-brand-text">{value}</div>
                      <div className={`mt-2 h-1 w-12 rounded-full ${colour === 'green' ? 'bg-brand-accent' : colour === 'blue' ? 'bg-brand-primary/40' : 'bg-red-300'}`} />
                    </div>
                  ))}
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-[12px] font-bold">Detected activity</div>
                      <div className="mt-1 text-[9px] text-slate-400">Latest statement analysis</div>
                    </div>
                    <Badge variant="danger">3 needs attention</Badge>
                  </div>
                  {[
                    ['Adobe Creative Cloud', 'Price increased', '₹3,996', '₹499 more', 'warning'],
                    ['Netflix Premium', 'Upcoming deduction', '₹649', '28 Jun', 'neutral'],
                    ['Unknown merchant', 'Unusual charge', '₹4,890', 'Review', 'danger'],
                  ].map(([name, status, amount, meta, tone]) => (
                    <div key={name} className="flex items-center border-t border-[#F1F3F5] py-3">
                      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${tone === 'warning' ? 'bg-amber-50 text-amber-700' : tone === 'danger' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-brand-secondary'}`}>
                        {tone === 'warning' ? <TrendingUp size={16} /> : tone === 'danger' ? <Search size={16} /> : <CreditCard size={16} />}
                      </div>
                      <div className="ml-3 min-w-0">
                        <div className="truncate text-[11px] font-bold">{name}</div>
                        <div className="mt-0.5 text-[9px] text-slate-400">{status}</div>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-[11px] font-bold">{amount}</div>
                        <div className={`mt-0.5 text-[9px] ${tone === 'danger' ? 'font-bold text-red-600' : 'text-slate-400'}`}>{meta}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-brand-md border border-brand-border bg-white px-4 py-3 shadow-lg sm:flex">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-brand-accent"><ShieldCheck size={16} /></div>
                <div><div className="text-[10px] font-bold">Statement protected</div><div className="mt-0.5 text-[9px] text-slate-400">Processed securely</div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-brand-border bg-brand-background py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-7 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <SectionHeading eyebrow="The hidden cost" title="Small charges add up quietly." description="Recurring payments are easy to forget. Price changes are easy to miss. Together, they can reshape a monthly budget without a clear warning." />
            <div className="grid gap-px overflow-hidden rounded-brand-md border border-brand-border bg-brand-border sm:grid-cols-3">
              {[
                ['₹2,340', 'Potential annual leak', 'Across forgotten subscriptions'],
                ['12%', 'Average missed increase', 'When plans renew quietly'],
                ['1 in 4', 'Charges need review', 'Based on statement patterns'],
              ].map(([value, title, text]) => (
                <div key={title} className="bg-white p-5 sm:p-6">
                  <div className="text-[26px] font-bold tracking-[-0.03em] text-brand-primary">{value}</div>
                  <div className="mt-3 text-[12px] font-bold">{title}</div>
                  <p className="mt-2 text-[11px] leading-5 text-brand-secondary">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-b border-brand-border bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <SectionHeading eyebrow="How it works" title="A clear reading of your money movement." description="Three focused steps turn a downloaded statement into useful financial signals." align="center" />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                ['01', 'Upload a statement', 'Add a PDF or CSV statement through a secure, consent-led workflow.', Upload],
                ['02', 'We map the patterns', 'Mandates, merchant activity, price changes, and deductions are classified.', Search],
                ['03', 'Review clear alerts', 'See what changed, what is due next, and where action may be worthwhile.', CircleCheck],
              ].map(([number, title, text, Icon]) => (
                <Card key={title} className="relative p-6">
                  <div className="flex items-center justify-between"><div className="grid h-10 w-10 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><Icon size={18} /></div><span className="text-[11px] font-bold text-slate-300">{number}</span></div>
                  <h3 className="mt-8 text-[16px] font-bold">{title}</h3>
                  <p className="mt-3 text-[12px] leading-6 text-brand-secondary">{text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-b border-brand-border bg-brand-background py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <SectionHeading eyebrow="One statement, clearer decisions" title="Protection for the charges you should notice." description="MandateShield separates routine spending from the changes that deserve attention." />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, text }, index) => (
                <Card key={title} className="group p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-brand-sm bg-brand-primary text-white"><Icon size={19} /></div>
                  <h3 className="mt-8 text-[15px] font-bold">{title}</h3>
                  <p className="mt-3 text-[12px] leading-6 text-brand-secondary">{text}</p>
                  <button onClick={() => scrollTo('how-it-works')} className="mt-6 flex items-center gap-1 text-[11px] font-bold text-brand-primary">See how it works <ArrowRight size={13} /></button>
                  {index === 1 && <div className="mt-5 h-1 rounded-full bg-brand-accent/20"><div className="h-1 w-2/3 rounded-full bg-brand-accent" /></div>}
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-brand-border bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <SectionHeading eyebrow="Example alerts" title="Know what changed, and what happens next." description="A useful alert shows the cause, the amount, and the timing in one glance." />
              </div>
              <Card className="overflow-hidden">
                {[
                  ['Price increase', 'Adobe Creative Cloud', '₹3,497 → ₹3,996', '₹499 increase · due 2 Aug', 'amber'],
                  ['Upcoming deduction', 'Netflix Premium', '₹649 · monthly', 'Due 28 Jun · 2 days away', 'blue'],
                  ['Unusual transaction', 'Unknown merchant', '₹4,890', 'No similar charge found', 'red'],
                ].map(([type, name, amount, detail, tone]) => (
                  <div key={name} className="grid gap-3 border-b border-brand-border p-5 last:border-b-0 sm:grid-cols-[140px_1fr_auto] sm:items-center">
                    <Badge variant={tone === 'amber' ? 'warning' : tone === 'red' ? 'danger' : 'info'} className="w-fit">{type}</Badge>
                    <div><div className="text-[12px] font-bold">{name}</div><div className="mt-1 text-[10px] text-brand-secondary">{detail}</div></div>
                    <div className="text-[12px] font-bold sm:text-right">{amount}</div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </section>

        <section id="security" className="border-b border-brand-border bg-[#142D4E] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-7 lg:grid-cols-[1fr_1fr] lg:px-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#73DDBA]">Privacy and security</p>
              <h2 className="mt-3 max-w-lg text-[30px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[38px]">Your financial data should remain yours.</h2>
              <p className="mt-4 max-w-lg text-[14px] leading-7 text-slate-300">A privacy-first analysis workflow should require clear consent, minimise data, and avoid storing more than necessary.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-brand-md border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                [LockKeyhole, 'Encrypted processing', 'Protect sensitive statement data in transit and at rest.'],
                [ShieldCheck, 'No live bank access', 'This experience does not connect to bank accounts.'],
                [FileText, 'Limited data use', 'Use statement data only for the requested analysis.'],
                [CircleCheck, 'Clear consent', 'Users should stay in control of every upload.'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="bg-[#17365F] p-5">
                  <Icon size={18} className="text-[#73DDBA]" />
                  <h3 className="mt-4 text-[12px] font-bold">{title}</h3>
                  <p className="mt-2 text-[11px] leading-5 text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="border-b border-brand-border bg-brand-background py-16 sm:py-20">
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
            <div><h2 className="text-[22px] font-bold tracking-[-0.02em]">Make your next deduction predictable.</h2><p className="mt-2 text-[12px] text-brand-secondary">Start with a bank statement. Review the patterns.</p></div>
            <Button size="lg" onClick={() => navigate('/upload')}>Analyse My Statement <ArrowRight size={16} /></Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-brand-border bg-[#F3F5F7]">
        <div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-7 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5"><div className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={16} /></div><span className="text-[13px] font-bold">MandateShield</span></div>
            <nav className="flex flex-wrap gap-5 text-[11px] font-semibold text-brand-secondary sm:ml-auto">
              <button onClick={() => scrollTo('features')}>Features</button>
              <button onClick={() => scrollTo('security')}>Privacy</button>
              <button onClick={() => scrollTo('faq')}>FAQ</button>
            </nav>
          </div>
          <div className="mt-6 border-t border-brand-border pt-5 text-[10px] text-slate-400">© 2026 MandateShield. Demo experience — no live bank integration.</div>
        </div>
      </footer>
    </div>
  )
}
