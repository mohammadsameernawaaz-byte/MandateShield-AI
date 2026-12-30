import { useEffect, useRef } from 'react'
import { AlertTriangle, CircleAlert, X } from 'lucide-react'
import { Card } from '../ui'

const toneStyles = {
  danger: 'bg-red-50 text-red-700',
  warning: 'bg-amber-50 text-amber-700',
  info: 'bg-[#EEF3F8] text-brand-primary',
}

const focusableSelector = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'

export function SettingsDialog({
  title,
  description,
  children,
  actions,
  onClose,
  role = 'alertdialog',
  tone = 'warning',
  icon,
  initialFocusRef,
  showClose = false,
}) {
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const Icon = icon || (tone === 'danger' ? AlertTriangle : CircleAlert)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    const previouslyFocused = document.activeElement
    const focusableElements = () => (
      [...(dialog?.querySelectorAll(focusableSelector) || [])]
        .filter((element) => element.getClientRects().length > 0)
    )
    const firstFocusTarget = initialFocusRef?.current || focusableElements()[0] || dialog
    firstFocusTarget?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current?.()
        return
      }

      if (event.key !== 'Tab') return
      const elements = focusableElements()
      if (elements.length === 0) {
        event.preventDefault()
        dialog?.focus()
        return
      }

      const first = elements[0]
      const last = elements[elements.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused instanceof HTMLElement && document.contains(previouslyFocused)) {
        previouslyFocused.focus()
      }
    }
  }, [initialFocusRef])

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/45 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <Card
        ref={dialogRef}
        as="div"
        role={role}
        aria-modal="true"
        aria-labelledby="settings-dialog-title"
        aria-describedby="settings-dialog-description"
        tabIndex={-1}
        className="max-h-[calc(100vh-2rem)] w-full max-w-[460px] overflow-y-auto p-5 shadow-xl"
      >
        <div className="flex items-start gap-3">
          <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm ${toneStyles[tone] || toneStyles.info}`}>
            <Icon size={17} aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="settings-dialog-title" className="text-[13px] font-bold text-brand-text">{title}</h2>
            <p id="settings-dialog-description" className="mt-1.5 break-words text-[10px] leading-5 text-brand-secondary">{description}</p>
          </div>
          {showClose && (
            <button type="button" onClick={onClose} aria-label="Close dialog" className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent">
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
        {children && <div className="mt-4">{children}</div>}
        {actions && <div className="mt-5 flex flex-wrap justify-end gap-2">{actions}</div>}
      </Card>
    </div>
  )
}
