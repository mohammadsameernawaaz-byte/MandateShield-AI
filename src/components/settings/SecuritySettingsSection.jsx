import { useState } from 'react'
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Laptop,
  LockKeyhole,
  LogOut,
  Monitor,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Badge, Button, Card, Input } from '../ui'
import { SettingsDialog } from './SettingsDialog'
import { SettingsNotice } from './SettingsNotice'
import { mockActiveSessions, mockLoginActivity } from '../../data/mockSecurity'

const passwordFields = [
  { id: 'security-current-password', key: 'currentPassword', label: 'Current password', autoComplete: 'current-password' },
  { id: 'security-new-password', key: 'newPassword', label: 'New password', autoComplete: 'new-password' },
  { id: 'security-confirm-password', key: 'confirmPassword', label: 'Confirm new password', autoComplete: 'new-password' },
]

function getPasswordStrength(password) {
  if (!password) return 0
  return [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length
}

function PasswordStrength({ password }) {
  const score = getPasswordStrength(password)
  const labels = ['Not entered', 'Weak', 'Fair', 'Good', 'Strong']
  const colors = [
    'bg-slate-200',
    'bg-red-500',
    'bg-amber-500',
    'bg-emerald-500',
    'bg-emerald-700',
  ]

  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold text-brand-secondary">Password strength</span>
        <span className={`text-[10px] font-bold ${score < 2 ? 'text-brand-secondary' : score < 3 ? 'text-amber-700' : 'text-emerald-700'}`}>
          {labels[score]}
        </span>
      </div>
      <div className="mt-1.5 grid grid-cols-4 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((level) => (
          <span key={level} className={`h-1 rounded-full ${score >= level ? colors[score] : 'bg-slate-200'}`} />
        ))}
      </div>
      <p className="mt-1.5 text-[9px] leading-4 text-brand-secondary">
        Use at least 8 characters. Mixed case, numbers, and symbols improve strength.
      </p>
    </div>
  )
}

function PasswordVisibilityButton({ field, isVisible, onToggle }) {
  const Icon = isVisible ? EyeOff : Eye
  return (
    <button
      type="button"
      aria-label={`${isVisible ? 'Hide' : 'Show'} ${field}`}
      aria-pressed={isVisible}
      onClick={onToggle}
      className="absolute right-1.5 top-[29px] grid h-8 w-8 place-items-center rounded-brand-sm text-brand-secondary hover:bg-slate-100 hover:text-brand-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-accent"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}

function SecurityPreference({ id, checked, onChange, icon: Icon, title, description }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start justify-between gap-4 py-4">
      <span className="flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
          <Icon size={16} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[11px] font-bold text-brand-text">{title}</span>
          <span className="mt-1 block text-[10px] leading-5 text-brand-secondary">{description}</span>
        </span>
      </span>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-slate-200 transition-colors after:absolute after:left-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent peer-focus-visible:ring-offset-2"
      />
    </label>
  )
}

function DeviceIcon({ current, device }) {
  if (/iPhone|Android/i.test(device)) return <Smartphone size={17} aria-hidden="true" />
  if (current) return <Monitor size={17} aria-hidden="true" />
  return <Laptop size={17} aria-hidden="true" />
}

