import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wrench, Mail, Lock, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Input } from '../components/ui'

export default function Login() {
  const navigate = useNavigate()
  const { login, demoLogin } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setError('')
    setSubmitting(true)
    try {
      const user = await login(email, password)
      navigate(user.role === 'artisan' ? '/artisan' : '/client', { replace: true })
    } catch (err) {
      setError((err as Error).message || 'Invalid email or password.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDemoLogin = async (role: 'client' | 'artisan') => {
    setError('')
    setSubmitting(true)
    try {
      await demoLogin(role)
      navigate(role === 'artisan' ? '/artisan' : '/client')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-page flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-dark to-primary relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '28px 28px'
        }} />
        <div className="relative z-10 flex items-center gap-2">
          <div className="bg-white/20 rounded-lg p-1.5"><Wrench size={18} className="text-white" /></div>
          <span className="font-display font-bold text-xl text-white">Pact</span>
        </div>
        <div className="relative z-10">
          <h2 className="font-display font-bold text-4xl text-white leading-tight mb-4">
            Connecting Nigerians with trusted skilled professionals.
          </h2>
          <p className="text-blue-200 text-lg">Find verified artisans, negotiate prices, and get your jobs done — all in one place.</p>
          <div className="flex flex-col gap-3 mt-8">
            {[
              '✅ Identity-verified artisans only',
              '💬 Direct price negotiation',
              '🔒 Secure job agreements',
              '⭐ Transparent ratings & reviews',
            ].map(item => <p key={item} className="text-blue-100 text-sm">{item}</p>)}
          </div>
        </div>
        <p className="relative z-10 text-blue-200 text-xs">© 2026 Pact Technologies Ltd.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">
        <Link
          to="/"
          className="absolute top-6 left-6 flex items-center gap-1.5 text-sm font-medium text-slate hover:text-ink transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </Link>

        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="bg-primary rounded-lg p-1.5"><Wrench size={16} className="text-white" /></div>
            <span className="font-display font-bold text-lg text-ink">Pact</span>
          </div>

          <h1 className="font-display font-bold text-2xl text-ink mb-1">Welcome back</h1>
          <p className="text-slate text-sm mb-7">Sign in to your Pact account</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Input
              label="Email address"
              type="email"
              placeholder="tunde@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              icon={<Mail size={16} />}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              icon={<Lock size={16} />}
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <div className="flex justify-end">
              <button type="button" className="text-sm text-primary hover:underline">Forgot password?</button>
            </div>
            <Button type="submit" fullWidth size="lg" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 border-t border-line" />
            <span className="text-xs text-slate">or try demo accounts</span>
            <div className="flex-1 border-t border-line" />
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="outline" fullWidth onClick={() => handleDemoLogin('client')} disabled={submitting}>
              Demo Login as Client
            </Button>
            <Button variant="secondary" fullWidth onClick={() => handleDemoLogin('artisan')} disabled={submitting}>
              Demo Login as Artisan
            </Button>
          </div>

          <p className="text-center text-sm text-slate mt-6">
            Don{"'"}t have an account?{' '}
            <Link to="/signup" className="text-primary font-medium hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}