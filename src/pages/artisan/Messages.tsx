import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Paperclip, ArrowLeft, DollarSign } from 'lucide-react'
import { MOCK_ARTISAN_CONVERSATIONS } from '../../data/mock'
import { Avatar, StatusBadge } from '../../components/ui'
import { PriceProposalBubble, PriceProposalInput, GenerateAgreementBanner } from '../../components/chat'

const ARTISAN_MESSAGES = [
  { id: 'm1', conversationId: 'aconv1', senderId: 'client1', content: 'Hi Chinedu, I need help with my kitchen drain and a leaking pipe. When can you come?', type: 'text', timestamp: '2026-08-10T09:30:00', read: true },
  { id: 'm2', conversationId: 'aconv1', senderId: 'art1', content: "Good morning! I can come today or tomorrow. I've seen your description. The blockage and pipe leak will definitely be sorted.", type: 'text', timestamp: '2026-08-10T09:45:00', read: true },
  { id: 'm3', conversationId: 'aconv1', senderId: 'client1', content: 'My proposed budget is ₦15,000 for both jobs. Is that okay?', type: 'price_proposal', priceAmount: 15000, timestamp: '2026-08-10T10:00:00', read: true },
  { id: 'm4', conversationId: 'aconv1', senderId: 'art1', content: 'I can do it for ₦20,000. The drain blockage plus fixing the pipe leak requires extra materials.', type: 'price_proposal', priceAmount: 20000, timestamp: '2026-08-10T11:00:00', read: false },
]

export default function ArtisanMessages() {
  const navigate = useNavigate()
  const [activeConv, setActiveConv] = useState<typeof MOCK_ARTISAN_CONVERSATIONS[0] | null>(null)
  const [message, setMessage] = useState('')
  const [showPriceInput, setShowPriceInput] = useState(false)
  const [generating, setGenerating] = useState(false)

  const messages = activeConv ? ARTISAN_MESSAGES.filter(m => m.conversationId === activeConv.id) : []
  // TODO: replace with real "latest proposal from each side matches" once MessageAPI.proposePrice is wired up.
  const proposalMessages = messages.filter(m => m.type === 'price_proposal')
  const latestProposal = proposalMessages[proposalMessages.length - 1]
  const readyForAgreement = proposalMessages.length > 0

  const handleSendProposal = (_amount: number, _note: string) => {
    // TODO: await MessageAPI.proposePrice(activeConv.id, amount, note)
    setShowPriceInput(false)
  }
  const handleGenerateAgreement = () => {
    setGenerating(true)
    // TODO: const agreement = await AgreementAPI.generate(activeConv.id)
    setTimeout(() => {
      setGenerating(false)
      if (activeConv) navigate(`/artisan/contract/${activeConv.requestId}`)
    }, 900)
  }

  const formatTime = (ts: string) => new Date(ts).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })
  const formatDate = (ts: string) => new Date(ts).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })

  return (
    <div className="flex h-[calc(100vh-4rem)] lg:h-[calc(100vh-0rem)] overflow-hidden">
      <div className={`${activeConv ? 'hidden md:flex' : 'flex'} w-full md:w-80 bg-white border-r border-line flex-col flex-shrink-0`}>
        <div className="px-4 py-4 border-b border-line">
          <h1 className="font-display font-bold text-lg text-ink">Messages</h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_ARTISAN_CONVERSATIONS.map(conv => (
            <button key={conv.id} onClick={() => setActiveConv(conv)}
              className={`w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-line
                ${activeConv?.id === conv.id ? 'bg-primary-light' : ''}`}>
              <Avatar src={conv.participantImage} name={conv.participantName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm text-ink truncate">{conv.participantName}</p>
                  <p className="text-xs text-slate flex-shrink-0 ml-2">{formatDate(conv.lastMessageTime)}</p>
                </div>
                <p className="text-xs text-slate truncate">{conv.service}</p>
                <p className="text-xs text-slate truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unreadCount > 0 && (
                <span className="bg-primary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {conv.unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {!activeConv ? (
        <div className="hidden md:flex flex-1 items-center justify-center bg-page">
          <div className="text-center">
            <p className="text-4xl mb-3">💬</p>
            <p className="font-display font-semibold text-ink">Select a conversation</p>
            <p className="text-slate text-sm mt-1">Choose a conversation to start chatting.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-page">
          <div className="bg-white border-b border-line px-4 py-3 flex items-center gap-3">
            <button onClick={() => setActiveConv(null)} className="md:hidden text-slate hover:text-ink">
              <ArrowLeft size={20} />
            </button>
            <Avatar src={activeConv.participantImage} name={activeConv.participantName} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-ink text-sm">{activeConv.participantName}</p>
              <p className="text-xs text-slate">{activeConv.service}</p>
            </div>
            <StatusBadge status={activeConv.status} />
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            <div className="bg-white border border-line rounded-xl p-3 text-center mx-auto max-w-xs">
              <p className="text-xs text-slate">Service request — {activeConv.service}</p>
              <p className="text-xs text-slate">{activeConv.requestId}</p>
            </div>

            {messages.map(msg => {
              const isMe = msg.senderId === 'art1'
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && <Avatar src={activeConv.participantImage} name={activeConv.participantName} size="sm" />}
                  <div className={`max-w-[75%] ${isMe ? 'mr-0' : 'ml-2'}`}>
                    {msg.type === 'price_proposal' ? (
                      <PriceProposalBubble amount={(msg as { priceAmount?: number }).priceAmount} note={msg.content} isMe={isMe} theirsLabel="Client's" />
                    ) : (
                      <div className={`rounded-2xl px-4 py-2.5 text-sm
                        ${isMe ? 'bg-primary text-white' : 'bg-white border border-line text-ink'}`}>
                        {msg.content}
                      </div>
                    )}
                    <p className={`text-[10px] text-slate mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                  {isMe && (
                    <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format" name="Me" size="sm" />
                  )}
                </div>
              )
            })}

            {readyForAgreement && latestProposal?.priceAmount && (
              <GenerateAgreementBanner
                agreedPrice={latestProposal.priceAmount}
                loading={generating}
                onGenerate={handleGenerateAgreement}
              />
            )}
          </div>

          <div className="bg-white border-t border-line px-4 py-3">
            {showPriceInput ? (
              <PriceProposalInput onSend={handleSendProposal} onCancel={() => setShowPriceInput(false)} />
            ) : (
              <div className="flex items-end gap-2">
                <button
                  onClick={() => setShowPriceInput(true)}
                  title="Propose a price"
                  className="text-slate hover:text-primary transition-colors mb-1"
                >
                  <DollarSign size={18} />
                </button>
                <button className="text-slate hover:text-primary transition-colors mb-1">
                  <Paperclip size={18} />
                </button>
                <input value={message} onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') setMessage('') }}
                  placeholder="Type a message..."
                  className="flex-1 border border-line rounded-2xl px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-primary bg-page" />
                <button onClick={() => setMessage('')}
                  className="bg-primary text-white rounded-full w-9 h-9 flex items-center justify-center hover:bg-primary-dark transition-colors flex-shrink-0">
                  <Send size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
