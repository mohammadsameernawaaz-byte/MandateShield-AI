import { useRef, useState } from 'react'
import {
  Database,
  Download,
  FileText,
  ShieldCheck,
  Trash2,
  UserRound,
} from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { useAppPreferences } from '../../contexts/useAppPreferences'
import { SettingsDialog } from './SettingsDialog'
import { SettingsNotice } from './SettingsNotice'

function downloadJson(fileName, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function ConsentToggle({ checked, onChange }) {
  return (
    <label htmlFor="privacy-ai-consent" className="flex cursor-pointer items-start justify-between gap-4">
      <span className="min-w-0">
        <span className="block text-[10px] font-bold text-brand-text">Optional AI analysis consent</span>
        <span className="mt-1 block text-[9px] leading-5 text-brand-secondary">
          Save a preference for possible future statement analysis. No AI analysis or data sharing is active in this prototype.
        </span>
      </span>
      <span className="inline-flex shrink-0 rounded-full p-1 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-accent">
        <input
          id="privacy-ai-consent"
          type="checkbox"
          role="switch"
          aria-label="Optional AI analysis consent"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="relative inline-flex h-5 w-9 items-center rounded-full bg-slate-200 transition-colors after:absolute after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent peer-focus-visible:ring-offset-2"
        />
      </span>
    </label>
  )
}

function PrivacyDialog({ dialog, statementCount, onClose, onDeleteStatements, onDeleteAccount, onClearLocalData }) {
  const [confirmationText, setConfirmationText] = useState('')
  const accountConfirmationRef = useRef(null)

  if (!dialog) return null

  const isAccount = dialog.type === 'account'
  const isStatements = dialog.type === 'statements'
  const title = isAccount
    ? 'Confirm account deletion request'
    : isStatements
      ? 'Remove statement records?'
      : 'Clear local browser data?'

  const confirmAction = () => {
    if (isAccount) onDeleteAccount()
    else if (isStatements) onDeleteStatements()
    else onClearLocalData()
  }

  return (
    <SettingsDialog
      title={title}
      description={isAccount
        ? 'Account deletion is permanent in a connected service. This prototype cannot delete an account or contact a server.'
        : isStatements
          ? `This removes ${statementCount} statement record${statementCount === 1 ? '' : 's'} from this page session only. Original files on your device are not affected.`
          : 'This clears locally saved demo settings and the mock sign-in session. It cannot remove server-side information.'}
      tone="danger"
      initialFocusRef={isAccount ? accountConfirmationRef : undefined}
      onClose={onClose}
      actions={(
        <>
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button
            type="button"
            variant="danger"
            disabled={isAccount && confirmationText !== 'DELETE'}
            onClick={confirmAction}
          >
            {isAccount ? 'Confirm demo request' : isStatements ? 'Remove statement records' : 'Clear local data'}
          </Button>
        </>
      )}
    >
      {isAccount && (
        <div className="rounded-brand-sm border border-red-200 bg-red-50 p-3">
          <p className="text-[10px] font-bold leading-5 text-red-900">
            Strong warning: this demo will not delete your account or deactivate access. It only records a local simulation. No backend deletion request will be sent.
          </p>
          <label htmlFor="confirm-account-delete" className="mt-3 block text-[9px] font-semibold text-red-900">
            Type DELETE to confirm this demo action
          </label>
          <input
            ref={accountConfirmationRef}
            id="confirm-account-delete"
            type="text"
            autoComplete="off"
            value={confirmationText}
            onChange={(event) => setConfirmationText(event.target.value)}
            className="mt-1.5 h-9 w-full rounded-brand-sm border border-red-200 bg-white px-3 text-[11px] text-brand-text outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>
      )}

      {isStatements && (
        <p className="rounded-brand-sm border border-amber-200 bg-amber-50 px-3 py-2.5 text-[9px] leading-5 text-amber-900">
          No uploaded file contents are stored here. Only the statement rows shown on this page will be removed; reloading restores illustrative sample rows.
        </p>
      )}
    </SettingsDialog>
  )
}

export function PrivacyDataSettingsSection({
  profile,
  accountPreferences,
  statements,
  onDeleteStatements,
  onNavigateToAccount,
  onNavigateToFinancialData,
  onClearLocalData,
}) {
  const { preferences: appPreferences } = useAppPreferences()
  const [aiConsent, setAiConsent] = useState(false)
  const [savedAiConsent, setSavedAiConsent] = useState(false)
  const [notice, setNotice] = useState(null)
  const [exportRequestAt, setExportRequestAt] = useState(null)
  const [dialog, setDialog] = useState(null)
  const hasConsentChanges = aiConsent !== savedAiConsent

  const saveConsent = () => {
    setSavedAiConsent(aiConsent)
    setNotice({
      type: 'success',
      text: 'Preference saved for this page session. No AI analysis or data sharing is enabled by this setting.',
    })
  }

  const downloadMyData = () => {
    setNotice(null)
    try {
      const data = {
        exportType: 'MandateShield local demo data summary',
        generatedAt: new Date().toISOString(),
        scope: 'Available profile fields, dashboard preference, AI analysis preference, and statement metadata only. This is not a full account export.',
        profile: {
          fullName: profile.fullName || '',
          email: profile.email || '',
          mobileNumber: profile.mobileNumber || '',
          dateOfBirth: profile.dateOfBirth || '',
          address: profile.address || '',
        },
        accountPreferences: { ...accountPreferences },
        appPreferences: { ...appPreferences },
        aiAnalysisConsent: aiConsent,
        statementRecords: statements.map((statement) => ({
          fileName: statement.fileName,
          uploadedAt: statement.uploadedAt,
          format: statement.format,
          status: statement.status,
          transactionCount: statement.transactionCount,
          illustrativeSample: statement.isSample,
        })),
        excluded: ['Statement file contents', 'Transaction history', 'Server-side account data'],
      }
      downloadJson('mandateshield-local-demo-data.json', data)
      setNotice({
        type: 'success',
        text: 'Local demo summary prepared. It contains only available profile/preferences and statement metadata, not a server-generated account export.',
      })
    } catch (error) {
      setNotice({
        type: 'error',
        text: error instanceof Error ? error.message : 'The local demo summary could not be prepared.',
      })
    }
  }

  const requestAccountExport = () => {
    setExportRequestAt(new Date().toLocaleString('en-IN'))
    setNotice({
      type: 'info',
      text: 'Demo export request noted in this page only. No account data request was sent to a server.',
    })
  }

  const confirmDeleteStatements = () => {
    onDeleteStatements()
    setDialog(null)
    setNotice({
      type: 'success',
      text: 'Statement records were removed from this page session. Files on your device and server data were not deleted.',
    })
  }

  const confirmDeleteAccount = () => {
    setDialog(null)
    setNotice({
      type: 'warning',
      text: 'Demo account deletion confirmation recorded in this page only. The account remains active and no deletion request was sent.',
    })
  }

  return (
    <Card id="privacy-data" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <ShieldCheck size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Privacy &amp; data</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Review what this prototype keeps, manage local records, and inspect export options.</p>
          </div>
        </div>
        <Badge variant="neutral">Prototype controls</Badge>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {notice && (
          <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>
        )}

        <div className="grid gap-3 md:grid-cols-2">
          <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="personal-data-heading">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><UserRound size={15} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 id="personal-data-heading" className="text-[10px] font-bold text-brand-text">Personal data management</h3>
                <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Profile fields are editable in Account settings. Saved profile data is held in this browser’s local storage.</p>
                <p className="mt-2 truncate text-[9px] font-semibold text-brand-text">{profile.fullName || 'Name not provided'} · {profile.email || 'Email not provided'}</p>
                <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={onNavigateToAccount}>Manage profile</Button>
              </div>
            </div>
          </section>

          <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="statement-data-heading">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><FileText size={15} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 id="statement-data-heading" className="text-[10px] font-bold text-brand-text">Financial statement data management</h3>
                <p className="mt-1 text-[9px] leading-5 text-brand-secondary">{statements.length} file metadata record{statements.length === 1 ? '' : 's'} currently shown. File contents are not read or uploaded by this demo.</p>
                <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={onNavigateToFinancialData}>Manage statement records</Button>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="data-usage-heading">
          <div className="flex items-start gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><Database size={15} aria-hidden="true" /></span>
            <div className="min-w-0 flex-1">
              <h3 id="data-usage-heading" className="text-[10px] font-bold text-brand-text">Data usage and AI analysis</h3>
              <p className="mt-1 text-[9px] leading-5 text-brand-secondary">The current application uses mock financial data. Selected statement files are validated by extension and size only; no statement contents are parsed, sent to a server, or analyzed by AI.</p>
              <div className="mt-3 border-t border-brand-border pt-3">
                <ConsentToggle checked={aiConsent} onChange={(enabled) => { setAiConsent(enabled); setNotice(null) }} />
                <p className="mt-2 text-[9px] leading-5 text-brand-secondary">
                  {hasConsentChanges ? 'This preference has unsaved changes.' : `Page-session preference: ${savedAiConsent ? 'consent selected' : 'consent not selected'}.`}
                </p>
                <Button type="button" size="sm" className="mt-2" disabled={!hasConsentChanges} onClick={saveConsent}>Save AI preference</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="data-export-heading">
          <h3 id="data-export-heading" className="text-[10px] font-bold text-brand-text">Your data and export status</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Available local demo data can be downloaded now. A complete account export requires a connected backend.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-brand-sm border border-brand-border p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[10px] font-bold text-brand-text">Download my data</h4>
                <Badge variant="neutral">Local summary</Badge>
              </div>
              <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">Creates a JSON file with current profile fields, account preference, consent preference, and statement metadata. No file contents or transaction history are included.</p>
              <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={downloadMyData}><Download size={13} aria-hidden="true" />Download my data</Button>
            </div>
            <div className="rounded-brand-sm border border-brand-border p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-[10px] font-bold text-brand-text">Request account data export</h4>
                <Badge variant={exportRequestAt ? 'info' : 'neutral'}>{exportRequestAt ? 'Demo request noted' : 'Not requested'}</Badge>
              </div>
              <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">Simulates a request status in this page only. It does not create a server ticket or produce a complete account archive.</p>
              <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={requestAccountExport}>Request account data export</Button>
              {exportRequestAt && <p className="mt-2 text-[9px] text-brand-secondary">Noted locally at {exportRequestAt}; no request was sent.</p>}
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="delete-data-heading">
          <h3 id="delete-data-heading" className="text-[10px] font-bold text-brand-text">Delete data</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Confirm before removing page-local records. These controls cannot delete remote data.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-brand-sm border border-amber-200 bg-[#FFFCF5] p-3.5">
              <h4 className="text-[10px] font-bold text-brand-text">Delete uploaded financial statements</h4>
              <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">Removes listed statement metadata from this page session. Original files on your device are not deleted.</p>
              <Button type="button" variant="secondary" size="sm" className="mt-3" disabled={statements.length === 0} onClick={() => setDialog({ type: 'statements' })}>
                <Trash2 size={13} aria-hidden="true" />Delete statement records
              </Button>
            </div>
            <div className="rounded-brand-sm border border-red-200 bg-[#FFFAFA] p-3.5">
              <h4 className="text-[10px] font-bold text-brand-text">Delete account</h4>
              <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">A production account deletion may be permanent. This demo can only record a local confirmation; the account will remain active.</p>
              <Button type="button" variant="danger" size="sm" className="mt-3" onClick={() => setDialog({ type: 'account' })}>
                <Trash2 size={13} aria-hidden="true" />Delete account
              </Button>
            </div>
          </div>
          <div className="mt-3 rounded-brand-sm border border-brand-border p-3.5">
            <h4 className="text-[10px] font-bold text-brand-text">Clear local browser data</h4>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Removes saved demo preferences and the mock sign-in session from this browser.</p>
            <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={() => setDialog({ type: 'local-data' })}>Clear local data</Button>
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="legal-links-heading">
          <h3 id="legal-links-heading" className="text-[10px] font-bold text-brand-text">Legal information</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">These in-page previews describe the prototype only; they are not published legal documents.</p>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold">
            <a href="#privacy-policy-preview" className="text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Privacy policy</a>
            <a href="#terms-and-conditions-preview" className="text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Terms and conditions</a>
          </div>
          <div id="privacy-policy-preview" className="mt-4 scroll-mt-24 rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3.5">
            <h4 className="text-[9px] font-bold text-brand-text">Privacy policy · prototype preview</h4>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Some profile and account preferences are stored in browser local storage. Statement contents are not read or uploaded in this demo, and no live bank connection or AI analysis is active. A production privacy policy must be published before launch.</p>
          </div>
          <div id="terms-and-conditions-preview" className="mt-2 scroll-mt-24 rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3.5">
            <h4 className="text-[9px] font-bold text-brand-text">Terms and conditions · prototype preview</h4>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">This prototype uses illustrative mock data and is not a banking service or financial advice. A production terms document and service disclosures have not been configured.</p>
          </div>
        </section>
      </div>

      <PrivacyDialog
        key={dialog?.type || 'closed'}
        dialog={dialog}
        statementCount={statements.length}
        onClose={() => setDialog(null)}
        onDeleteStatements={confirmDeleteStatements}
        onDeleteAccount={confirmDeleteAccount}
        onClearLocalData={() => {
          setDialog(null)
          onClearLocalData()
        }}
      />
    </Card>
  )
}
