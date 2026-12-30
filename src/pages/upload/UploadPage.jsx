import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  FileText,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { Badge, Button, Card } from '../../components/ui'
import {
  MAX_STATEMENT_SIZE_BYTES,
  mockUploadStatement,
  validateStatementFile,
} from '../../services/statementUpload'

const formatFileSize = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const formatLimit = () => `${MAX_STATEMENT_SIZE_BYTES / (1024 * 1024)} MB`

const resultMetrics = [
  { key: 'totalTransactions', label: 'Total transactions found', detail: 'Across the statement period', icon: FileText },
  { key: 'recurringPayments', label: 'Recurring payments identified', detail: 'Potential subscriptions and mandates', icon: RefreshCw },
  { key: 'possiblePriceIncreases', label: 'Possible price increases', detail: 'Charges that may have changed', icon: CircleAlert },
  { key: 'upcomingDeductions', label: 'Upcoming deductions', detail: 'Expected based on recurring patterns', icon: CheckCircle2 },
]

export function UploadPage() {
  const inputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [stage, setStage] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [analysis, setAnalysis] = useState(null)

  const clearFile = () => {
    setSelectedFile(null)
    setStage('idle')
    setProgress(0)
    setError('')
    setAnalysis(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  const selectFile = (file) => {
    if (!file || stage === 'uploading' || stage === 'processing') return
    setSelectedFile(file)
    setProgress(0)
    setAnalysis(null)
    const validationError = validateStatementFile(file)
    setError(validationError)
    setStage(validationError ? 'error' : 'idle')
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    selectFile(event.dataTransfer.files?.[0])
  }

  const startUpload = async () => {
    if (!selectedFile) {
      setError('Choose a PDF or CSV statement to continue.')
      setStage('error')
      return
    }

    const validationError = validateStatementFile(selectedFile)
    if (validationError) {
      setError(validationError)
      setStage('error')
      return
    }

    setError('')
    setAnalysis(null)
    setProgress(0)
    setStage('uploading')

    try {
      const response = await mockUploadStatement(selectedFile, setProgress)
      setStage('processing')
      await new Promise((resolve) => window.setTimeout(resolve, 750))
      setAnalysis(response)
      setStage('success')
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'The statement could not be processed. Try again.')
      setStage('error')
    }
  }

  const busy = stage === 'uploading' || stage === 'processing'
  const canStart = Boolean(selectedFile) && !busy && !validateStatementFile(selectedFile)

  return (
    <div className="min-h-screen bg-brand-background">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="flex items-center gap-2 text-[12px] font-semibold text-brand-secondary hover:text-brand-primary">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to dashboard</span><span className="sm:hidden">Dashboard</span>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-[13px] font-bold text-brand-text">
            <span className="grid h-8 w-8 place-items-center rounded-brand-sm bg-brand-primary text-white"><ShieldCheck size={17} /></span>
            <span>MandateShield</span>
          </Link>
          <span className="w-[110px] text-right text-[10px] font-semibold text-brand-secondary">Statement analysis</span>
        </div>
      </header>

      <main className="mx-auto max-w-[940px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <Badge variant="info">PDF and CSV statements</Badge>
          <h1 className="mt-4 text-[31px] font-bold leading-tight tracking-[-0.035em] text-brand-primary sm:text-[42px]">
            Understand where your money goes.
          </h1>
          <p className="mx-auto mt-4 max-w-[590px] text-[13px] leading-6 text-brand-secondary sm:text-[15px]">
            Upload your bank statement to identify recurring payments and potential financial risks.
          </p>
        </div>

        <Card className="mx-auto mt-8 max-w-[760px] overflow-hidden">
          <div className="border-b border-brand-border px-5 py-4 sm:px-7">
            <h2 className="text-[14px] font-bold">Upload a statement</h2>
            <p className="mt-1 text-[11px] text-brand-secondary">Select a statement file saved on your device.</p>
          </div>
          <div className="p-5 sm:p-7">
            <div
              onDragEnter={(event) => { event.preventDefault(); setIsDragging(true) }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
              }}
              onDrop={handleDrop}
              className={`rounded-brand-md border border-dashed px-4 py-8 text-center transition-colors sm:py-10 ${isDragging ? 'border-brand-primary bg-[#EEF3F8]' : 'border-slate-300 bg-[#FAFBFC]'}`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.csv,application/pdf,text/csv"
                disabled={busy}
                className="sr-only"
                aria-label="Select a PDF or CSV bank statement"
                onChange={(event) => {
                  selectFile(event.target.files?.[0])
                  event.target.value = ''
                }}
              />
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-white text-brand-primary shadow-sm">
                <Upload size={20} />
              </div>
              <p className="mt-4 text-[13px] font-bold text-brand-text">
                Drop your statement here, or{' '}
                <button type="button" onClick={() => inputRef.current?.click()} className="text-brand-primary underline underline-offset-2">
                  browse files
                </button>
              </p>
              <p className="mt-2 text-[10px] text-brand-secondary">PDF or CSV · Up to {formatLimit()}</p>
            </div>

            {selectedFile && (
              <div className={`mt-4 flex items-center gap-3 rounded-brand-sm border px-3 py-3 ${error ? 'border-red-200 bg-red-50' : 'border-brand-border bg-white'}`}>
                <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${error ? 'bg-red-100 text-red-700' : 'bg-[#EEF3F8] text-brand-primary'}`}>
                  <FileText size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11px] font-bold text-brand-text">{selectedFile.name}</div>
                  <div className="mt-1 text-[10px] text-brand-secondary">{formatFileSize(selectedFile.size)}</div>
                </div>
                {!busy && (
                  <button type="button" onClick={clearFile} className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-100" aria-label="Remove selected file">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            )}

            {error && (
              <div role="alert" className="mt-3 flex items-start gap-2 rounded-brand-sm border border-red-200 bg-red-50 px-3 py-2.5 text-[11px] text-red-700">
                <CircleAlert size={15} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {busy && (
              <div className="mt-5" role="status" aria-live="polite">
                <div className="flex items-center justify-between text-[10px] font-semibold text-brand-secondary">
                  <span className="flex items-center gap-2 text-brand-text">
                    <LoaderCircle size={14} className="animate-spin text-brand-primary" />
                    {stage === 'uploading' ? 'Uploading statement…' : 'Preparing your preview…'}
                  </span>
                  <span>{stage === 'uploading' ? `${progress}%` : 'Almost done'}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full bg-brand-primary transition-all duration-300 ${stage === 'processing' ? 'w-full animate-pulse' : ''}`}
                    style={stage === 'uploading' ? { width: `${progress}%` } : undefined}
                  />
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[390px] text-[10px] leading-5 text-brand-secondary">
                Demo processing only. File contents are not read or sent to a service.
              </p>
              {stage !== 'success' && (
                <Button onClick={startUpload} disabled={!canStart}>
                  {busy ? 'Please wait…' : 'Analyse statement'}
                </Button>
              )}
            </div>
          </div>
        </Card>

        {stage === 'success' && analysis && (
          <section className="mx-auto mt-6 max-w-[760px]" aria-live="polite">
            <div className="mb-3 flex items-start gap-3 rounded-brand-sm border border-emerald-200 bg-emerald-50 px-4 py-3">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-700" />
              <div>
                <h2 className="text-[12px] font-bold text-emerald-900">Demo preview is ready</h2>
                <p className="mt-1 text-[10px] leading-5 text-emerald-800">
                  These are illustrative sample figures, not findings from {analysis.fileName}. The file contents have not been analysed.
                </p>
              </div>
              <button onClick={() => { setStage('idle'); setAnalysis(null) }} className="ml-auto text-emerald-700" aria-label="Dismiss demo results"><X size={15} /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {resultMetrics.map(({ key, label, detail, icon: Icon }) => (
                <Card key={key} className="flex items-start gap-3 p-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary"><Icon size={17} /></div>
                  <div>
                    <div className="text-[10px] font-semibold text-brand-secondary">{label}</div>
                    <div className="mt-1 text-[23px] font-bold tracking-tight text-brand-text">{analysis.results[key]}</div>
                    <div className="mt-1 text-[9px] text-brand-secondary">{detail}</div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        <div className="mx-auto mt-6 flex max-w-[760px] items-start gap-2 rounded-brand-sm border border-brand-border bg-white px-4 py-3 text-[10px] leading-5 text-brand-secondary">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-brand-primary" />
          <p>MandateShield does not connect to your bank. This demo keeps the selected file in your browser and does not upload it.</p>
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/dashboard" className="flex items-center gap-1.5 text-[11px] font-bold text-brand-primary hover:underline">
            Return to dashboard <ArrowLeft size={13} className="rotate-180" />
          </Link>
        </div>
      </main>
    </div>
  )
}
