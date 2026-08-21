import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, Briefcase, Star, ArrowLeft, MessageSquare, CheckCircle, Shield } from 'lucide-react'
import { MOCK_ARTISANS, MOCK_REVIEWS, NIGERIAN_STATES } from '../../data/mock'
import { Button, Rating, VerifiedBadge, Badge, Modal, Input, Textarea, Select } from '../../components/ui'

export default function ArtisanProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const artisan = MOCK_ARTISANS.find(a => a.id === id)
  const [requestOpen, setRequestOpen] = useState(false)
  const [requestSent, setRequestSent] = useState(false)
  const [form, setForm] = useState({
    description: '', state: '', city: '', address: '', price: '', service: artisan?.services[0] ?? '',
  })

  const cities = form.state ? NIGERIAN_STATES[form.state] ?? [] : []

  if (!artisan) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate">Artisan not found.</p>
        <Button className="mt-4" onClick={() => navigate('/client/find')}>Back to Search</Button>
      </div>
    )
  }

  const handleSendRequest = () => {
    setRequestSent(true)
    setRequestOpen(false)
  }

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate hover:text-ink mb-5 transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      {/* Profile header */}
      <div className="bg-white border border-line rounded-2xl p-6 mb-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-5">
          <div className="relative flex-shrink-0">
            <img src={artisan.profileImage} alt={artisan.firstName}
              className="w-24 h-24 rounded-full object-cover bg-slate-200" />
            {artisan.verificationStatus === 'verified' && (
              <span className="absolute -bottom-1 -right-1 bg-verified text-white rounded-full p-1">
                <CheckCircle size={14} strokeWidth={3} />
              </span>
            )}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-start gap-2 mb-1">
              <h1 className="font-display font-bold text-2xl text-ink">{artisan.firstName} {artisan.lastName}</h1>
              <VerifiedBadge status={artisan.verificationStatus} />
            </div>
            <p className="text-slate mb-2">{artisan.services.join(' · ')}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate mb-3">
              <Rating value={artisan.rating} count={artisan.reviewCount} size="md" />
              <span className="flex items-center gap-1"><Briefcase size={14} /> {artisan.completedJobs} completed jobs</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {artisan.city}, {artisan.state}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {artisan.services.map(s => <Badge key={s} variant="default">{s}</Badge>)}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-5 pt-5 border-t border-line">
          <Button fullWidth onClick={() => setRequestOpen(true)}>Request Service</Button>
          <Button variant="outline" onClick={() => navigate('/client/messages')}>
            <MessageSquare size={16} /> Message
          </Button>
        </div>
      </div>

      {/* About */}
      <div className="bg-white border border-line rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="font-display font-semibold text-base text-ink mb-3">About</h2>
        <p className="text-slate text-sm leading-relaxed">{artisan.bio}</p>
      </div>

      {/* Details */}
      <div className="bg-white border border-line rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="font-display font-semibold text-base text-ink mb-4">Details</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: <Briefcase size={15} />, label: 'Experience', value: artisan.experience },
            { icon: <MapPin size={15} />, label: 'Location', value: `${artisan.city}, ${artisan.state}` },
            { icon: <Star size={15} />, label: 'Rating', value: `${artisan.rating} (${artisan.reviewCount} reviews)` },
            { icon: <Shield size={15} />, label: 'Training', value: artisan.education },
          ].map(d => (
            <div key={d.label} className="flex items-start gap-2">
              <div className="text-primary mt-0.5">{d.icon}</div>
              <div>
                <p className="text-xs text-slate">{d.label}</p>
                <p className="text-sm font-medium text-ink">{d.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-white border border-line rounded-2xl p-5 shadow-sm">
        <h2 className="font-display font-semibold text-base text-ink mb-4">
          Reviews <span className="text-slate font-normal text-sm">({MOCK_REVIEWS.length})</span>
        </h2>
        <div className="flex flex-col gap-4">
          {MOCK_REVIEWS.map(r => (
            <div key={r.id} className="pb-4 border-b border-line last:border-0 last:pb-0">
              <div className="flex items-start gap-3">
                <img src={r.clientImage} alt={r.clientName} className="w-9 h-9 rounded-full object-cover bg-slate-200" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm text-ink">{r.clientName}</p>
                    <p className="text-xs text-slate">{new Date(r.date).toLocaleDateString('en-NG', { month: 'short', year: 'numeric' })}</p>
                  </div>
                  <div className="flex items-center gap-0.5 my-1">
                    {[1, 2, 3, 4, 5].map(n => <Star key={n} size={11} className={n <= r.rating ? 'fill-warning text-warning' : 'text-slate-300 fill-none'} />)}
                  </div>
                  <p className="text-sm text-slate leading-relaxed">{r.comment}</p>
                  <p className="text-xs text-primary mt-1">{r.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Request Modal */}
      <Modal open={requestOpen} onClose={() => setRequestOpen(false)} title="Request Service">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate -mt-2">Requesting from <strong className="text-ink">{artisan.firstName} {artisan.lastName}</strong></p>
          <Select label="Service" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
            {artisan.services.map(s => <option key={s} value={s}>{s}</option>)}
          </Select>
          <Textarea label="Describe the job" placeholder="Explain exactly what you need done, any specific details, urgency, etc."
            rows={4} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="State" value={form.state}
              onChange={e => setForm(f => ({ ...f, state: e.target.value, city: '' }))} placeholder="Select state">
              {Object.keys(NIGERIAN_STATES).sort().map(s => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select label="City" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
              placeholder={form.state ? 'Select city' : 'State first'} disabled={!form.state}>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
          <Input label="Address (optional)" placeholder="14 Admiralty Way, Lekki Phase 1"
            value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
          <Input label="Your proposed price (₦)" type="number" placeholder="e.g. 15000"
            value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
          <div className="flex gap-3 mt-2">
            <Button variant="outline" fullWidth onClick={() => setRequestOpen(false)}>Cancel</Button>
            <Button fullWidth onClick={handleSendRequest}>Send Request</Button>
          </div>
        </div>
      </Modal>

      {/* Success toast */}
      {requestSent && (
        <div className="fixed bottom-6 right-6 z-[100] bg-success text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2">
          <CheckCircle size={16} /> Request sent to {artisan.firstName}!
        </div>
      )}
    </div>
  )
}