export function SecuritySettingsSection({ onSignOut }) {
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [visibleFields, setVisibleFields] = useState({})
  const [passwordErrors, setPasswordErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [biometricEnabled, setBiometricEnabled] = useState(false)
  const [sessions, setSessions] = useState(mockActiveSessions)
  const [dialog, setDialog] = useState(null)

  const updatePassword = (field, value) => {
    setPasswords((current) => ({ ...current, [field]: value }))
    setPasswordErrors((current) => ({ ...current, [field]: undefined }))
    setNotice(null)
  }

  const submitPassword = (event) => {
    event.preventDefault()
    const errors = {}
    if (!passwords.currentPassword) errors.currentPassword = 'Enter your current password.'
    if (!passwords.newPassword) errors.newPassword = 'Enter a new password.'
    else if (getPasswordStrength(passwords.newPassword) < 3) {
      errors.newPassword = 'Use at least 8 characters and add a mix of character types.'
    }
    if (!passwords.confirmPassword) errors.confirmPassword = 'Confirm your new password.'
    else if (passwords.newPassword !== passwords.confirmPassword) {
      errors.confirmPassword = 'The passwords do not match.'
    }
    if (passwords.currentPassword && passwords.currentPassword === passwords.newPassword) {
      errors.newPassword = 'Choose a password different from your current password.'
    }

    setPasswordErrors(errors)
    if (Object.keys(errors).length) {
      setNotice(null)
      return
    }

    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setVisibleFields({})
    setNotice({
      type: 'success',
      text: 'The new password passed local checks, but no password was changed. This demo cannot verify your current password or connect to a password service.',
    })
  }

  const confirmLogout = () => {
    if (!dialog) return

    if (dialog.type === 'all' || dialog.session.current) {
      if (dialog.type === 'all') setSessions([])
      setDialog(null)
      onSignOut()
      return
    }

    setSessions((current) => current.filter((session) => session.id !== dialog.session.id))
    setDialog(null)
    setNotice({
      type: 'warning',
      text: 'This sample session was removed from the list only. No remote device was contacted or signed out.',
    })
  }

  const dialogInfo = dialog?.type === 'all'
    ? {
        title: 'Log out from all devices?',
        confirmLabel: 'Log out all devices',
        description: 'This clears the mock sign-in for this browser. Other listed devices are illustrative sample sessions and cannot be remotely revoked.',
      }
    : dialog
      ? {
          title: dialog.session.current ? 'Log out this device?' : 'Log out this session?',
          confirmLabel: dialog.session.current ? 'Log out this device' : 'Remove sample session',
          description: dialog.session.current
            ? 'This clears the mock sign-in for this browser. No server session is connected.'
            : 'This removes the sample row from this page only. A real remote session cannot be revoked in this demo.',
        }
      : null

  return (
    <div id="security" className="scroll-mt-24 space-y-4">
      <Card className="overflow-hidden">
        <div className="flex items-start gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <LockKeyhole size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Security settings</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Password, sign-in preferences, and session activity for this demo account.</p>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-4">
            <h3 className="text-[11px] font-bold text-brand-text">Change password</h3>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">These checks happen in your browser only. The current password is not verified and no password is stored or changed.</p>
          </div>

          <form onSubmit={submitPassword} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              {passwordFields.map(({ id, key, label, autoComplete }) => (
                <div key={id} className={key === 'currentPassword' ? 'sm:col-span-2' : ''}>
                  <div className="relative [&>div>input]:pr-11">
                    <Input
                      id={id}
                      label={label}
                      type={visibleFields[key] ? 'text' : 'password'}
                      autoComplete={autoComplete}
                      required
                      value={passwords[key]}
                      error={passwordErrors[key]}
                      onChange={(event) => updatePassword(key, event.target.value)}
                    />
                    <PasswordVisibilityButton
                      field={label.toLowerCase()}
                      isVisible={Boolean(visibleFields[key])}
                      onToggle={() => setVisibleFields((current) => ({ ...current, [key]: !current[key] }))}
                    />
                  </div>
                  {key === 'newPassword' && <PasswordStrength password={passwords.newPassword} />}
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <Button type="submit"><KeyRound size={14} aria-hidden="true" /> Validate password</Button>
            </div>
          </form>

          {notice && (
            <SettingsNotice type={notice.type} className="mt-4">{notice.text}</SettingsNotice>
          )}
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-brand-border px-4 py-4 sm:px-5">
          <h2 className="text-[12px] font-bold">Sign-in preferences</h2>
          <p className="mt-1 text-[10px] leading-5 text-brand-secondary">These are temporary page-only preferences; they are not saved or enforced.</p>
        </div>
        <div className="divide-y divide-brand-border px-4 sm:px-5">
          <SecurityPreference
            id="security-two-factor"
            checked={twoFactorEnabled}
            onChange={setTwoFactorEnabled}
            icon={ShieldCheck}
            title="Two-factor authentication"
            description="Preference only. No second-factor verification is configured or required."
          />
          <SecurityPreference
            id="security-biometric"
            checked={biometricEnabled}
            onChange={setBiometricEnabled}
            icon={Fingerprint}
            title="Biometric login"
            description="Preference only. This demo does not use a device biometric API or enforce biometric sign-in."
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
          <div>
            <h2 className="text-[12px] font-bold">Active sessions</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Illustrative device records. Remote sessions are not connected to a service.</p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={sessions.length === 0}
            onClick={() => setDialog({ type: 'all' })}
          >
            <LogOut size={13} aria-hidden="true" />
            Log out all devices
          </Button>
        </div>

        <div className="divide-y divide-brand-border px-4 sm:px-5">
          {sessions.length === 0 ? (
            <p className="py-5 text-[11px] text-brand-secondary">No sample sessions are active.</p>
          ) : sessions.map((session) => (
            <div key={session.id} className="flex flex-wrap items-center gap-3 py-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-brand-sm bg-[#F1F5F9] text-brand-secondary">
                <DeviceIcon current={session.current} device={session.device} />
              </div>
              <div className="min-w-[150px] flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[11px] font-bold text-brand-text">{session.device}</h3>
                  {session.current && <Badge variant="success">Current device</Badge>}
                </div>
                <p className="mt-1 text-[10px] text-brand-secondary">{session.detail}</p>
                <p className="mt-1 text-[9px] text-brand-secondary">{session.location} · Last active {session.lastActive}</p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                aria-label={session.current ? 'Log out this device' : `Log out ${session.device}`}
                onClick={() => setDialog({ type: 'session', session })}
              >
                Log out
              </Button>
            </div>
          ))}
        </div>
        <p className="border-t border-brand-border bg-[#FAFBFC] px-4 py-3 text-[9px] leading-4 text-brand-secondary sm:px-5">
          Removing a sample session only updates this screen. The current browser mock sign-in can be cleared; real devices cannot be remotely signed out here.
        </p>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-start gap-3 border-b border-brand-border px-4 py-4 sm:px-5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-brand-sm bg-[#EEF3F8] text-brand-primary">
            <ShieldCheck size={16} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[12px] font-bold">Recent login activity</h2>
            <p className="mt-1 text-[10px] leading-5 text-brand-secondary">Sample activity only; no live authentication events are available.</p>
          </div>
        </div>
        <ol className="divide-y divide-brand-border px-4 sm:px-5">
          {mockLoginActivity.map((activity) => (
            <li key={activity.id} className="flex flex-wrap items-center gap-3 py-4">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 size={15} aria-hidden="true" />
              </div>
              <div className="min-w-[160px] flex-1">
                <p className="text-[11px] font-semibold text-brand-text">{activity.event}</p>
                <p className="mt-1 text-[10px] text-brand-secondary">{activity.device} · {activity.location}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="success">{activity.result}</Badge>
                <time className="text-[9px] text-brand-secondary">{activity.time}</time>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      {dialogInfo && (
        <SettingsDialog
          title={dialogInfo.title}
          description={dialogInfo.description}
          onClose={() => setDialog(null)}
          actions={(
            <>
              <Button type="button" variant="secondary" onClick={() => setDialog(null)}>Cancel</Button>
              <Button type="button" variant="danger" onClick={confirmLogout}>{dialogInfo.confirmLabel}</Button>
            </>
          )}
        />
      )}
    </div>
  )
}
