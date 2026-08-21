import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Inbox, Briefcase, Star, Wallet, MapPin, Clock, CheckCircle, DollarSign } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MOCK_REQUESTS } from '../../data/mock'
import { StatusBadge, VerifiedBadge, Avatar, Button, Modal } from '../../components/ui'

export default function ArtisanDashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [proposeOpen, setProposeOpen] = useState(false)
  const [selectedReq, setSelectedReq] = useState<typeof MOCK_REQUESTS[0] | null>(null)
  const [newPrice, setNewPrice] = useState('')

  const newRequests = MOCK_REQUESTS.filter(r => r.artisanId === 'art1' && r.status === 'pending')
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="p-5 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-7">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display font-bold text-2xl text-ink">{greeting}, {user?.firstName}!</h1>
            <VerifiedBadge status={user?.verificationStatus ?? 'unverified'} />
          </div>
          <p className="text-slate">Here is your activity overview for today.</p>
        </div>
        <Avatar src={user?.profileImage} name={`${user?.firstName} ${user?.lastName}`} size="md" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { icon: <Inbox size={18} />, label: 'New Requests', value: '2', color: 'text-primary bg-primary-light', action: () => navigate('/artisan/requests') },
          { icon: <Briefcase size={18} />, label: 'Active Jobs', value: '1', color: 'text-sky-600 bg-sky-50' },
          { icon: <CheckCircle size={18} />, label: 'Completed', value: String(user?.completedJobs ?? 32), color: 'text-success bg-green-50' },
          { icon: <Star size={18} />, label: 'Rating', value: `${user?.rating ?? 4.8}★`, color: 'text-warning bg-amber-50' },
          { icon: <Wallet size={18} />, label: 'Wallet Balance', value: `₦${((user?.walletBalance ?? 54600) / 1000).toFixed(1)}k`, color: 'text-emerald-600 bg-emerald-50', action: () => navigate('/artisan/wallet') },
        ].map(s => (
          <div key={s.label}
            onClick={s.action}
            className={`bg-white border border-line rounded-xl p-4 flex items-center gap-3 ${s.action ? 'cursor-pointer hover:shadow-sm hover:border-primary/20 transition-all' : ''}`}>
            <div className={`${s.color} p-2 rounded-lg`}>{s.icon}</div>
            <div>
              <p className="font-display font-bold text-xl text-ink">{s.value}</p>
              <p className="text-xs text-slate">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Earnings quick view */}
      <div className="bg-gradient-to-br from-primary-dark to-primary rounded-2xl p-5 text-white mb-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-blue-200 text-xs mb-1">Total Earnings</p>
            <p className="font-display font-bold text-xl">₦{((user?.totalEarnings ?? 387500) / 1000).toFixed(0)}k</p>
          </div>
          <div className="border-l border-r border-white/20">
            <p className="text-blue-200 text-xs mb-1">Available</p>
            <p className="font-display font-bold text-xl">₦{((user?.walletBalance ?? 54600) / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-blue-200 text-xs mb-1">Pending</p>
            <p className="font-display font-bold text-xl">₦{((user?.pendingBalance ?? 20000) / 1000).toFixed(0)}k</p>
          </div>
        </div>
        <Button variant="secondary" size="sm" className="mt-4" onClick={() => navigate('/artisan/wallet')}>
          View Wallet
        </Button>
      </div>

      {/* New Requests */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-base text-ink flex items-center gap-2">
            New Service Requests
            {newRequests.length > 0 && (
              <span className="bg-danger text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {newRequests.length}
              </span>
            )}
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/artisan/requests')}>View all</Button>
        </div>
        {newRequests.length === 0 ? (
          <div className="bg-white border border-line rounded-xl p-6 text-center">
            <p className="text-slate text-sm">No new service requests yet.</p>
            <p className="text-xs text-slate mt-1">New requests will appear here when clients contact you.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {newRequests.map(req => (
              <div key={req.id} className="bg-white border border-primary/20 rounded-xl p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-start gap-3">
                    <Avatar src={req.clientImage} name={req.clientName} size="md" />
                    <div>
                      <p className="font-semibold text-ink text-sm">{req.clientName}</p>
                      <p className="text-xs text-slate">{req.clientCity}, {req.clientState}</p>
                      <p className="text-xs text-slate mt-0.5">{req.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={req.status} />
                    <p className="text-xs text-slate mt-1 flex items-center gap-1 justify-end">
                      <Clock size={10} /> {new Date(req.createdAt).toLocaleDateString('en-NG')}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 mb-3">
                  <p className="text-xs font-medium text-slate mb-0.5">Service: <span className="text-ink">{req.service}</span></p>
                  <p className="text-sm text-slate leading-relaxed">{req.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-success font-semibold text-sm">
                    <DollarSign size={14} /> Client proposes: ₦{req.clientPrice.toLocaleString()}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => navigate('/artisan/requests')}>View</Button>
                    <Button size="sm" variant="secondary" onClick={() => { setSelectedReq(req); setProposeOpen(true) }}>
                      Propose Price
                    </Button>
                    <Button size="sm" onClick={() => navigate('/artisan/messages')}>Message</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Propose Price Modal */}
      <Modal open={proposeOpen} onClose={() => setProposeOpen(false)} title="Propose a Price">
        {selectedReq && (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 rounded-xl p-3 text-sm">
              <p className="text-slate">Client proposed: <span className="font-bold text-ink">₦{selectedReq.clientPrice.toLocaleString()}</span></p>
              <p className="text-slate text-xs mt-1">{selectedReq.description}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-ink block mb-1.5">Your price (₦)</label>
              <input type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)}
                placeholder="Enter your price" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
            <textarea placeholder="Optional: explain your pricing to the client..." rows={3}
              className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setProposeOpen(false)}>Cancel</Button>
              <Button fullWidth onClick={() => { setProposeOpen(false); navigate('/artisan/messages') }}>Send New Price</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}