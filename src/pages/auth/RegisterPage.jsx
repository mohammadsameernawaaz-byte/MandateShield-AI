import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, Eye, EyeOff, LoaderCircle, TriangleAlert, X } from 'lucide-react'
import { Button, Input } from '../../components/ui'
import { AuthLayout } from './AuthLayout'
import { mockRegister } from '../../services/mockAuth'

function passwordStrength(password) {
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return Math.min(score, 4)
}

export function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', terms: false })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [policy, setPolicy] = useState('')
  const strength = useMemo(() => passwordStrength(form.password), [form.password])

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required.'
    else if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    else if (form.password.length < 8) next.password = 'Use at least 8 characters.'
    if (!form.confirmPassword) next.confirmPassword = 'Confirm your password.'
    else if (form.password !== form.confirmPassword) next.confirmPassword = 'Passwords do not match.'
    if (!form.terms) next.terms = 'Accept the terms to create an account.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (event) => {
    event.preventDefault()
    setMessage(null)
    if (!validate()) return

    setLoading(true)
    try {
      await mockRegister(form)
      setMessage({ type: 'success', text: 'Account created successfully. Redirecting to sign in...' })
      setTimeout(() => navigate('/login'), 1000)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  const strengthLabels = ['Not set', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColours = ['bg-slate-200', 'bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-emerald-500']

  return (
    <AuthLayout title="Create your account" subtitle="Start reviewing recurring payments and financial alerts.">
      {message && (
        <div role={message.type === 'error' ? 'alert' : 'status'} className={`mb-5 flex items-start gap-2 rounded-brand-sm border px-3 py-3 text-[12px] ${message.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {message.type === 'success' ? <CheckCircle2 size={16} className="shrink-0" /> : <TriangleAlert size={16} className="shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <Input
          id="register-name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Arjun Mehta"
          value={form.fullName}
          error={errors.fullName}
          onChange={(event) => setForm({ ...form, fullName: event.target.value })}
        />

        <div className="mt-4">
          <Input
            id="register-email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={form.email}
            error={errors.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </div>

        <div className="mt-4">
          <label htmlFor="register-password" className="mb-1.5 block text-[12px] font-bold text-brand-text">Password</label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={form.password}
              aria-invalid={Boolean(errors.password)}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="h-10 w-full rounded-brand-sm border border-brand-border bg-white px-3 pr-10 text-[13px] outline-none focus:border-brand-primary"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-secondary" aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {errors.password && <p className="mt-1.5 text-[11px] text-red-600">{errors.password}</p>}
          <div className="mt-2">
            <div className="grid grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((level) => (
                <div key={level} className={`h-1 rounded-full ${strength >= level ? strengthColours[strength] : 'bg-slate-200'}`} />
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-brand-secondary">Password strength: <span className="font-bold">{strengthLabels[strength]}</span></p>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="register-confirm" className="mb-1.5 block text-[12px] font-bold text-brand-text">Confirm password</label>
          <input
            id="register-confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            aria-invalid={Boolean(errors.confirmPassword)}
            onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })}
            className="h-10 w-full rounded-brand-sm border border-brand-border bg-white px-3 text-[13px] outline-none focus:border-brand-primary"
          />
          {errors.confirmPassword && <p className="mt-1.5 text-[11px] text-red-600">{errors.confirmPassword}</p>}
        </div>

        <div className="mt-5">
          <label className="flex items-start gap-2 text-[12px] leading-5 text-brand-secondary">
            <input type="checkbox" checked={form.terms} onChange={(event) => setForm({ ...form, terms: event.target.checked })} className="mt-0.5 h-4 w-4 shrink-0 accent-brand-primary" />
            <span>I agree to the <button type="button" onClick={() => setPolicy('terms')} className="font-bold text-brand-primary">Demo Terms</button> and acknowledge the <button type="button" onClick={() => setPolicy('privacy')} className="font-bold text-brand-primary">Privacy Summary</button>.</span>
          </label>
          {errors.terms && <p className="mt-1.5 text-[11px] text-red-600">{errors.terms}</p>}
        </div>

        <Button type="submit" size="lg" disabled={loading} className="mt-6 w-full">
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
      <p className="mt-6 text-center text-[12px] text-brand-secondary">
        Already have an account? <Link to="/login" className="font-bold text-brand-primary">Sign in</Link>
      </p>
      {policy && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#142D4E]/30 px-4" role="dialog" aria-modal="true" aria-labelledby="policy-title">
          <div className="w-full max-w-md rounded-brand-md border border-brand-border bg-white p-5 shadow-xl">
            <div className="flex items-center">
              <h2 id="policy-title" className="text-[14px] font-bold">{policy === 'terms' ? 'Demo terms' : 'Privacy summary'}</h2>
              <button type="button" onClick={() => setPolicy('')} className="ml-auto text-brand-secondary" aria-label="Close notice"><X size={17} /></button>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-brand-secondary">
              {policy === 'terms'
                ? 'This prototype uses mock authentication and illustrative financial data. It is not a bank, does not provide financial advice, and does not perform transactions.'
                : 'The prototype does not connect to a bank or transmit statement files. Mock sign-in and saved preferences may be stored in this browser only.'}
            </p>
            <p className="mt-2 text-[10px] text-slate-400">This is an explanatory demo notice, not a complete legal policy.</p>
            <Button type="button" onClick={() => setPolicy('')} className="mt-5 w-full">Close</Button>
          </div>
        </div>
      )}
    </AuthLayout>
  )
}
