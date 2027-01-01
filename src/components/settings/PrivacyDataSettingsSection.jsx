import { useState } from 'react'
import {
  Database,
  Download,
  FileText,
  ShieldCheck,
  Trash2,
  UserRound,
} from 'lucide-react'
import { Badge, Button, Card } from '../ui'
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

function PrivacyDialog({ dialog, statementCount, onClose, onDeleteStatements, onClearLocalData }) {
  if (!dialog) return null

  const isStatements = dialog.type === 'statements'
  return (
    <SettingsDialog
      title={isStatements ? 'Remove statement records?' : 'Clear local browser data?'}
      description={isStatements
        ? `This removes ${statementCount} statement metadata record${statementCount === 1 ? '' : 's'} from this page session only. Original files on your device are not affected.`
        : 'This clears locally saved demo profile/settings and the mock sign-in session. It cannot remove server-side information.'}
      tone="danger"
      onClose={onClose}
      actions={(
        <>
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="button" variant="danger" onClick={isStatements ? onDeleteStatements : onClearLocalData}>
            {isStatements ? 'Remove statement records' : 'Clear local data'}
          </Button>
        </>
      )}
    >
      {isStatements && (
        <p className="rounded-brand-sm border border-amber-200 bg-amber-50 px-3 py-2.5 text-[9px] leading-5 text-amber-900">
          No uploaded file contents are stored here. Reloading restores the illustrative sample rows.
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
  const [notice, setNotice] = useState(null)
  const [dialog, setDialog] = useState(null)

  const downloadMyData = () => {
    setNotice(null)
    try {
      const data = {
        exportType: 'MandateShield local demo data summary',
        generatedAt: new Date().toISOString(),
        scope: 'Locally stored profile fields and dashboard preferences, plus statement metadata shown in this session. This is not a full account export.',
        profile: {
          fullName: profile.fullName || '',
          email: profile.email || '',
          mobileNumber: profile.mobileNumber || '',
          dateOfBirth: profile.dateOfBirth || '',
          address: profile.address || '',
        },
        accountPreferences: { ...accountPreferences },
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
        text: 'Local demo summary downloaded. It contains profile/preferences and statement metadata only.',
      })
    } catch (error) {
      setNotice({
        type: 'error',
        text: error instanceof Error ? error.message : 'The local demo summary could not be prepared.',
      })
    }
  }

  const confirmDeleteStatements = () => {
    onDeleteStatements()
    setDialog(null)
    setNotice({
      type: 'success',
      text: 'Statement metadata rows were removed from this page session. Original files are unchanged.',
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
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Review local demo data and available file exports.</p>
          </div>
        </div>
        <Badge variant="neutral">Local demo only</Badge>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {notice && <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>}

        <div className="grid gap-3 md:grid-cols-2">
          <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="personal-data-heading">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><UserRound size={15} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 id="personal-data-heading" className="text-[10px] font-bold text-brand-text">Profile data</h3>
                <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Profile fields are saved in this browser’s local storage.</p>
                <p className="mt-2 truncate text-[9px] font-semibold text-brand-text">{profile.fullName || 'Name not provided'} · {profile.email || 'Email not provided'}</p>
                <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={onNavigateToAccount}>Manage profile</Button>
              </div>
            </div>
          </section>

          <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="statement-data-heading">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><FileText size={15} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <h3 id="statement-data-heading" className="text-[10px] font-bold text-brand-text">Statement metadata</h3>
                <p className="mt-1 text-[9px] leading-5 text-brand-secondary">{statements.length} file metadata record{statements.length === 1 ? '' : 's'} shown. File contents are not read or uploaded.</p>
                <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={onNavigateToFinancialData}>Manage statement records</Button>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-brand-sm border border-brand-border p-3.5 sm:p-4" aria-labelledby="data-usage-heading">
          <div className="flex items-start gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><Database size={15} aria-hidden="true" /></span>
            <div>
              <h3 id="data-usage-heading" className="text-[10px] font-bold text-brand-text">Data use</h3>
              <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Financial views use fixed mock data. Selected statement files are checked for extension and size only; no contents are parsed, sent to a server, or analyzed by AI.</p>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="data-export-heading">
          <h3 id="data-export-heading" className="text-[10px] font-bold text-brand-text">Local data export</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Download a JSON summary of the profile/preferences and statement metadata currently available in this browser.</p>
          <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={downloadMyData}>
            <Download size={13} aria-hidden="true" /> Download local data summary
          </Button>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="delete-data-heading">
          <h3 id="delete-data-heading" className="text-[10px] font-bold text-brand-text">Clear local data</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Remove page-session statement rows or locally saved demo profile/settings. These actions do not delete remote data.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant="secondary" size="sm" disabled={statements.length === 0} onClick={() => setDialog({ type: 'statements' })}>
              <Trash2 size={13} aria-hidden="true" /> Remove statement records
            </Button>
            <Button type="button" variant="danger" size="sm" onClick={() => setDialog({ type: 'local-data' })}>Clear local data</Button>
          </div>
        </section>

        <section className="border-t border-brand-border pt-4" aria-labelledby="legal-links-heading">
          <h3 id="legal-links-heading" className="text-[10px] font-bold text-brand-text">Legal information</h3>
          <p className="mt-1 text-[9px] leading-5 text-brand-secondary">These in-page previews describe the prototype only; they are not published legal documents.</p>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold">
            <a href="#privacy-policy-preview" className="text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Privacy policy preview</a>
            <a href="#terms-and-conditions-preview" className="text-brand-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">Terms preview</a>
          </div>
          <div id="privacy-policy-preview" className="mt-4 scroll-mt-24 rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3.5">
            <h4 className="text-[9px] font-bold text-brand-text">Privacy policy · prototype preview</h4>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">Profile and dashboard preference fields may be stored in browser local storage. Statement contents are not read or uploaded, and no live bank connection or AI analysis is active. A production privacy policy must be published before launch.</p>
          </div>
          <div id="terms-and-conditions-preview" className="mt-2 scroll-mt-24 rounded-brand-sm border border-brand-border bg-[#FAFBFC] p-3.5">
            <h4 className="text-[9px] font-bold text-brand-text">Terms and conditions · prototype preview</h4>
            <p className="mt-1 text-[9px] leading-5 text-brand-secondary">This prototype uses illustrative mock data and is not a banking service or financial advice. Production terms and service disclosures have not been configured.</p>
          </div>
        </section>
      </div>

      <PrivacyDialog
        dialog={dialog}
        statementCount={statements.length}
        onClose={() => setDialog(null)}
        onDeleteStatements={confirmDeleteStatements}
        onClearLocalData={() => {
          setDialog(null)
          onClearLocalData()
        }}
      />
    </Card>
  )
}
