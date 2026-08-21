import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wrench, Check, Upload, X } from 'lucide-react'
import { NIGERIAN_STATES, SERVICES } from '../data/mock'
import { useApp } from '../context/AppContext'
import { Button, Input, Select } from '../components/ui'

const STEPS = ['Personal Info', 'Skills', 'Education', 'Location', 'Verification']

const EXPERIENCE_OPTIONS = ['Less than 1 year', '1–2 years', '3–5 years', '5–10 years', '10+ years']
const EDUCATION_OPTIONS = [
  'Yes, formal training',
  'Yes, apprenticeship',
  'Yes, both training and practical experience',
  'No formal training',
]

export default function ArtisanSignUp() {
  const navigate = useNavigate()
  const { signupArtisan } = useApp()
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '',
    services: [] as string[], experience: '', customService: '',
    education: '', certDetails: '',
    state: '', city: '',
    nin: '', ninUploaded: false, profilePhoto: null as string | null,
  })

  const set = (k: string, v: unknown) => setForm(f => ({ ...f, [k]: v }))

  const toggleService = (s: string) => {
    setForm(f => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter(x => x !== s) : [...f.services, s],
    }))
  }

  const cities = form.state ? NIGERIAN_STATES[form.state] ?? [] : []

  const next = () => setStep(s => Math.min(s + 1, STEPS.length))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = async () => {
    setSubmitError('')
    if (form.password !== form.confirmPassword) {
      setSubmitError('Passwords do not match.')
      return
    }
    if (form.password.length < 8) {
      setSubmitError('Password must be at least 8 characters.')
      return
    }
    if (!/^\d{11}$/.test(form.nin)) {
      setSubmitError('NIN must be exactly 11 digits.')
      return
    }
    setSubmitting(true)
    try {
      await signupArtisan({
        firstName: form.firstName, lastName: form.lastName, email: form.email,
        phone: form.phone, password: form.password,
        services: form.customService ? [...form.services, form.customService] : form.services,
        experience: form.experience, education: form.education, trainingDetails: form.certDetails,
        state: form.state, city: form.city, nin: form.nin,
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center px-6">
        <div className="bg-white border border-line rounded-2xl shadow-sm p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <Check size={28} className="text-success" />
          </div>
          <h2 className="font-display font-bold text-2xl text-ink mb-3">Profile Submitted!</h2>
          <p className="text-slate mb-2">Your Artisan Profile Has Been Submitted</p>
          <p className="text-slate text-sm mb-7">
            Your information is being reviewed. You can continue setting up your profile while verification is pending.
          </p>
          <Button fullWidth size="lg" onClick={() => navigate('/artisan')}>Go to Artisan Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-white border-b border-line">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5"><Wrench size={16} className="text-white" /></div>
            <span className="font-display font-bold text-lg text-ink">Pact</span>
          </Link>
          <Link to="/signup" className="text-sm text-slate hover:text-ink">← Back</Link>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-6 py-8">
        {/* Progress */}
        <div className="flex items-center gap-1 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold flex-shrink-0 transition-colors
                ${i < step ? 'bg-success text-white' : i === step ? 'bg-primary text-white' : 'bg-slate-100 text-slate'}`}>
                {i < step ? <Check size={13} /> : i + 1}
              </div>
              <p className={`hidden sm:block ml-1.5 text-xs font-medium flex-shrink-0 ${i === step ? 'text-primary' : 'text-slate'}`}>
                {s}
              </p>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-2 ${i < step ? 'bg-success' : 'bg-line'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white border border-line rounded-2xl p-6 shadow-sm">

          {/* Step 0: Personal Info */}
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-bold text-xl text-ink">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" placeholder="Chinedu" value={form.firstName}
                  onChange={e => set('firstName', e.target.value)} />
                <Input label="Last Name" placeholder="Okafor" value={form.lastName}
                  onChange={e => set('lastName', e.target.value)} />
              </div>
              <Input label="Email Address" type="email" placeholder="chinedu@example.com"
                value={form.email} onChange={e => set('email', e.target.value)} />
              <Input label="Phone Number" type="tel" placeholder="08031234567"
                value={form.phone} onChange={e => set('phone', e.target.value)} />
              <Input label="Password" type="password" placeholder="Minimum 8 characters"
                value={form.password} onChange={e => set('password', e.target.value)} />
              <Input label="Confirm Password" type="password" placeholder="Repeat your password"
                value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} />
            </div>
          )}

          {/* Step 1: Skills */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-bold text-xl text-ink">Skills & Services</h2>
              <p className="text-slate text-sm">Select all services you can provide.</p>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map(s => (
                  <button key={s} type="button" onClick={() => toggleService(s)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors
                      ${form.services.includes(s)
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white border-line text-slate hover:border-primary hover:text-primary'
                      }`}>
                    {s}
                  </button>
                ))}
              </div>
              {form.services.length > 0 && (
                <p className="text-sm text-success">✓ {form.services.length} service{form.services.length > 1 ? 's' : ''} selected</p>
              )}
              <Select label="Years of experience" value={form.experience}
                onChange={e => set('experience', e.target.value)} placeholder="Select experience">
                {EXPERIENCE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </Select>
            </div>
          )}

          {/* Step 2: Education */}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-bold text-xl text-ink">Training & Education</h2>
              <p className="text-slate text-sm">Do you have formal training or education related to your services?</p>
              <div className="flex flex-col gap-2">
                {EDUCATION_OPTIONS.map(opt => (
                  <label key={opt} className="flex items-center gap-3 p-3 rounded-lg border border-line cursor-pointer hover:border-primary/40 transition-colors">
                    <input type="radio" name="education" value={opt} checked={form.education === opt}
                      onChange={e => set('education', e.target.value)} className="accent-primary" />
                    <span className="text-sm text-ink">{opt}</span>
                  </label>
                ))}
              </div>
              <div>
                <label className="text-sm font-medium text-ink block mb-1.5">
                  Training / Certification details <span className="text-slate font-normal">(optional)</span>
                </label>
                <textarea
                  value={form.certDetails}
                  onChange={e => set('certDetails', e.target.value)}
                  placeholder="E.g. Completed 3-year apprenticeship under Master Plumber Olu Adeyemi, Lagos. Also attended NAFDAC safety training, 2021."
                  rows={3}
                  className="w-full rounded-lg border border-line text-sm text-ink px-3.5 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-bold text-xl text-ink">Your Location</h2>
              <p className="text-slate text-sm">This helps clients find artisans near them.</p>
              <Select label="State" value={form.state}
                onChange={e => { set('state', e.target.value); set('city', '') }} placeholder="Select your state">
                {Object.keys(NIGERIAN_STATES).sort().map(s => <option key={s} value={s}>{s}</option>)}
              </Select>
              <Select label="City / LGA" value={form.city} onChange={e => set('city', e.target.value)}
                placeholder={form.state ? 'Select city' : 'Select state first'} disabled={!form.state}>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
              {form.state && form.city && (
                <div className="bg-primary-light rounded-lg px-4 py-3 text-sm text-primary font-medium">
                  📍 {form.city}, {form.state}
                </div>
              )}
            </div>
          )}

          {/* Step 4: Verification */}
          {step === 4 && (
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="font-display font-bold text-xl text-ink mb-1">Verify your identity</h2>
                <p className="text-slate text-sm">Verification helps clients know they are dealing with a real professional. Your NIN will never be shown publicly.</p>
              </div>

              {/* Profile photo */}
              <div>
                <p className="text-sm font-medium text-ink mb-2">Profile Photo <span className="text-slate font-normal">(optional)</span></p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-dashed border-line flex items-center justify-center overflow-hidden">
                    {form.profilePhoto
                      ? <img src={form.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                      : <Upload size={18} className="text-slate" />
                    }
                  </div>
                  <Button variant="outline" size="sm">Upload Photo</Button>
                </div>
              </div>

              <Input label="National Identification Number (NIN)" type="text"
                placeholder="12345678901" value={form.nin}
                onChange={e => set('nin', e.target.value.replace(/\D/g, '').slice(0, 11))}
                hint="11 digits. Your NIN will only be used for verification and never shown publicly." />
              <p className="text-xs text-slate -mt-2">{form.nin.length}/11 digits</p>

              {/* Document upload */}
              <div>
                <p className="text-sm font-medium text-ink mb-2">NIN Document Upload</p>
                {!form.ninUploaded ? (
                  <div
                    className="border-2 border-dashed border-line rounded-xl p-6 text-center cursor-pointer hover:border-primary/40 hover:bg-primary-light/40 transition-colors"
                    onClick={() => set('ninUploaded', true)}>
                    <Upload size={24} className="text-slate mx-auto mb-2" />
                    <p className="text-sm font-medium text-ink">Click to upload your NIN slip or document</p>
                    <p className="text-xs text-slate mt-1">PDF, JPG, or PNG — max 5MB</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-success bg-green-50">
                    <Check size={18} className="text-success" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ink">NIN_Document.pdf</p>
                      <p className="text-xs text-slate">Uploaded successfully — Pending verification</p>
                    </div>
                    <button onClick={() => set('ninUploaded', false)} className="text-slate hover:text-danger">
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 5: Review */}
          {step === 5 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-bold text-xl text-ink">Review & Submit</h2>
              <p className="text-slate text-sm">Please confirm your details before submitting.</p>
              <div className="divide-y divide-line">
                {[
                  { label: 'Name', value: `${form.firstName} ${form.lastName}` || '—' },
                  { label: 'Email', value: form.email || '—' },
                  { label: 'Phone', value: form.phone || '—' },
                  { label: 'Services', value: form.services.join(', ') || '—' },
                  { label: 'Experience', value: form.experience || '—' },
                  { label: 'Training', value: form.education || '—' },
                  { label: 'Location', value: form.city && form.state ? `${form.city}, ${form.state}` : '—' },
                  { label: 'NIN', value: form.nin ? '****' + form.nin.slice(-4) : '—' },
                  { label: 'ID Document', value: form.ninUploaded ? '✅ Uploaded' : '⚠️ Not uploaded' },
                ].map(row => (
                  <div key={row.label} className="flex items-start gap-4 py-3">
                    <span className="text-sm text-slate w-28 flex-shrink-0">{row.label}</span>
                    <span className="text-sm font-medium text-ink">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {submitError && step === STEPS.length && (
            <p className="text-danger text-sm mt-4">{submitError}</p>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <Button variant="outline" onClick={prev} className="flex-1" disabled={submitting}>Back</Button>
            )}
            {step < STEPS.length ? (
              <Button onClick={next} className="flex-1">
                {step === STEPS.length - 1 ? 'Review' : 'Continue'}
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="flex-1" disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit for Verification'}
              </Button>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-slate mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}