import { useRef, useState } from 'react'
import {
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  LoaderCircle,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { MAX_STATEMENT_SIZE_BYTES } from '../../services/statementUpload'
import { SettingsDialog } from './SettingsDialog'
import { SettingsNotice } from './SettingsNotice'

const allowedFormats = new Set(['pdf', 'csv', 'xlsx'])

function getFileFormat(fileName) {
  return fileName.split('.').pop()?.toUpperCase() || 'FILE'
}

function validateFinancialStatement(file) {
  const extension = file.name.split('.').pop()?.toLowerCase()
  if (!allowedFormats.has(extension)) return 'Choose a PDF, CSV, or XLSX statement.'
  if (file.size === 0) return 'This file is empty. Choose a statement with data.'
  if (file.size > MAX_STATEMENT_SIZE_BYTES) {
    return `The file exceeds the 10 MB limit. Choose a smaller statement.`
  }
  return ''
}

function formatUploadDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.ceil(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function escapeCsv(value) {
  const text = String(value ?? '')
  const safeText = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text
  return `"${safeText.replaceAll('"', '""')}"`
}

function downloadFile(fileName, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function StatementList({ statements, onDelete, onView }) {
  if (statements.length === 0) {
    return (
      <div className="px-4 py-10 text-center sm:px-6">
        <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#EEF3F8] text-brand-primary">
          <FileText size={18} aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-[11px] font-bold text-brand-text">No statements in this page session</h3>
        <p className="mx-auto mt-1 max-w-[360px] text-[10px] leading-5 text-brand-secondary">
          Choose a PDF, CSV, or XLSX file to add its metadata to this demo list. No file contents are read or uploaded.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] text-left">
        <thead className="bg-[#F8FAFC] text-[9px] font-semibold text-brand-secondary">
          <tr>
            <th scope="col" className="px-4 py-3">Statement</th>
            <th scope="col" className="px-3 py-3">Upload date</th>
            <th scope="col" className="px-3 py-3">Format</th>
            <th scope="col" className="px-3 py-3">Status</th>
            <th scope="col" className="px-3 py-3">Transactions</th>
            <th scope="col" className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {statements.map((statement) => (
            <tr key={statement.id} className="border-t border-brand-border">
              <th scope="row" className="max-w-[230px] px-4 py-3 text-[10px] font-semibold text-brand-text">
                <span className="block truncate">{statement.fileName}</span>
                {statement.isSample && <span className="mt-1 block text-[9px] font-normal text-brand-secondary">Illustrative sample metadata</span>}
              </th>
              <td className="whitespace-nowrap px-3 py-3 text-[10px] text-brand-secondary">{formatUploadDate(statement.uploadedAt)}</td>
              <td className="px-3 py-3"><Badge variant="neutral">{statement.format}</Badge></td>
              <td className="px-3 py-3">
                <Badge variant={statement.status === 'Sample ready' ? 'success' : 'neutral'}>{statement.status}</Badge>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-[10px] text-brand-secondary">
                {statement.transactionCount === null ? 'Not available' : `${statement.transactionCount} (sample)`}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <button
                    type="button"
                    aria-label={`View details for ${statement.fileName}`}
                    onClick={() => onView(statement)}
                    className="grid h-8 w-8 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-100 hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent"
                  >
                    <Eye size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${statement.fileName}`}
                    onClick={() => onDelete(statement)}
                    className="grid h-8 w-8 place-items-center rounded-brand-sm text-brand-secondary hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StatementDialog({ statement, onClose, onConfirmDelete }) {
  if (!statement) return null

  const deleting = statement.dialogType === 'delete'
  return (
    <SettingsDialog
      role={deleting ? 'alertdialog' : 'dialog'}
      tone={deleting ? 'danger' : 'info'}
      icon={deleting ? Trash2 : FileText}
      title={deleting ? 'Delete statement record?' : 'Statement details'}
      description={statement.fileName}
      onClose={onClose}
      actions={deleting
        ? (
            <>
              <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
              <Button type="button" variant="danger" onClick={() => onConfirmDelete(statement.id)}>Delete record</Button>
            </>
          )
        : <Button type="button" variant="secondary" onClick={onClose}>Close</Button>}
      showClose={!deleting}
    >
      {deleting ? (
        <p className="text-[10px] leading-5 text-brand-secondary">
          This removes the row from this browser page only. It does not delete or change the file on your device or any server.
        </p>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-brand-border pt-4 text-[10px]">
            <div><dt className="text-brand-secondary">Upload date</dt><dd className="mt-1 font-semibold text-brand-text">{formatUploadDate(statement.uploadedAt)}</dd></div>
            <div><dt className="text-brand-secondary">File format</dt><dd className="mt-1 font-semibold text-brand-text">{statement.format}</dd></div>
            <div><dt className="text-brand-secondary">Status</dt><dd className="mt-1 font-semibold text-brand-text">{statement.status}</dd></div>
            <div><dt className="text-brand-secondary">Transaction count</dt><dd className="mt-1 font-semibold text-brand-text">{statement.transactionCount === null ? 'Not available' : `${statement.transactionCount} (sample only)`}</dd></div>
          </dl>
          <p className="mt-4 rounded-brand-sm border border-[#E6EBF0] bg-[#FAFBFC] px-3 py-2.5 text-[9px] leading-5 text-brand-secondary">
            {statement.isSample
              ? 'This is illustrative sample metadata. Its count is not extracted from a real statement.'
              : 'This file was not uploaded or analyzed. Its contents and transaction details are not available in this demo.'}
          </p>
        </>
      )}
    </SettingsDialog>
  )
}

export function FinancialDataSettingsSection({ statements, setStatements }) {
  const inputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [notice, setNotice] = useState(null)
  const [dialog, setDialog] = useState(null)
  const [exportMessage, setExportMessage] = useState('')

  const selectFile = (file) => {
    setNotice(null)
    setExportMessage('')
    if (!file) return

    const error = validateFinancialStatement(file)
    if (error) {
      setSelectedFile(null)
      setNotice({ type: 'error', text: error })
      return
    }

    setSelectedFile(file)
    setNotice({ type: 'info', text: 'File type and size passed local checks. The file contents have not been opened.' })
  }

  const addStatement = async () => {
    if (!selectedFile || uploading) return

    setUploading(true)
    setProgress(0)
    setNotice({ type: 'info', text: 'Adding statement metadata to this page. No file data is being sent.' })
    for (const nextProgress of [20, 45, 70, 100]) {
      await new Promise((resolve) => window.setTimeout(resolve, 180))
      setProgress(nextProgress)
    }

    const record = {
      id: `local-statement-${Date.now()}`,
      fileName: selectedFile.name,
      uploadedAt: new Date().toISOString().slice(0, 10),
      format: getFileFormat(selectedFile.name),
      status: 'Local only · not analyzed',
      transactionCount: null,
      isSample: false,
    }
    setStatements((current) => [record, ...current])
    setSelectedFile(null)
    setUploading(false)
    setNotice({
      type: 'success',
      text: 'Statement metadata added to this page session. The file was not uploaded to a server or analyzed.',
    })
    if (inputRef.current) inputRef.current.value = ''
  }

  const deleteStatement = (id) => {
    setStatements((current) => current.filter((statement) => statement.id !== id))
    setDialog(null)
    setNotice({ type: 'success', text: 'Statement record removed from this page session only.' })
  }

  const exportTransactionHistory = () => {
    const csv = [
      ['transaction_date', 'description', 'amount_inr', 'category'].map(escapeCsv).join(','),
    ].join('\r\n')
    downloadFile('mandateshield-transaction-history.csv', `${csv}\r\n`, 'text/csv;charset=utf-8')
    setExportMessage('An empty CSV template was downloaded. No transaction history is available because statement contents are not analyzed in this demo.')
  }

  const downloadFinancialReport = () => {
    const lines = [
      'MandateShield financial data report',
      'Demo export: this report contains statement file metadata only.',
      'No statement contents or transaction details have been read or analyzed.',
      '',
      `Statement records in this page: ${statements.length}`,
      ...statements.map((statement) => (
        `- ${statement.fileName} | ${statement.format} | ${formatUploadDate(statement.uploadedAt)} | ${statement.status} | ${
          statement.transactionCount === null
            ? 'Transaction count unavailable'
            : `${statement.transactionCount} transactions (illustrative sample count)`
        }`
      )),
    ]
    downloadFile('mandateshield-financial-data-report.txt', lines.join('\r\n'), 'text/plain;charset=utf-8')
    setExportMessage('Financial data report downloaded. It contains statement metadata only, not analyzed transaction details.')
  }

  const dialogStatement = dialog
    ? { ...dialog.statement, dialogType: dialog.type }
    : null

  return (
    <Card id="financial-data" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <FileSpreadsheet size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Financial data</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Manage statement file metadata and available exports.</p>
          </div>
        </div>
        <Badge variant="neutral">Statement uploads · no bank connection</Badge>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-brand-sm border border-[#DCE6EE] bg-[#F7FAFC] p-3.5">
          <p className="text-[10px] leading-5 text-brand-secondary">
            Statements are selected from your device, not connected through live banking. All listed records are illustrative metadata; this demo does not read or send file contents to a server. Sample transaction counts are placeholders, not actual statement data.
          </p>
        </div>

        {notice && (
          <SettingsNotice type={notice.type}>{notice.text}</SettingsNotice>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[11px] font-bold text-brand-text">Bank statements</h3>
            <p className="mt-1 text-[9px] leading-4 text-brand-secondary">{statements.length} file record{statements.length === 1 ? '' : 's'} in this page session</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={exportTransactionHistory}>
              <Download size={13} aria-hidden="true" />
              Export transaction history
            </Button>
            <Button type="button" size="sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
              <Upload size={13} aria-hidden="true" />
              Upload new statement
            </Button>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.csv,.xlsx,application/pdf,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          aria-label="Choose a PDF, CSV, or XLSX statement"
          className="sr-only"
          disabled={uploading}
          onChange={(event) => {
            selectFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />

        {selectedFile && (
          <div className="flex flex-wrap items-center gap-3 rounded-brand-sm border border-brand-border bg-white px-3.5 py-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><FileText size={15} aria-hidden="true" /></div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold text-brand-text">{selectedFile.name}</p>
              <p className="mt-1 text-[9px] text-brand-secondary">{getFileFormat(selectedFile.name)} · {formatFileSize(selectedFile.size)}</p>
            </div>
            <Button type="button" size="sm" onClick={addStatement} disabled={uploading}>
              {uploading ? 'Adding locally…' : 'Add record (demo)'}
            </Button>
            {!uploading && (
              <button type="button" aria-label="Remove selected statement" onClick={() => setSelectedFile(null)} className="grid h-8 w-8 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-100">
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {uploading && (
          <div role="status" aria-live="polite" className="rounded-brand-sm border border-brand-border bg-white p-3.5">
            <div className="flex items-center justify-between gap-3 text-[10px] font-semibold text-brand-secondary">
              <span className="flex items-center gap-2 text-brand-text"><LoaderCircle size={14} className="animate-spin text-brand-primary" aria-hidden="true" />Adding local file metadata…</span>
              <span>{progress}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-brand-primary transition-all duration-200" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="overflow-hidden rounded-brand-sm border border-brand-border">
          <StatementList
            statements={statements}
            onDelete={(statement) => setDialog({ type: 'delete', statement })}
            onView={(statement) => setDialog({ type: 'details', statement })}
          />
        </div>

        <div className="grid gap-3 border-t border-brand-border pt-4 sm:grid-cols-2">
          <div className="rounded-brand-sm border border-brand-border p-3.5">
            <h3 className="text-[10px] font-bold text-brand-text">Transaction history</h3>
            <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">No real transaction records are available to export. The CSV action downloads an empty template rather than inventing transaction details.</p>
          </div>
          <div className="rounded-brand-sm border border-brand-border p-3.5">
            <h3 className="text-[10px] font-bold text-brand-text">Financial data report</h3>
            <p className="mt-1.5 text-[9px] leading-5 text-brand-secondary">Download a local report containing statement metadata only. It does not include spending analysis or transaction data.</p>
            <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={downloadFinancialReport}>
              <Download size={13} aria-hidden="true" />
              Download financial report
            </Button>
          </div>
        </div>

        {exportMessage && <p role="status" className="text-[9px] leading-5 text-brand-secondary">{exportMessage}</p>}
      </div>

      {dialog && (
        <StatementDialog
          statement={dialogStatement}
          onClose={() => setDialog(null)}
          onConfirmDelete={deleteStatement}
        />
      )}
    </Card>
  )
}
