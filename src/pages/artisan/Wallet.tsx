import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, TrendingUp } from 'lucide-react'
import { MOCK_ARTISAN_TRANSACTIONS } from '../../data/mock'
import { useApp } from '../../context/AppContext'
import { Tabs, Button, Modal, Input } from '../../components/ui'

const tabs = ['Balance', 'Transactions']

export default function ArtisanWallet() {
  const { user } = useApp()
  const [tab, setTab] = useState('Balance')
  const [withdrawOpen, setWithdrawOpen] = useState(false)
  const [amount, setAmount] = useState('')

  const available = user?.walletBalance ?? 54600
  const pending = user?.pendingBalance ?? 20000
  const total = user?.totalEarnings ?? 387500

  return (
    <div className="p-5 md:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-ink">Wallet</h1>
        <p className="text-slate mt-1">Track your earnings and withdraw funds.</p>
      </div>

      {/* Earnings cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gradient-to-br from-primary-dark to-primary rounded-2xl p-4 text-white col-span-1">
          <p className="text-blue-200 text-xs mb-1">Available</p>
          <p className="font-display font-bold text-xl">₦{(available / 1000).toFixed(1)}k</p>
        </div>
        <div className="bg-amber-50 border border-warning/20 rounded-2xl p-4 col-span-1">
          <p className="text-warning text-xs mb-1">Pending</p>
          <p className="font-display font-bold text-xl text-ink">₦{(pending / 1000).toFixed(0)}k</p>
        </div>
        <div className="bg-green-50 border border-success/20 rounded-2xl p-4 col-span-1">
          <p className="text-success text-xs mb-1 flex items-center gap-1"><TrendingUp size={10} /> Total Earned</p>
          <p className="font-display font-bold text-xl text-ink">₦{(total / 1000).toFixed(0)}k</p>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <Button fullWidth onClick={() => setWithdrawOpen(true)}>Withdraw Funds</Button>
        <Button variant="outline" fullWidth>View Transactions</Button>
      </div>

      <div className="bg-primary-light border border-primary/20 rounded-xl p-3 mb-6 text-sm text-primary">
        <strong>Pending earnings:</strong> ₦{pending.toLocaleString()} will be available after job completion is confirmed by your clients.
      </div>

      <div className="bg-white border border-line rounded-2xl shadow-sm overflow-hidden">
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
        <div className="p-4">
          {tab === 'Balance' && (
            <div className="flex flex-col gap-3">
              {[
                { label: 'Available Balance', value: `₦${available.toLocaleString()}`, highlight: true },
                { label: 'Pending Earnings', value: `₦${pending.toLocaleString()}` },
                { label: 'Total Earnings (all time)', value: `₦${total.toLocaleString()}` },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center py-3 border-b border-line last:border-0">
                  <span className="text-sm text-slate">{row.label}</span>
                  <span className={`font-bold text-lg ${row.highlight ? 'text-success' : 'text-ink'}`}>{row.value}</span>
                </div>
              ))}
              <p className="text-xs text-slate mt-1">
                Pact charges a 5% service fee on completed jobs. This is already deducted from amounts shown above.
              </p>
            </div>
          )}

          {tab === 'Transactions' && (
            <div className="flex flex-col divide-y divide-line">
              {MOCK_ARTISAN_TRANSACTIONS.map(txn => (
                <div key={txn.id} className="flex items-center gap-3 py-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                    ${txn.type === 'credit' ? 'bg-green-50 text-success' : 'bg-red-50 text-danger'}`}>
                    {txn.type === 'credit' ? <ArrowDownLeft size={15} /> : <ArrowUpRight size={15} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{txn.description}</p>
                    <p className="text-xs text-slate">{new Date(txn.date).toLocaleDateString('en-NG')} · {txn.reference}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold text-sm ${txn.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                      {txn.type === 'credit' ? '+' : '−'}₦{txn.amount.toLocaleString()}
                    </p>
                    <p className={`text-xs capitalize ${txn.status === 'pending' ? 'text-warning' : 'text-slate'}`}>{txn.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={withdrawOpen} onClose={() => setWithdrawOpen(false)} title="Withdraw Funds">
        <div className="flex flex-col gap-4">
          <div className="bg-green-50 rounded-xl p-3 text-sm text-success font-medium">
            Available: ₦{available.toLocaleString()}
          </div>
          <Input label="Amount to withdraw (₦)" type="number" placeholder="e.g. 20000" value={amount}
            onChange={e => setAmount(e.target.value)} hint="Minimum withdrawal: ₦1,000" />
          <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate">
            <p className="font-medium text-ink mb-1">Bank Details on file</p>
            <p>GTBank — 0123456789</p>
            <p>Chinedu Okafor</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setWithdrawOpen(false)}>Cancel</Button>
            <Button fullWidth onClick={() => setWithdrawOpen(false)}>Withdraw</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
