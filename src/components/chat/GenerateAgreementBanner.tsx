import { Sparkles } from 'lucide-react'
import { Button } from '../ui'

// Shown once both sides' latest price proposals match (or both tap "I agree").
// Triggers the backend AI step that reads the chat thread and drafts the
// agreement terms, then routes to the Contract page for approval.
export function GenerateAgreementBanner({ agreedPrice, loading, onGenerate }: {
  agreedPrice: number
  loading?: boolean
  onGenerate: () => void
}) {
  return (
    <div className="bg-primary-light border border-primary/20 rounded-xl p-4 text-center mx-auto max-w-sm">
      <p className="text-sm font-semibold text-ink">Both sides agreed on ₦{agreedPrice.toLocaleString()}</p>
      <p className="text-xs text-slate mt-1">Ready to turn this into a digital agreement.</p>
      <Button className="mt-3" loading={loading} onClick={onGenerate}>
        <Sparkles size={15} /> Generate Agreement
      </Button>
    </div>
  )
}