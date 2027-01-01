import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, LoaderCircle, TriangleAlert } from 'lucide-react'
import { Button, Input } from '../../components/ui'
import { AuthLayout } from './AuthLayout'
import { mockLogin } from '../../services/mockAuth'
import { saveMockSession } from '../../services/settingsStorage'

export function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', remember: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.email.trim()) next.email = 'Enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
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
      setMessage({ type: 'success', text: 'Demo session ready. Opening the sample dashboard...' })
      setTimeout(() => navigate('/dashboard'), 700)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Open a demo session" subtitle="Enter an email to personalize the sample dashboard in this browser.">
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
        <p className="mt-4 text-[11px] leading-5 text-brand-secondary">
          This does not authenticate an account. No password is requested or stored.
        </p>
        <label className="mt-4 flex items-center gap-2 text-[12px] text-brand-secondary">
          <input type="checkbox" checked={form.remember} onChange={(event) => setForm({ ...form, remember: event.target.checked })} className="h-4 w-4 accent-brand-primary" />
          Keep this demo session in this browser
        </label>
        <Button type="submit" size="lg" disabled={loading} className="mt-6 w-full">
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          {loading ? 'Preparing demo...' : 'Continue to demo'}
        </Button>
      </form>
      <p className="mt-6 text-center text-[12px] text-brand-secondary">
        Want a local display name? <Link to="/register" className="font-bold text-brand-primary">Create a demo profile</Link>
      </p>
    </AuthLayout>
  )
}
