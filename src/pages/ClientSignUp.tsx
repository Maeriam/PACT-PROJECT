import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wrench, User, Mail, Phone, Lock } from 'lucide-react'
import { NIGERIAN_STATES } from '../data/mock'
import { useApp } from '../context/AppContext'
import { Button, Input, Select } from '../components/ui'

export default function ClientSignUp() {
  const navigate = useNavigate()
  const { signupClient } = useApp()
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    password: '', confirmPassword: '', state: '', city: '', terms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const cities = form.state ? NIGERIAN_STATES[form.state] ?? [] : []

  const set = (k: string, v: string | boolean) => {
    setForm(f => ({ ...f, [k]: v }))
    if (k === 'state') setForm(f => ({ ...f, state: v as string, city: '' }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.firstName) e.firstName = 'First name is required'
    if (!form.lastName) e.lastName = 'Last name is required'
    if (!form.email || !form.email.includes('@')) e.email = 'Valid email is required'
    if (!form.phone || form.phone.length < 10) e.phone = 'Valid phone number is required'
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    if (!form.state) e.state = 'Please select your state'
    if (!form.city) e.city = 'Please select your city'
    if (!form.terms) e.terms = 'You must agree to the terms'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length > 0) { setErrors(e2); return }
    setSubmitting(true)
    try {
      await signupClient({
        firstName: form.firstName, lastName: form.lastName, email: form.email,
        phone: form.phone, password: form.password, state: form.state, city: form.city,
      })
      navigate('/client')
    } catch (err) {
      setErrors({ email: (err as Error).message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-white border-b border-line">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5"><Wrench size={16} className="text-white" /></div>
            <span className="font-display font-bold text-lg text-ink">Pact</span>
          </Link>
          <Link to="/signup" className="text-sm text-slate hover:text-ink">← Back</Link>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-10">
        <h1 className="font-display font-bold text-2xl text-ink mb-1">Create your Pact account</h1>
        <p className="text-slate text-sm mb-7">Fill in your details to get started as a client.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" placeholder="Tunde" value={form.firstName}
              onChange={e => set('firstName', e.target.value)} error={errors.firstName}
              icon={<User size={15} />} />
            <Input label="Last Name" placeholder="Adeyemi" value={form.lastName}
              onChange={e => set('lastName', e.target.value)} error={errors.lastName} />
          </div>
          <Input label="Email Address" type="email" placeholder="tunde@example.com" value={form.email}
            onChange={e => set('email', e.target.value)} error={errors.email} icon={<Mail size={15} />} />
          <Input label="Phone Number" type="tel" placeholder="08012345678" value={form.phone}
            onChange={e => set('phone', e.target.value)} error={errors.phone} icon={<Phone size={15} />} />
          <Input label="Password" type="password" placeholder="Minimum 8 characters" value={form.password}
            onChange={e => set('password', e.target.value)} error={errors.password} icon={<Lock size={15} />} />
          <Input label="Confirm Password" type="password" placeholder="Repeat your password" value={form.confirmPassword}
            onChange={e => set('confirmPassword', e.target.value)} error={errors.confirmPassword} icon={<Lock size={15} />} />

          <div className="grid grid-cols-2 gap-4">
            <Select label="State" value={form.state} onChange={e => { set('state', e.target.value) }}
              error={errors.state} placeholder="Select state">
              {Object.keys(NIGERIAN_STATES).sort().map(s => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select label="City" value={form.city} onChange={e => set('city', e.target.value)}
              error={errors.city} placeholder={form.state ? 'Select city' : 'Select state first'}
              disabled={!form.state}>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>

          <label className="flex items-start gap-3 cursor-pointer mt-1">
            <input type="checkbox" checked={form.terms} onChange={e => set('terms', e.target.checked)}
              className="mt-0.5 accent-primary" />
            <span className="text-sm text-slate">
              I agree to the{' '}
              <Link to="/terms" target="_blank" className="text-primary hover:underline">Terms and Privacy Policy</Link>
            </span>
          </label>
          {errors.terms && <p className="text-danger text-xs">{errors.terms}</p>}

          <Button type="submit" fullWidth size="lg" className="mt-2" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create Account'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}