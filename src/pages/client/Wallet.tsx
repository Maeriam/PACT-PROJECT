import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react'
import { MOCK_CLIENT_TRANSACTIONS } from '../../data/mock'
import { useApp } from '../../context/AppContext'
import { Tabs, Button, Modal, Input } from '../../components/ui'

const tabs = ['Balance', 'Transactions']

export default function ClientWallet() {
  const { user } = useApp()
  const [tab, setTab] = useState('Balance')
  const [fundOpen, setFundOpen] = useState(false)
  const [amount, setAmount] = useState('')

  const balance = user?.walletBalance ?? 47000

  return (
    <div className="p-5 md:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-ink">Wallet</h1>
        <p className="text-slate mt-1">Manage your funds and transaction history.</p>
      </div>

      {/* Balance card */}
      <div className="bg-gradient-to-br from-primary-dark to-primary rounded-2xl p-6 text-white mb-6">
        <p className="text-blue-200 text-sm mb-1">Available Balance</p>
        <p className="font-display font-bold text-4xl mb-4">₦{balance.toLocaleString()}</p>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm" onClick={() => setFundOpen(true)}>
            <Plus size={15} /> Add Money
          </Button>
        </div>
      </div>

      <div className="bg-white border border-line rounded-2xl shadow-sm overflow-hidden">
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
        <div className="p-4">
          {tab === 'Balance' && (
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center py-3 border-b border-line">
                <span className="text-sm text-slate">Available Balance</span>
                <span className="font-bold text-lg text-ink">₦{balance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm text-slate">Total Spent</span>
                <span className="font-semibold text-ink">₦8,000.00</span>
              </div>
              <p className="text-xs text-slate mt-2">
                Your wallet balance is securely held by Pact. Funds are released to artisans only after job completion.
              </p>
            </div>
          )}

          {tab === 'Transactions' && (
            <div className="flex flex-col divide-y divide-line">
              {MOCK_CLIENT_TRANSACTIONS.length === 0 ? (
                <p className="text-center text-slate text-sm py-8">No transactions yet.</p>
              ) : (
                MOCK_CLIENT_TRANSACTIONS.map(txn => (
                  <div key={txn.id} className="flex items-center gap-3 py-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                      ${txn.type === 'credit' ? 'bg-green-50 text-success' : 'bg-red-50 text-danger'}`}>
                      {txn.type === 'credit'
                        ? <ArrowDownLeft size={15} />
                        : <ArrowUpRight size={15} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{txn.description}</p>
                      <p className="text-xs text-slate">{new Date(txn.date).toLocaleDateString('en-NG')} · {txn.reference}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold text-sm ${txn.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                        {txn.type === 'credit' ? '+' : '−'}₦{txn.amount.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate capitalize">{txn.status}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <Modal open={fundOpen} onClose={() => setFundOpen(false)} title="Add Money to Wallet">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate -mt-2">Add funds to your Pact wallet via Paystack.</p>
          <div className="flex flex-wrap gap-2">
            {['5000', '10000', '20000', '50000'].map(a => (
              <button key={a} onClick={() => setAmount(a)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors
                  ${amount === a ? 'bg-primary text-white border-primary' : 'border-line text-ink hover:border-primary'}`}>
                ₦{Number(a).toLocaleString()}
              </button>
            ))}
          </div>
          <Input label="Or enter amount" type="number" placeholder="0" value={amount}
            onChange={e => setAmount(e.target.value)} />
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setFundOpen(false)}>Cancel</Button>
            {/* TODO: WalletAPI.initializeFunding(Number(amount)) -> redirect to the returned
                Paystack (test mode) authorization_url, then WalletAPI.verifyFunding(reference)
                on return before closing this modal / updating balance. */}
            <Button fullWidth onClick={() => setFundOpen(false)}>Pay with Paystack</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
