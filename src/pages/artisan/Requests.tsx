import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Clock, Calendar, DollarSign, MessageSquare, CheckCircle } from 'lucide-react'
import { MOCK_REQUESTS } from '../../data/mock'
import { StatusBadge, Avatar, Button, Tabs, EmptyState, Modal, StarPicker } from '../../components/ui'
import type { RequestStatus } from '../../types'

const TABS = ['All', 'New', 'Negotiating', 'Accepted', 'In Progress', 'Completed']

export default function Requests() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('All')
  const [proposeOpen, setProposeOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [selectedReq, setSelectedReq] = useState<typeof MOCK_REQUESTS[0] | null>(null)
  const [newPrice, setNewPrice] = useState('')
  const [note, setNote] = useState('')
  const [rating, setRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [accepted, setAccepted] = useState<string[]>([])
  const [reviewed, setReviewed] = useState<string[]>([])

  const allRequests = MOCK_REQUESTS.filter(r => r.artisanId === 'art1')
  const statusOf = (r: typeof MOCK_REQUESTS[0]) => accepted.includes(r.id) ? 'accepted' : r.status

  const filtered = tab === 'All' ? allRequests : allRequests.filter(r => {
    const s = statusOf(r)
    if (tab === 'New') return s === 'pending'
    if (tab === 'Negotiating') return s === 'negotiating'
    if (tab === 'Accepted') return s === 'accepted'
    if (tab === 'In Progress') return s === 'in_progress'
    if (tab === 'Completed') return s === 'completed'
    return true
  })

  const handleAccept = (id: string) => {
    setAccepted(a => [...a, id])
    navigate('/artisan/messages')
  }

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-ink">Requests</h1>
        <p className="text-slate mt-1">Everything from a new request to a completed job, in one place.</p>
      </div>

      <div className="bg-white border border-line rounded-2xl shadow-sm overflow-hidden mb-4">
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📬" title="No requests here yet" description="New requests and active jobs will appear here." />
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map(req => {
            const status = statusOf(req)
            const isNewOrNegotiating = status === 'pending' || status === 'negotiating'
            const isActiveJob = status === 'in_progress' || status === 'accepted'
            const isCompleted = status === 'completed'

            return (
              <div key={req.id} className={`bg-white border rounded-2xl p-5 shadow-sm
                ${isNewOrNegotiating ? 'border-primary/30' : 'border-line'}`}>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-start gap-3">
                    <Avatar src={req.clientImage} name={req.clientName} size="md" />
                    <div>
                      <p className="font-display font-semibold text-ink">{req.clientName}</p>
                      <p className="text-xs text-slate flex items-center gap-1"><MapPin size={10} /> {req.clientCity}, {req.clientState}</p>
                      <p className="text-xs text-slate mt-0.5">{req.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={status as RequestStatus} />
                    <p className="text-xs text-slate mt-1 flex items-center gap-1 justify-end">
                      <Clock size={10} /> {new Date(req.createdAt).toLocaleString('en-NG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 mb-4">
                  <p className="text-xs font-semibold text-slate uppercase tracking-wide mb-1">Service</p>
                  <p className="text-sm font-medium text-ink mb-2">{req.service}</p>
                  <p className="text-xs font-semibold text-slate uppercase tracking-wide mb-1">Description</p>
                  <p className="text-sm text-slate leading-relaxed">{req.description}</p>
                  {req.location.address && (
                    <p className="text-xs text-slate mt-2 flex items-center gap-1">
                      <MapPin size={10} /> {req.location.address}, {req.location.city}, {req.location.state}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-1 text-sm font-semibold text-ink">
                    <DollarSign size={15} className="text-success" />
                    Client proposes: <span className="text-success">₦{req.clientPrice.toLocaleString()}</span>
                  </div>
                  {req.artisanPrice && (
                    <div className="text-sm text-warning font-semibold">Your counter: ₦{req.artisanPrice.toLocaleString()}</div>
                  )}
                  {req.agreedPrice && (
                    <div className="text-sm text-success font-bold flex items-center gap-1">
                      <CheckCircle size={14} /> Agreed: ₦{req.agreedPrice.toLocaleString()}
                    </div>
                  )}
                </div>

                {isNewOrNegotiating && (
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => handleAccept(req.id)}>Accept Price</Button>
                    <Button size="sm" variant="secondary" onClick={() => { setSelectedReq(req); setNewPrice(''); setProposeOpen(true) }}>
                      Propose New Price
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => navigate('/artisan/messages')}>
                      <MessageSquare size={14} /> Message Client
                    </Button>
                  </div>
                )}

                {(isActiveJob || isCompleted) && (
                  <>
                    <div className="bg-slate-50 rounded-xl p-3 mb-3 flex flex-wrap gap-3 text-xs text-slate">
                      <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(req.createdAt).toLocaleDateString('en-NG')}</span>
                      {req.agreedPrice && (
                        <span className="font-medium text-ink">
                          Contract ID: <span className="font-semibold">PACT-2026-{req.id.slice(-6)}</span>
                        </span>
                      )}
                    </div>
                    {isActiveJob && (
                      <Button size="sm" variant="secondary" onClick={() => navigate(`/artisan/jobs/${req.id}/complete`)}>
                        <CheckCircle size={14} /> Submit Completed Work
                      </Button>
                    )}
                    {isCompleted && !reviewed.includes(req.id) && (
                      <Button size="sm" variant="secondary" onClick={() => { setSelectedReq(req); setReviewOpen(true) }}>
                        <CheckCircle size={14} /> Mark for Client Review
                      </Button>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Propose price modal */}
      <Modal open={proposeOpen} onClose={() => setProposeOpen(false)} title="Propose a New Price">
        {selectedReq && (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 rounded-xl p-3">
              <p className="text-sm text-slate">Client proposed: <strong className="text-ink">₦{selectedReq.clientPrice.toLocaleString()}</strong></p>
            </div>
            <div>
              <label className="text-sm font-medium text-ink block mb-1.5">Your price (₦)</label>
              <input type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)}
                placeholder="e.g. 20000" className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
            <div>
              <label className="text-sm font-medium text-ink block mb-1.5">Explanation (optional)</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={3}
                placeholder="Explain why you are proposing this price..."
                className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setProposeOpen(false)}>Cancel</Button>
              <Button fullWidth onClick={() => { setProposeOpen(false); navigate('/artisan/messages') }}>Send New Price</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Review-the-client modal (shown after marking a job for review) */}
      <Modal open={reviewOpen} onClose={() => setReviewOpen(false)} title="Rate this Client">
        {selectedReq && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-slate -mt-2">How was your experience working with <strong>{selectedReq.clientName}</strong>?</p>
            <div className="flex justify-center py-2">
              <StarPicker value={rating} onChange={setRating} />
            </div>
            <textarea rows={3} value={reviewText} onChange={e => setReviewText(e.target.value)}
              placeholder="Leave an optional review..."
              className="w-full border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setReviewOpen(false)}>Cancel</Button>
              <Button fullWidth onClick={() => { setReviewed(r => [...r, selectedReq.id]); setReviewOpen(false) }}>Submit</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
