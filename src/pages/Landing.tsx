import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { MapPin, Star, CheckCircle, Shield, Clock, ArrowRight, Menu, X, Wrench, ChevronRight } from 'lucide-react'
import { SERVICE_ICONS, MOCK_ARTISANS } from '../data/mock'
import { Button, Rating, VerifiedBadge } from '../components/ui'

const POPULAR_SERVICES = ['Plumbing', 'Electrical', 'Carpentry', 'Cleaning', 'Painting', 'Generator Repair', 'AC Repair', 'Tailoring']

export default function Landing() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-page font-sans">
      {/* Nav */}
      <header className="bg-white border-b border-line sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5">
              <Wrench size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-ink">Pact</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate">
            <a href="#how" className="hover:text-ink transition-colors">How It Works</a>
            <a href="#services" className="hover:text-ink transition-colors">Services</a>
            {/* Goes straight to artisan sign-up — no stop at the role-decision screen */}
            <Link to="/signup/artisan" className="hover:text-ink transition-colors">Become an Artisan</Link>
            <Link to="/login" className="hover:text-ink transition-colors">Login</Link>
            {/* "Get Started" is the generic entry point, so it still goes to role selection */}
            <Button size="sm" onClick={() => navigate('/signup')}>Get Started</Button>
          </nav>

          <button className="md:hidden text-slate" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-line bg-white px-4 py-4 flex flex-col gap-3 text-sm font-medium">
            <a href="#how" onClick={() => setMenuOpen(false)} className="text-slate py-2">How It Works</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="text-slate py-2">Services</a>
            <Link to="/signup/artisan" className="text-slate py-2">Become an Artisan</Link>
            <Link to="/login" className="text-slate py-2">Login</Link>
            <Button fullWidth onClick={() => navigate('/signup')}>Get Started</Button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-blue-500 text-white">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-3 py-1.5 text-sm font-medium mb-6">
              <span className="text-green-300">●</span> Trusted by 12,000+ Nigerians
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-5">
              Find the right professional<br className="hidden sm:block" /> for the job.
            </h1>
            <p className="text-blue-100 text-lg sm:text-xl mb-8 max-w-xl leading-relaxed">
              Discover trusted artisans across Nigeria, compare services, discuss your requirements, agree on a price, and get your job done.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Goes straight to client sign-up — no stop at the role-decision screen */}
              <Button size="lg" variant="secondary" onClick={() => navigate('/signup/client')} className="font-semibold">
                Request a Service <ArrowRight size={18} />
              </Button>
              <button onClick={() => navigate('/signup/artisan')}
                className="flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white border border-white/40 rounded-lg hover:bg-white/10 transition-colors">
                Join Our Artisans <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: '12,000+', label: 'Registered Users' },
            { value: '3,800+', label: 'Verified Artisans' },
            { value: '28,000+', label: 'Jobs Completed' },
            { value: '4.8★', label: 'Average Rating' },
          ].map(s => (
            <div key={s.label}>
              <p className="font-display font-bold text-3xl">{s.value}</p>
              <p className="text-blue-200 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Services — display only, not interactive */}
      <section id="services" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl text-ink mb-2">Popular Services</h2>
          <p className="text-slate">Find skilled professionals for any job around your home or business.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {POPULAR_SERVICES.map(service => (
            <div
              key={service}
              className="bg-white border border-line rounded-xl p-5 text-center"
            >
              <div className="text-3xl mb-2">{SERVICE_ICONS[service]}</div>
              <p className="font-display font-semibold text-sm text-ink">{service}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-ink mb-2">How Pact Works</h2>
            <p className="text-slate max-w-xl mx-auto">Getting a job done has never been this straightforward. Four steps, zero stress.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '🔍', title: 'Find a Service', desc: 'Search by service type and location. Filter by rating, experience, and verification status.' },
              { step: '02', icon: '👤', title: 'Choose an Artisan', desc: 'View profiles, ratings, completed jobs, and real reviews from verified clients.' },
              { step: '03', icon: '💬', title: 'Discuss & Agree', desc: 'Chat directly, negotiate a fair price, and confirm the job details — all within the app.' },
              { step: '04', icon: '✅', title: 'Get the Job Done', desc: 'Track progress in real time, pay securely, and rate your artisan after completion.' },
            ].map(item => (
              <div key={item.step} className="relative">
                <div className="bg-primary-light text-primary text-xs font-bold px-2 py-1 rounded-full inline-block mb-3">
                  Step {item.step}
                </div>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-display font-bold text-base text-ink mb-2">{item.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artisans — display only, not interactive */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display font-bold text-3xl text-ink">Top-rated Artisans</h2>
          <p className="text-slate mt-1">Verified professionals ready to serve you.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOCK_ARTISANS.slice(0, 3).map(artisan => (
            <div key={artisan.id}
              className="bg-white border border-line rounded-xl p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="relative">
                  <img src={artisan.profileImage} alt={artisan.firstName}
                    className="w-14 h-14 rounded-full object-cover bg-slate-200" />
                  {artisan.verificationStatus === 'verified' && (
                    <span className="absolute -bottom-0.5 -right-0.5 bg-verified text-white rounded-full p-0.5">
                      <CheckCircle size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-bold text-ink">{artisan.firstName} {artisan.lastName}</h3>
                  <p className="text-slate text-sm">{artisan.services[0]}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Rating value={artisan.rating} count={artisan.reviewCount} />
                  </div>
                </div>
              </div>
              <p className="text-slate text-xs flex items-center gap-1 mb-1">
                <MapPin size={11} /> {artisan.city}, {artisan.state}
              </p>
              <p className="text-slate text-xs flex items-center gap-1 mb-4">
                <CheckCircle size={11} className="text-success" /> {artisan.completedJobs} completed jobs
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink font-semibold">From ₦{artisan.startingPrice.toLocaleString()}</span>
                <VerifiedBadge status={artisan.verificationStatus} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-3xl text-ink mb-4">Why clients trust Pact</h2>
              <p className="text-slate mb-6 leading-relaxed">Every artisan on Pact goes through an identity verification process. We check government-issued ID, confirm their skills, and make sure they are who they say they are.</p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: <Shield size={18} />, title: 'Identity Verified', desc: 'All artisans verify their identity with government-issued NIN before working.' },
                  { icon: <Star size={18} />, title: 'Ratings & Reviews', desc: 'Real reviews from real clients help you choose with confidence.' },
                  { icon: <Clock size={18} />, title: 'Real-time Updates', desc: 'Track your job status from request to completion, all in one place.' },
                ].map(item => (
                  <div key={item.title} className="flex gap-3">
                    <div className="text-primary mt-0.5 flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="font-semibold text-ink text-sm">{item.title}</p>
                      <p className="text-slate text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary-light rounded-2xl p-6">
              <p className="text-sm text-primary font-semibold mb-3">FROM OUR COMMUNITY</p>
              <blockquote className="text-ink font-display text-lg font-medium leading-snug mb-4">
                "Pact is the only platform I trust to hire skilled workers in Lagos. Every artisan I've used has been professional and on time."
              </blockquote>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&auto=format"
                  alt="Tunde" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-ink text-sm">Tunde Adeyemi</p>
                  <p className="text-slate text-xs">Lagos, Nigeria</p>
                </div>
                <Rating value={5} size="sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-dark">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="font-display font-bold text-3xl mb-3">Ready to get started?</h2>
          <p className="text-blue-200 mb-8">Join thousands of Nigerians already using Pact to find trusted professionals.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate('/signup/client')} className="font-semibold">
              Request a Service
            </Button>
            <button onClick={() => navigate('/signup/artisan')}
              className="px-6 py-3 text-base font-medium text-white border border-white/40 rounded-lg hover:bg-white/10 transition-colors">
              Join as an Artisan
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-primary rounded-md p-1"><Wrench size={14} className="text-white" /></div>
                <span className="font-display font-bold text-white text-base">Pact</span>
              </div>
              <p className="text-sm leading-relaxed">Connecting Nigerians with trusted skilled professionals.</p>
              <p className="text-xs mt-2 text-gray-500">🇳🇬 Made in Nigeria</p>
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-3">Platform</p>
              <a href="#how" className="block text-sm hover:text-white transition-colors mb-2">How It Works</a>
              <a href="#services" className="block text-sm hover:text-white transition-colors mb-2">Services</a>
              <Link to="/signup/artisan" className="block text-sm hover:text-white transition-colors mb-2">Become an Artisan</Link>
              <button className="block text-sm hover:text-white transition-colors mb-2">Help Center</button>
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-3">Company</p>
              {['About Us', 'Blog', 'Careers', 'Press'].map(l => (
                <button key={l} className="block text-sm hover:text-white transition-colors mb-2">{l}</button>
              ))}
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-3">Legal</p>
              <Link to="/terms" className="block text-sm hover:text-white transition-colors mb-2">Terms of Service</Link>
              <button className="block text-sm hover:text-white transition-colors mb-2">Privacy Policy</button>
              <button className="block text-sm hover:text-white transition-colors mb-2">Cookie Policy</button>
              <button className="block text-sm hover:text-white transition-colors mb-2">Contact Us</button>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-xs text-center text-gray-500">
            © 2026 Pact Technologies Ltd. All rights reserved. RC 0000000
          </div>
        </div>
      </footer>
    </div>
  )
}
