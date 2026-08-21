import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar, MessageSquare } from 'lucide-react'
import { MOCK_REQUESTS } from '../../data/mock'
import { Tabs, StatusBadge, Avatar, EmptyState, Button, Modal } from '../../components/ui'
import type { RequestStatus } from '../../types'

const ALL_TABS = ['All', 'Pending', 'Negotiating', 'Accepted', 'In Progress', 'Completed', 'Cancelled']
const STATUS_MAP: Record<string, RequestStatus> = {
  Pending: 'pending', Negotiating: 'negotiating', Accepted: 'accepted',
  'In Progress': 'in_progress', Completed: 'completed', Cancelled: 'cancelled',
}

const JOB_FLOW: RequestStatus[] = ['pending', 'negotiating', 'accepted', 'in_progress', 'completed']
const FLOW_LABELS: Record<RequestStatus, string> = {
  pending: 'Request Sent', negotiating: 'Negotiating', accepted: 'Accepted', funded: 'Funded',
  in_progress: 'In Progress', submitted: 'Awaiting Your Review', completed: 'Completed',
  disputed: 'Disputed', cancelled: 'Cancelled',
}

export default function MyRequests() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('All')
  const [selected, setSelected] = useState<typeof MOCK_REQUESTS[0] | null>(null)

  const myRequests = MOCK_REQUESTS.filter(r => r.clientId === 'client1')
  const filtered = tab === 'All' ? myRequests : myRequests.filter(r => r.status === STATUS_MAP[tab])

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-ink">My Requests</h1>
        <p className="text-slate mt-1">Track all your service requests in one place.</p>
      </div>

      <div className="bg-white border border-line rounded-2xl shadow-sm overflow-hidden mb-4">
        <Tabs tabs={ALL_TABS} active={tab} onChange={setTab} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No requests yet"
          description="You haven't made any service requests yet."
          action={<Button onClick={() => navigate('/client/find')}>Find an Artisan</Button>}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(req => (
            <div key={req.id}
              onClick={() => setSelected(req)}
              className="bg-white border border-line rounded-xl p-4 cursor-pointer hover:shadow-sm hover:border-primary/20 transition-all">
              <div className="flex items-start gap-3">
                <Avatar src={req.artisanImage} name={req.artisanName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div>
                      <p className="font-semibold text-ink text-sm">{req.artisanName}</p>
                      <p className="text-xs text-slate">{req.service}</p>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="text-xs text-slate truncate mb-2">{req.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate">
                    <span className="flex items-center gap-1"><MapPin size={11} />{req.location.city}, {req.location.state}</span>
                    <span className="flex items-center gap-1"><Calendar size={11} />{new Date(req.createdAt).toLocaleDateString('en-NG')}</span>
                    <span className="font-medium text-ink">Your price: ₦{req.clientPrice.toLocaleString()}</span>
                    {req.artisanPrice && <span className="text-warning">Their price: ₦{req.artisanPrice.toLocaleString()}</span>}
                    {req.agreedPrice && <span className="text-success font-semibold">Agreed: ₦{req.agreedPrice.toLocaleString()}</span>}
                  </div>
                  <p className="text-xs text-slate mt-1">{req.id}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Request Details">
        {selected && (
          <div className="flex flex-col gap-4 -mt-1">
            <div className="flex items-center gap-3">
              <Avatar src={selected.artisanImage} name={selected.artisanName} size="md" />
              <div>
                <p className="font-semibold text-ink">{selected.artisanName}</p>
                <p className="text-sm text-slate">{selected.service}</p>
              </div>
              <div className="ml-auto"><StatusBadge status={selected.status} /></div>
            </div>

            {/* Progress timeline */}
            <div className="flex items-center gap-0.5">
              {JOB_FLOW.map((s, i) => {
                const statusIndex = JOB_FLOW.indexOf(selected.status as RequestStatus)
                const isActive = i <= statusIndex && selected.status !== 'cancelled'
                return (
                  <div key={s} className="flex items-center flex-1">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isActive ? 'bg-primary' : 'bg-slate-200'}`} />
                    {i < JOB_FLOW.length - 1 && <div className={`flex-1 h-px ${isActive ? 'bg-primary' : 'bg-slate-200'}`} />}
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between text-[10px] text-slate -mt-2">
              {JOB_FLOW.map(s => <span key={s} className="text-center leading-tight">{FLOW_LABELS[s]}</span>)}
            </div>

            <div className="flex flex-col gap-2 text-sm">
              {[
                { label: 'Request ID', value: selected.id },
                { label: 'Service', value: selected.service },
                { label: 'Location', value: `${selected.location.city}, ${selected.location.state}${selected.location.address ? ' — ' + selected.location.address : ''}` },
                { label: 'Your Price', value: `₦${selected.clientPrice.toLocaleString()}` },
                ...(selected.artisanPrice ? [{ label: "Artisan's Price", value: `₦${selected.artisanPrice.toLocaleString()}` }] : []),
                ...(selected.agreedPrice ? [{ label: 'Agreed Price', value: `₦${selected.agreedPrice.toLocaleString()}` }] : []),
                { label: 'Date Sent', value: new Date(selected.createdAt).toLocaleString('en-NG') },
              ].map(row => (
                <div key={row.label} className="flex gap-3">
                  <span className="text-slate w-28 flex-shrink-0">{row.label}</span>
                  <span className="font-medium text-ink">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-line pt-4">
              <p className="text-sm font-medium text-ink mb-2">Description</p>
              <p className="text-sm text-slate leading-relaxed">{selected.description}</p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" fullWidth onClick={() => { setSelected(null); navigate('/client/messages') }}>
                <MessageSquare size={15} /> Message Artisan
              </Button>
              {selected.status === 'negotiating' && (
                <Button fullWidth>Accept Price</Button>
              )}
            </div>
            {selected.agreedPrice && (
              <Button variant="secondary" fullWidth onClick={() => navigate(`/client/contract/${selected.id}`)}>
                View Contract
              </Button>
            )}
            {selected.status === 'submitted' && (
              <Button fullWidth onClick={() => navigate(`/client/jobs/${selected.id}/review`)}>
                Review Completed Work
              </Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}