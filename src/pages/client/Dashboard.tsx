import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Star, FileText, MessageSquare, Clock, CheckCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MOCK_ARTISANS, NIGERIAN_STATES, SERVICE_ICONS, MOCK_REQUESTS } from '../../data/mock'
import { Button, StatusBadge, Avatar } from '../../components/ui'

const POPULAR = ['Plumbing', 'Electrical', 'Carpentry', 'Cleaning', 'Painting', 'Generator Repair']

export default function ClientDashboard() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [searchService, setSearchService] = useState('')
  const [searchState, setSearchState] = useState('')
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const myRequests = MOCK_REQUESTS.filter(r => r.clientId === 'client1').slice(0, 3)

  return (
    <div className="p-5 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-7">
        <h1 className="font-display font-bold text-2xl text-ink">{greeting}, {user?.firstName}!</h1>
        <p className="text-slate mt-1">What service do you need today?</p>
      </div>

      {/* Search */}
      {/* <div className="bg-white border border-line rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
            <input
              value={searchService}
              onChange={e => setSearchService(e.target.value)}
              placeholder="Search plumbers, electricians, carpenters..."
              className="w-full pl-9 pr-3 py-2.5 border border-line rounded-lg text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="relative sm:w-44">
            <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
            <select value={searchState} onChange={e => setSearchState(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 border border-line rounded-lg text-sm text-ink focus:outline-none focus:border-primary bg-white appearance-none">
              <option value="">All States</option>
              {Object.keys(NIGERIAN_STATES).sort().map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Button onClick={() => navigate('/client/find')}>Find Artisan</Button>
        </div>
      </div> */}

      {/* Popular services — display only, not interactive */}
      <div className="mb-8">
        <h2 className="font-display font-semibold text-base text-ink mb-3">Popular Services</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {POPULAR.map(s => (
            <div key={s}
              className="bg-white border border-line rounded-xl p-3 text-center">
              <div className="text-2xl mb-1">{SERVICE_ICONS[s]}</div>
              <p className="text-xs font-medium text-ink leading-tight">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: <FileText size={18} />, label: 'Total Requests', value: '3', color: 'text-primary bg-primary-light' },
          { icon: <Clock size={18} />, label: 'Pending', value: '1', color: 'text-warning bg-amber-50' },
          { icon: <MessageSquare size={18} />, label: 'Active Chats', value: '2', color: 'text-sky-600 bg-sky-50' },
          { icon: <CheckCircle size={18} />, label: 'Completed', value: '1', color: 'text-success bg-green-50' },
        ].map(s => (
          <div key={s.label} className="bg-white border border-line rounded-xl p-4 flex items-center gap-3">
            <div className={`${s.color} p-2 rounded-lg`}>{s.icon}</div>
            <div>
              <p className="font-display font-bold text-xl text-ink">{s.value}</p>
              <p className="text-xs text-slate">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent requests */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-base text-ink">Recent Requests</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/client/requests')}>View all</Button>
        </div>
        {myRequests.length === 0 ? (
          <div className="bg-white border border-line rounded-xl p-8 text-center">
            <p className="text-slate text-sm">No requests yet. Start by finding an artisan.</p>
            <Button className="mt-3" size="sm" onClick={() => navigate('/client/find')}>Find an Artisan</Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {myRequests.map(req => (
              <div key={req.id}
                onClick={() => navigate('/client/requests')}
                className="bg-white border border-line rounded-xl p-4 flex items-start gap-3 cursor-pointer hover:shadow-sm hover:border-primary/20 transition-all">
                <Avatar src={req.artisanImage} name={req.artisanName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-ink text-sm">{req.artisanName}</p>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="text-xs text-slate mt-0.5">{req.service} · {req.id}</p>
                  <p className="text-xs text-slate mt-1 truncate">{req.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recommended artisans */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-base text-ink">Recommended Near You</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/client/find')}>View all</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_ARTISANS.slice(0, 3).map(a => (
            <div key={a.id}
              onClick={() => navigate(`/client/artisan/${a.id}`)}
              className="bg-white border border-line rounded-xl p-4 cursor-pointer hover:shadow-md hover:border-primary/20 transition-all">
              <div className="flex items-start gap-3">
                <div className="relative">
                  <img src={a.profileImage} alt={a.firstName} className="w-12 h-12 rounded-full object-cover bg-slate-200" />
                  {a.verificationStatus === 'verified' && (
                    <span className="absolute -bottom-0.5 -right-0.5 bg-verified text-white rounded-full p-0.5">
                      <CheckCircle size={10} strokeWidth={3} />
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{a.firstName} {a.lastName}</p>
                  <p className="text-xs text-slate">{a.services[0]}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={11} className="fill-warning text-warning" />
                    <span className="text-xs font-semibold text-ink">{a.rating}</span>
                    <span className="text-xs text-slate">({a.reviewCount})</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-line">
                <span className="text-xs text-slate flex items-center gap-1"><MapPin size={10} /> {a.city}</span>
                <span className="text-xs font-semibold text-ink">From ₦{a.startingPrice.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}