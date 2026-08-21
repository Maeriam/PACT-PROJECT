export type UserRole = 'client' | 'artisan'

export type VerificationStatus = 'unverified' | 'pending' | 'verified'

export type RequestStatus =
  | 'pending' | 'negotiating' | 'accepted' | 'funded' | 'in_progress'
  | 'submitted' | 'completed' | 'disputed' | 'cancelled'

// Where the AI-drafted agreement is in the approve flow
export type AgreementStatus = 'not_started' | 'drafting' | 'awaiting_approval' | 'approved'

// Where a job's proof-of-work / payout state is
export type WorkStatus = 'not_started' | 'in_progress' | 'submitted' | 'approved' | 'disputed' | 'paid_out'

export interface Artisan {
  id: string
  userId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  services: string[]
  experience: string
  education: string
  verificationStatus: VerificationStatus
  rating: number
  reviewCount: number
  completedJobs: number
  state: string
  city: string
  profileImage: string
  bio: string
  startingPrice: number
  joinedAt: string
}

export interface ServiceRequest {
  id: string
  clientId: string
  clientName: string
  clientImage: string
  clientState: string
  clientCity: string
  artisanId: string
  artisanName: string
  artisanImage: string
  service: string
  description: string
  location: { state: string; city: string; address?: string }
  clientPrice: number
  artisanPrice?: number
  agreedPrice?: number
  status: RequestStatus
  createdAt: string
  updatedAt: string
}

export interface Conversation {
  id: string
  requestId: string
  participantId: string
  participantName: string
  participantImage: string
  service: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: RequestStatus
  chatStatus?: 'open' | 'closed'
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  // price_proposal: either party proposing/countering the job price (the bargain)
  // before_photo: client-provided "before" reference photo for the job
  // agreement_ready: system message linking to the AI-drafted agreement
  type: 'text' | 'image' | 'before_photo' | 'price_proposal' | 'agreement_ready' | 'system'
  priceAmount?: number
  imageUrl?: string
  timestamp: string
  read: boolean
}

// Sent by either client or artisan while bargaining in the chat thread.
// The latest proposal from each side is what the "Generate Agreement" step reads.
export interface PriceProposal {
  conversationId: string
  fromUserId: string
  amount: number
  note?: string
  createdAt: string
}

// Draft produced by the AI reading the chat thread once both sides' latest
// price proposals match (or both tap "Agree"). Materials cost is a stand-in
// for FairQuote until that's implemented — surfaced in the sidebar only.
export interface Agreement {
  id: string
  requestId: string
  conversationId: string
  scope: string
  materialsCost: number
  workmanshipFee: number
  totalPrice: number
  status: AgreementStatus
  clientApproved: boolean
  artisanApproved: boolean
  generatedAt: string
}

// Before/after evidence pair used for the client's completion approval step.
export interface WorkEvidence {
  requestId: string
  beforePhotoUrl?: string   // supplied by client during chat
  afterPhotoUrl?: string    // supplied by artisan on completion
  submittedAt?: string
  status: WorkStatus
}

export interface Dispute {
  id: string
  requestId: string
  raisedBy: 'client' | 'artisan'
  reason: string
  status: 'open' | 'under_review' | 'resolved'
  createdAt: string
}

export interface Transaction {
  id: string
  description: string
  amount: number
  type: 'credit' | 'debit'
  status: 'pending' | 'completed' | 'failed'
  date: string
  reference: string
}

export interface Review {
  id: string
  clientName: string
  clientImage: string
  rating: number
  comment: string
  service: string
  date: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'price' | 'job' | 'message' | 'system' | 'request' | 'review'
  read: boolean
  timestamp: string
}

export interface Contract {
  id: string
  requestId: string
  clientName: string
  artisanName: string
  service: string
  description: string
  location: { state: string; city: string; address?: string }
  materialsCost: number
  workmanshipFee: number
  agreedPrice: number
  createdAt: string
  expectedCompletionDate?: string
  status: RequestStatus
  clientAgreed: boolean
  artisanAgreed: boolean
}