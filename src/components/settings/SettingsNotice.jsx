import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'

const noticeStyles = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  info: 'border-blue-200 bg-blue-50 text-blue-800',
}

const noticeIcons = {
  success: CheckCircle2,
  error: AlertTriangle,
  warning: AlertTriangle,
  info: Info,
}

export function SettingsNotice({ type = 'info', className = '', children }) {
  const Icon = noticeIcons[type] || noticeIcons.info
  const role = type === 'error' ? 'alert' : 'status'

  return (
    <div
      role={role}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      className={`flex items-start gap-2 rounded-brand-sm border px-3.5 py-3 text-[10px] leading-5 ${noticeStyles[type] || noticeStyles.info} ${className}`}
    >
      <Icon size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
