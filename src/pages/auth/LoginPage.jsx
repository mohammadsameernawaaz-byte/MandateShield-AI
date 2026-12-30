import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, Eye, EyeOff, LoaderCircle, TriangleAlert } from 'lucide-react'
import { Button, Input } from '../../components/ui'
import { AuthLayout } from './AuthLayout'
import { mockLogin } from '../../services/mockAuth'
import { saveMockSession } from '../../services/settingsStorage'

export function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (event) => {
    event.preventDefault()
    setMessage(null)
    if (!validate()) return
    setLoading(true)
    try {
      const session = await mockLogin(form)
      saveMockSession(session, form.remember)
      setMessage({ type: 'success', text: 'Login successful. Redirecting to your account...' })
      setTimeout(() => navigate('/dashboard'), 900)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  const forgotPassword = () => {
    if (!form.email.trim()) {
      setErrors((current) => ({ ...current, email: 'Enter your email to reset your password.' }))
      return
    }
    setErrors((current) => ({ ...current, email: undefined }))
    setMessage({ type: 'success', text: `Password reset instructions would be sent to ${form.email}.` })
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to review and manage your financial alerts.">
      {message && (
        <div role={message.type === 'error' ? 'alert' : 'status'} className={`mb-5 flex items-start gap-2 rounded-brand-sm border px-3 py-3 text-[12px] ${message.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {message.type === 'success' ? <CheckCircle2 size={16} className="shrink-0" /> : <TriangleAlert size={16} className="shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <Input
          id="login-email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={form.email}
          error={errors.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />

        <div className="mt-4">
          <label htmlFor="login-password" className="mb-1.5 block text-[12px] font-bold text-brand-text">Password</label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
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
        </div>

        <div className="mt-4 flex items-center justify-between">
          <label className="flex items-center gap-2 text-[12px] text-brand-secondary">
            <input type="checkbox" checked={form.remember} onChange={(event) => setForm({ ...form, remember: event.target.checked })} className="h-4 w-4 accent-brand-primary" />
            Remember me
          </label>
          <button type="button" onClick={forgotPassword} className="text-[12px] font-bold text-brand-primary">Forgot password?</button>
        </div>

        <Button type="submit" size="lg" disabled={loading} className="mt-6 w-full">
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          {loading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-6 text-center text-[12px] text-brand-secondary">
        New to MandateShield? <Link to="/register" className="font-bold text-brand-primary">Create an account</Link>
      </p>
    </AuthLayout>
  )
}
