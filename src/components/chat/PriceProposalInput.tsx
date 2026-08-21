import { useState } from 'react'
import { DollarSign, X } from 'lucide-react'
import { Button } from '../ui'

// The "bargain" control: lets either side type a price + optional note and
// send it as a price_proposal message. Opens from a toolbar button next to
// the regular text input so it doesn't get in the way of normal chatting.
export function PriceProposalInput({ onSend, onCancel }: {
  onSend: (amount: number, note: string) => void
  onCancel: () => void
}) {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')

  return (
    <div className="border border-line rounded-2xl bg-white p-3 mb-2">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold text-slate flex items-center gap-1">
          <DollarSign size={13} /> Propose a price
        </p>
        <button onClick={onCancel} className="text-slate hover:text-ink"><X size={14} /></button>
      </div>
      <div className="flex gap-2">
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Amount (₦)"
          className="w-32 border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
        <input
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Optional note (e.g. what's included)"
          className="flex-1 border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
        <Button
          disabled={!amount}
          onClick={() => { onSend(Number(amount), note); setAmount(''); setNote('') }}
        >
          Send
        </Button>
      </div>
    </div>
  )
}