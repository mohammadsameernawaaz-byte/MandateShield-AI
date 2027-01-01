import { useMemo, useState } from 'react'
import { ChevronDown, CircleHelp, Search } from 'lucide-react'
import packageJson from '../../../package.json'
import { Badge, Card } from '../ui'
import { helpFaqs } from '../../data/mockHelpSupport'

function SearchableFaq() {
  const [query, setQuery] = useState('')
  const [openQuestion, setOpenQuestion] = useState(null)
  const filteredFaqs = useMemo(() => {
    const search = query.trim().toLocaleLowerCase()
    if (!search) return helpFaqs
    return helpFaqs.filter(({ question, answer }) => (
      `${question} ${answer}`.toLocaleLowerCase().includes(search)
    ))
  }, [query])

  return (
    <Card as="section" aria-labelledby="help-faq-heading" className="overflow-hidden">
      <div className="border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><CircleHelp size={16} aria-hidden="true" /></div>
          <div>
            <h2 id="help-faq-heading" className="text-[11px] font-bold text-brand-text">Frequently asked questions</h2>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Search product, statement, and privacy guidance.</p>
          </div>
        </div>
        <label htmlFor="support-faq-search" className="sr-only">Search frequently asked questions</label>
        <div className="relative mt-3">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-secondary" aria-hidden="true" />
          <input
            id="support-faq-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpenQuestion(null)
            }}
            placeholder="Search questions or topics"
            className="h-10 w-full rounded-brand-sm border border-brand-border bg-white pl-9 pr-3 text-[11px] text-brand-text outline-none placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/20"
          />
        </div>
        <p className="mt-2 text-[10px] text-brand-secondary" aria-live="polite">
          {filteredFaqs.length} answer{filteredFaqs.length === 1 ? '' : 's'} found
        </p>
      </div>

      {filteredFaqs.length ? (
        <div className="divide-y divide-brand-border px-4 sm:px-5">
          {filteredFaqs.map(({ id, question, answer }) => {
            const isOpen = openQuestion === id
            const answerId = `help-faq-answer-${id}`
            return (
              <div key={id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenQuestion(isOpen ? null : id)}
                  className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent"
                >
                  <span className="text-[11px] font-semibold leading-5 text-brand-text">{question}</span>
                  <ChevronDown size={15} className={`shrink-0 text-brand-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <p id={answerId} className="max-w-[760px] pb-3.5 pr-5 text-[10px] leading-5 text-brand-secondary">
                    {answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="px-4 py-8 text-center sm:px-5">
          <p className="text-[11px] font-semibold text-brand-text">No matching questions</p>
          <p className="mt-1 text-[10px] text-brand-secondary">Try another search term.</p>
        </div>
      )}
    </Card>
  )
}

export function HelpSupportSettingsSection() {
  return (
    <div id="help-support" className="scroll-mt-24 space-y-4">
      <div className="mb-1">
        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Resources</div>
        <h2 className="mt-1 text-[18px] font-bold tracking-[-0.02em] text-brand-text">Help &amp; demo information</h2>
        <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Find answers and review what this prototype does.</p>
      </div>

      <SearchableFaq />

      <Card as="section" aria-labelledby="about-mandateshield-heading" className="overflow-hidden">
        <div className="border-b border-brand-border px-4 py-4 sm:px-5">
          <div className="flex items-start gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><CircleHelp size={16} aria-hidden="true" /></div>
            <div>
              <h2 id="about-mandateshield-heading" className="text-[11px] font-bold text-brand-text">About MandateShield</h2>
              <p className="mt-1 text-[10px] leading-5 text-brand-secondary">A frontend concept for reviewing recurring statement payments and possible changes.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-start sm:px-5">
          <p className="text-[10px] leading-5 text-brand-secondary">
            No support inbox, bank connection, statement analysis, or payment controls are connected in this demo. All financial figures are illustrative.
          </p>
          <div className="flex items-center justify-between gap-4 rounded-brand-sm border border-brand-border bg-[#FAFBFC] px-3 py-2.5 sm:min-w-[180px] sm:flex-col sm:items-start sm:gap-1">
            <span className="text-[10px] font-semibold text-brand-secondary">Application version</span>
            <Badge variant="neutral">v{packageJson.version}</Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
