import { Link, useNavigate } from 'react-router-dom'
import { Wrench, Search, Hammer, ChevronRight } from 'lucide-react'
import { Button } from '../components/ui'

export default function SignUpRole() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <header className="bg-white border-b border-line">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5"><Wrench size={16} className="text-white" /></div>
            <span className="font-display font-bold text-lg text-ink">Pact</span>
          </Link>
          <Link to="/login" className="text-sm text-slate hover:text-ink font-medium">Already have an account? Sign in</Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-10">
            <h1 className="font-display font-bold text-3xl text-ink mb-2">How do you want to use Pact?</h1>
            <p className="text-slate">Choose how you will use the platform. You can always update your preferences later.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <button
              onClick={() => navigate('/signup/client')}
              className="group bg-white border-2 border-line rounded-2xl p-7 text-left hover:border-primary hover:shadow-lg transition-all duration-200"
            >
              <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                <Search size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h2 className="font-display font-bold text-xl text-ink mb-2">Request a Service</h2>
              <p className="text-slate text-sm mb-6 leading-relaxed">
                Find trusted artisans and request services anywhere in Nigeria. Compare profiles, negotiate prices, and track your jobs.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                Request a Service <ChevronRight size={16} />
              </div>
            </button>

            <button
              onClick={() => navigate('/signup/artisan')}
              className="group bg-white border-2 border-line rounded-2xl p-7 text-left hover:border-primary hover:shadow-lg transition-all duration-200"
            >
              <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                <Hammer size={24} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h2 className="font-display font-bold text-xl text-ink mb-2">Join Our Artisans</h2>
              <p className="text-slate text-sm mb-6 leading-relaxed">
                Offer your skills, receive job requests, communicate with clients, negotiate prices, and grow your business.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                Join Our Artisans <ChevronRight size={16} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}