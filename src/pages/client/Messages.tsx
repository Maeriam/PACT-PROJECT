import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Send, Paperclip, ArrowLeft, DollarSign, MoreVertical, XCircle } from 'lucide-react'
import { MOCK_CONVERSATIONS, MOCK_MESSAGES } from '../../data/mock'
import { Avatar, StatusBadge, Badge, Modal, Button } from '../../components/ui'
import { PriceProposalBubble, PriceProposalInput, GenerateAgreementBanner } from '../../components/chat'
import { FairQuoteSidebarNote } from '../../components/fairquote'

export default function Messages() {
  const navigate = useNavigate()
  const [activeConv, setActiveConv] = useState<typeof MOCK_CONVERSATIONS[0] | null>(null)
  const [message, setMessage] = useState('')
  const [closedChats, setClosedChats] = useState<Record<string, string>>({}) // conversationId -> closedAt
  const [endChatOpen, setEndChatOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showPriceInput, setShowPriceInput] = useState(false)
  const [generating, setGenerating] = useState(false)

  const handleSendProposal = (_amount: number, _note: string) => {
    // TODO: await MessageAPI.proposePrice(activeConv.id, amount, note)
    setShowPriceInput(false)
  }
  const handleGenerateAgreement = () => {
    setGenerating(true)
    // TODO: const agreement = await AgreementAPI.generate(activeConv.id)
    setTimeout(() => {
      setGenerating(false)
      if (activeConv) navigate(`/client/contract/${activeConv.requestId}`)
    }, 900)
  }

  const messages = activeConv
    ? MOCK_MESSAGES.filter(m => m.conversationId === activeConv.id)
    : []
  const isClosed = activeConv ? !!closedChats[activeConv.id] : false
  // TODO: replace with real "latest proposal from each side matches" once MessageAPI.proposePrice is wired up.
  // Demo condition: show the generate-agreement banner once the thread includes at least one price_proposal.
  const proposalMessages = messages.filter(m => m.type === 'price_proposal')
  const latestProposal = proposalMessages[proposalMessages.length - 1]
  const readyForAgreement = !isClosed && proposalMessages.length > 0

  const handleEndChat = () => {
    if (!activeConv) return
    setClosedChats(c => ({ ...c, [activeConv.id]: new Date().toISOString() }))
    setEndChatOpen(false)
    setMenuOpen(false)
  }

  const formatTime = (ts: string) => new Date(ts).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })
  const formatDate = (ts: string) => new Date(ts).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })

  return (
    <div className="flex h-[calc(100vh-4rem)] lg:h-[calc(100vh-0rem)] overflow-hidden">
      {/* Conversations list */}
      <div className={`${activeConv ? 'hidden md:flex' : 'flex'} w-full md:w-80 bg-white border-r border-line flex-col flex-shrink-0`}>
        <div className="px-4 py-4 border-b border-line">
          <h1 className="font-display font-bold text-lg text-ink">Messages</h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_CONVERSATIONS.length === 0 ? (
            <div className="p-6 text-center text-slate text-sm">Your conversations will appear here.</div>
          ) : (
            MOCK_CONVERSATIONS.map(conv => (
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
            ))
          )}
        </div>
      </div>

      {/* Chat area */}
      {!activeConv ? (
        <div className="hidden md:flex flex-1 items-center justify-center bg-page">
          <div className="text-center">
            <p className="text-4xl mb-3">💬</p>
            <p className="font-display font-semibold text-ink">Select a conversation</p>
            <p className="text-slate text-sm mt-1">Choose a conversation from the left to start chatting.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-page">
          {/* Chat header */}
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
            <Link to="/client/fairquote" className="hidden md:block text-xs font-medium text-primary hover:underline">
              FairQuote
            </Link>
            <div className="relative">
              <button
                onClick={() => setMenuOpen(o => !o)}
                className="text-slate hover:text-ink p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <MoreVertical size={18} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-line rounded-lg shadow-lg py-1 w-40 z-10">
                  <button
                    disabled={isClosed}
                    onClick={() => { setMenuOpen(false); setEndChatOpen(true) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <XCircle size={15} /> {isClosed ? 'Chat ended' : 'End Chat'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {/* Request info card */}
            <div className="bg-white border border-line rounded-xl p-3 text-center mx-auto max-w-xs">
              <p className="text-xs text-slate">Service request for</p>
              <p className="font-semibold text-ink text-sm">{activeConv.service}</p>
              <p className="text-xs text-slate">{activeConv.requestId}</p>
            </div>

            {messages.map(msg => {
              const isMe = msg.senderId === 'client1'
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && <Avatar src={activeConv.participantImage} name={activeConv.participantName} size="sm" />}
                  <div className={`max-w-[75%] ${isMe ? 'mr-0' : 'ml-2'}`}>
                    {msg.type === 'price_proposal' ? (
                      <PriceProposalBubble amount={msg.priceAmount} note={msg.content} isMe={isMe} />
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
                  {isMe && <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format" name="Me" size="sm" />}
                </div>
              )
            })}

            {/* Chat closed system message */}
            {isClosed && (
              <div className="bg-slate-100 border border-line rounded-xl p-3 text-center mx-auto max-w-xs">
                <p className="text-xs font-medium text-slate">This chat has been closed by the client.</p>
                <p className="text-[10px] text-slate mt-0.5">
                  {new Date(closedChats[activeConv.id]).toLocaleString('en-NG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            )}

            {/* Negotiating state */}
            {!isClosed && activeConv.status === 'negotiating' && (
              <div className="bg-amber-50 border border-warning/30 rounded-xl p-3 text-center">
                <p className="text-sm font-medium text-ink">Price negotiation in progress</p>
                <p className="text-xs text-slate mt-0.5">Review the price proposal and respond below.</p>
                <div className="flex gap-2 mt-2 justify-center">
                  <Badge variant="neutral">Your offer: ₦15,000</Badge>
                  <Badge variant="warning">Their offer: ₦20,000</Badge>
                </div>
              </div>
            )}

            {/* Once both sides have proposed a price, offer to generate the agreement */}
            {readyForAgreement && latestProposal?.priceAmount && (
              <GenerateAgreementBanner
                agreedPrice={latestProposal.priceAmount}
                loading={generating}
                onGenerate={handleGenerateAgreement}
              />
            )}
          </div>

          {/* Sidebar: FairQuote placeholder, desktop only */}
          <div className="hidden lg:block w-64 border-l border-line p-3 overflow-y-auto">
            <FairQuoteSidebarNote materialsEstimate={latestProposal ? Math.round((latestProposal.priceAmount ?? 0) * 0.4) : undefined} />
          </div>
          </div>

          {/* Input */}
          <div className="bg-white border-t border-line px-4 py-3">
            {isClosed ? (
              <p className="text-center text-sm text-slate">This chat is closed and no longer accepts new messages.</p>
            ) : showPriceInput ? (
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
                <div className="flex-1 relative">
                  <input
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { setMessage(''); } }}
                    placeholder="Type a message..."
                    className="w-full border border-line rounded-2xl px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-primary bg-page"
                  />
                </div>
                <button
                  onClick={() => setMessage('')}
                  className="bg-primary text-white rounded-full w-9 h-9 flex items-center justify-center hover:bg-primary-dark transition-colors flex-shrink-0">
                  <Send size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* End chat confirmation */}
      <Modal open={endChatOpen} onClose={() => setEndChatOpen(false)} title="End this chat?">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate -mt-1">
            Are you sure you want to end this chat? You'll still be able to view the message history, but neither
            of you will be able to send new messages unless a new request reopens the conversation.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setEndChatOpen(false)}>Cancel</Button>
            <Button variant="danger" fullWidth onClick={handleEndChat}>End Chat</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
