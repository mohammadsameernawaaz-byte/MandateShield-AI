import { useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  CircleHelp,
  ExternalLink,
  FileQuestion,
  LoaderCircle,
  MessageSquareText,
  Search,
  Send,
} from 'lucide-react'
import packageJson from '../../../package.json'
import { Badge, Button, Card, Input } from '../ui'
import { SettingsNotice } from './SettingsNotice'
import { helpFaqs, supportCategories } from '../../data/mockHelpSupport'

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
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Search product, statement, privacy, and account guidance.</p>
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
            className="h-10 w-full rounded-brand-sm border border-brand-border bg-white pl-9 pr-3 text-[10px] text-brand-text outline-none placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/20"
          />
        </div>
        <p className="mt-2 text-[9px] text-brand-secondary" aria-live="polite">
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
                  <span className="text-[10px] font-semibold leading-5 text-brand-text">{question}</span>
                  <ChevronDown size={15} className={`shrink-0 text-brand-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <p id={answerId} className="max-w-[760px] pb-3.5 pr-5 text-[9px] leading-5 text-brand-secondary">
                    {answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="px-4 py-8 text-center sm:px-5">
          <p className="text-[10px] font-semibold text-brand-text">No matching questions</p>
          <p className="mt-1 text-[9px] text-brand-secondary">Try another search or contact support below.</p>
        </div>
      )}
    </Card>
  )
}

function SupportRequestForm({ profile }) {
  const initialForm = {
    email: profile.email || '',
    subject: '',
    category: 'general',
    message: '',
  }
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
  const subjectRef = useRef(null)
  const formSectionRef = useRef(null)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus(null)
  }

  const prepareRequest = (kind) => {
    setForm((current) => ({
      ...current,
      category: kind === 'feedback' ? 'feedback' : 'technical',
      subject: kind === 'feedback' ? 'Product feedback' : 'Problem report',
    }))
    setErrors({})
    setStatus(null)
    window.requestAnimationFrame(() => {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      subjectRef.current?.focus()
    })
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.email.trim()) nextErrors.email = 'Enter an email address for a reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.subject.trim().length < 3) nextErrors.subject = 'Enter a subject with at least 3 characters.'
    if (!form.category) nextErrors.category = 'Choose a support category.'
    if (form.message.trim().length < 20) nextErrors.message = 'Add a message with at least 20 characters.'
    else if (form.message.length > 2000) nextErrors.message = 'Keep the message under 2,000 characters.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submitRequest = async (event) => {
    event.preventDefault()
    setStatus(null)
    if (!validate()) {
      setStatus({ type: 'error', text: 'Check the highlighted fields before preparing your demo request.' })
      return
    }

    setSubmitting(true)
    try {
      const request = await new Promise((resolve) => {
        window.setTimeout(() => resolve({ reference: `DEMO-${Date.now().toString().slice(-6)}` }), 650)
      })
      setStatus({
        type: 'success',
        text: `Demo request ${request.reference} is ready. It was not sent to a support team or server.`,
      })
    } catch (error) {
      setStatus({
        type: 'error',
        text: error instanceof Error ? error.message : 'The demo request could not be prepared. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card as="section" aria-labelledby="contact-support-heading">
      <div className="border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><MessageSquareText size={16} aria-hidden="true" /></div>
          <div>
            <h2 id="contact-support-heading" className="text-[11px] font-bold text-brand-text">Contact support</h2>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Send a question, report a problem, or share feedback. This form uses a local demo submission only.</p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-4 grid gap-2 sm:grid-cols-2">
          <div className="rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3">
            <p className="text-[9px] leading-5 text-brand-secondary">Found a bug or something unexpected?</p>
            <Button type="button" variant="secondary" size="sm" className="mt-2" onClick={() => prepareRequest('problem')}>
              <FileQuestion size={13} aria-hidden="true" />Report a problem
            </Button>
          </div>
          <div className="rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3">
            <p className="text-[9px] leading-5 text-brand-secondary">Help us improve the MandateShield experience.</p>
            <Button type="button" variant="secondary" size="sm" className="mt-2" onClick={() => prepareRequest('feedback')}>
              <MessageSquareText size={13} aria-hidden="true" />Submit feedback
            </Button>
          </div>
        </div>

        <form ref={formSectionRef} onSubmit={submitRequest} noValidate className="space-y-3">
          <Input
            id="support-email"
            type="email"
            label="Email address"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            error={errors.email}
            hint="Used for a reply in a future connected support flow."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              ref={subjectRef}
              id="support-subject"
              type="text"
              label="Subject"
              maxLength={120}
              value={form.subject}
              onChange={(event) => updateField('subject', event.target.value)}
              error={errors.subject}
              placeholder="Briefly describe your request"
            />
            <label htmlFor="support-category" className="block">
              <span className="mb-1.5 block text-[12px] font-bold text-brand-text">Support category</span>
              <select
                id="support-category"
                value={form.category}
                onChange={(event) => updateField('category', event.target.value)}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'support-category-error' : undefined}
                className={`h-10 w-full rounded-brand-sm border bg-white px-3 text-[11px] text-brand-text outline-none focus:border-brand-primary ${errors.category ? 'border-red-300' : 'border-brand-border'}`}
              >
                {supportCategories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
              </select>
              {errors.category && <span id="support-category-error" className="mt-1.5 block text-[10px] text-red-700">{errors.category}</span>}
            </label>
          </div>

          <label htmlFor="support-message" className="block">
            <span className="mb-1.5 block text-[12px] font-bold text-brand-text">Message</span>
            <textarea
              id="support-message"
              rows={5}
              maxLength={2000}
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'support-message-error' : 'support-message-hint'}
              placeholder="Describe what you need help with. Please do not include passwords or sensitive bank credentials."
              className={`w-full resize-y rounded-brand-sm border bg-white px-3 py-2.5 text-[11px] leading-5 text-brand-text outline-none placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/20 ${errors.message ? 'border-red-300' : 'border-brand-border'}`}
            />
            {errors.message
              ? <span id="support-message-error" className="mt-1.5 block text-[10px] text-red-700">{errors.message}</span>
              : <span id="support-message-hint" className="mt-1.5 block text-right text-[9px] text-brand-secondary">{form.message.length}/2,000 · at least 20 characters</span>}
          </label>

          {status && (
            <SettingsNotice type={status.type}>{status.text}</SettingsNotice>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-3">
            <p className="max-w-[400px] text-[9px] leading-5 text-brand-secondary">Do not include passwords, full card numbers, or bank login details. The demo does not securely transmit this message.</p>
            <Button type="submit" disabled={submitting}>
              {submitting ? <><LoaderCircle size={14} className="animate-spin" aria-hidden="true" />Preparing…</> : <><Send size={14} aria-hidden="true" />Submit request</>}
            </Button>
          </div>
        </form>
      </div>
    </Card>
  )
}

export function HelpSupportSettingsSection({ profile }) {
  return (
    <div id="help-support" className="scroll-mt-24 space-y-4">
      <div className="mb-1">
        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Resources</div>
        <h2 className="mt-1 text-[18px] font-bold tracking-[-0.02em] text-brand-text">Help &amp; support</h2>
        <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Find answers, contact us, or learn about the MandateShield prototype.</p>
      </div>

      <SearchableFaq />
      <SupportRequestForm profile={profile} />

      <Card as="section" aria-labelledby="about-mandateshield-heading" className="overflow-hidden">
        <div className="border-b border-brand-border px-4 py-4 sm:px-5">
          <div className="flex items-start gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><CircleHelp size={16} aria-hidden="true" /></div>
            <div>
              <h2 id="about-mandateshield-heading" className="text-[11px] font-bold text-brand-text">About MandateShield</h2>
              <p className="mt-1 text-[9px] leading-5 text-brand-secondary">A financial monitoring prototype designed to help people review recurring statement payments and possible changes.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-start sm:px-5">
          <div>
            <p className="text-[9px] leading-5 text-brand-secondary">MandateShield is not a bank or account aggregator. This demo uses illustrative financial examples and does not connect to bank accounts, process actual transaction data, or cancel payment mandates.</p>
            <nav aria-label="Legal information" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[9px] font-semibold">
              <a href="#privacy-policy-preview" className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Privacy Policy <ExternalLink size={11} aria-hidden="true" /></a>
              <a href="#terms-and-conditions-preview" className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Terms and Conditions <ExternalLink size={11} aria-hidden="true" /></a>
            </nav>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-brand-sm border border-brand-border bg-[#FAFBFC] px-3 py-2.5 sm:min-w-[180px] sm:flex-col sm:items-start sm:gap-1">
            <span className="text-[9px] font-semibold text-brand-secondary">Application version</span>
            <Badge variant="neutral">v{packageJson.version}</Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
