import { Wallet, ArrowRight } from 'lucide-react'
import { Button } from '../ui'

// Shown wherever a funding check fails: chat (before releasing an artisan to
// start), or the wallet page itself. amountNeeded is the agreement's total
// price (workmanship + materials placeholder) minus current wallet balance.
export function FundWalletBanner({ amountNeeded, onFund }: {
  amountNeeded: number
  onFund: () => void
}) {
  return (
    <div className="bg-amber-50 border border-warning/30 rounded-xl p-4 flex items-start gap-3">
      <div className="bg-white rounded-lg p-2 border border-warning/20">
        <Wallet size={18} className="text-warning" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-ink">Fund your wallet to continue</p>
        <p className="text-xs text-slate mt-0.5">
          You need ₦{amountNeeded.toLocaleString()} more to cover this job before the artisan can start.
        </p>
        <Button size="sm" className="mt-2" onClick={onFund}>
          Fund Wallet <ArrowRight size={14} />
        </Button>
      </div>
    </div>
  )
}