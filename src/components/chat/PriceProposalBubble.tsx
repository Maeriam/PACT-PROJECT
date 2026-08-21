import { DollarSign } from 'lucide-react'

// Renders a single bargain offer inside the chat thread. Used by both the
// client and artisan Messages pages so the bubble always looks the same.
export function PriceProposalBubble({
  amount, note, isMe, mineLabel = 'Your', theirsLabel = 'Their',
}: {
  amount?: number
  note?: string
  isMe: boolean
  mineLabel?: string
  theirsLabel?: string
}) {
  return (
    <div className={`rounded-2xl p-3 border ${isMe ? 'bg-primary-light border-primary/20' : 'bg-amber-50 border-warning/20'}`}>
      <div className="flex items-center gap-1.5 mb-1">
        <DollarSign size={13} className={isMe ? 'text-primary' : 'text-warning'} />
        <p className="text-xs font-semibold text-slate">{isMe ? mineLabel : theirsLabel} price proposal</p>
      </div>
      <p className={`font-display font-bold text-xl ${isMe ? 'text-primary' : 'text-warning'}`}>
        ₦{amount?.toLocaleString()}
      </p>
      {note && <p className="text-xs text-slate mt-1">{note}</p>}
    </div>
  )
}