import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '../ui'

// Client's decision point once the artisan has submitted the after-photo.
// Approving releases funds; the dispute path is intentionally a small,
// de-emphasized link — the goal is to nudge toward approval, not away from it.
export function ApproveWorkPanel({ requestId, loading, onApprove }: {
  requestId: string
  loading?: boolean
  onApprove: () => void
}) {
  return (
    <div className="text-center mt-4">
      <Button fullWidth loading={loading} onClick={onApprove}>
        <CheckCircle2 size={16} /> Approve & Release Payment
      </Button>
      <Link
        to={`/client/dispute/${requestId}`}
        className="inline-block mt-2 text-xs text-slate hover:text-danger underline underline-offset-2"
      >
        Something's not right? Raise a dispute
      </Link>
    </div>
  )
}