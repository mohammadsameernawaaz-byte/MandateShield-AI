import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, LoaderCircle, TriangleAlert } from 'lucide-react'
import { Button, Input } from '../../components/ui'
import { AuthLayout } from './AuthLayout'
import { mockRegister } from '../../services/mockAuth'
import { saveMockSession } from '../../services/settingsStorage'

export function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Enter a display name.'
    else if (form.fullName.trim().length < 2) next.fullName = 'Enter at least 2 characters.'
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
      const session = await mockRegister(form)
      saveMockSession(session, true)
      setMessage({ type: 'success', text: 'Demo profile ready. Opening the sample dashboard...' })
      setTimeout(() => navigate('/dashboard'), 700)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Create a demo profile" subtitle="Your name and email are saved locally to personalize this browser demo.">
      {message && (
        <div role={message.type === 'error' ? 'alert' : 'status'} className={`mb-5 flex items-start gap-2 rounded-brand-sm border px-3 py-3 text-[12px] ${message.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
          {message.type === 'success' ? <CheckCircle2 size={16} className="shrink-0" /> : <TriangleAlert size={16} className="shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <Input
          id="register-name"
          label="Display name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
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
        <p className="mt-4 text-[11px] leading-5 text-brand-secondary">
          This creates a temporary local demo session—not a real account. No password is requested or stored.
        </p>
        <Button type="submit" size="lg" disabled={loading} className="mt-5 w-full">
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          {loading ? 'Preparing demo...' : 'Continue to demo'}
        </Button>
      </form>
      <p className="mt-6 text-center text-[12px] text-brand-secondary">
        Already have a demo session? <Link to="/login" className="font-bold text-brand-primary">Open demo sign-in</Link>
      </p>
    </AuthLayout>
  )
}
