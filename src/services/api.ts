const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const TOKEN_KEY = 'pact_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path: string, options: RequestInit = {}) {
  const token = getToken()
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  })

  const isJson = res.headers.get('content-type')?.includes('application/json')
  const body = isJson ? await res.json() : null

  if (!res.ok) {
    throw new Error(body?.message || `Request failed (${res.status})`)
  }
  return body
}

// ---- Auth ----
export const AuthAPI = {
  // Single endpoint for both roles — the backend returns `role` on the user object.
  login: (email: string, password: string) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signupClient: (data: object) =>
    request('/auth/signup/client', { method: 'POST', body: JSON.stringify(data) }),
  signupArtisan: (data: object) =>
    request('/auth/signup/artisan', { method: 'POST', body: JSON.stringify(data) }),
  me: () => request('/auth/me'),
}

// ---- Identity ----
export const IdentityAPI = {
  // Re-submit/replace NIN for an already-registered artisan (e.g. from Settings,
  // if signup-time verification failed). Not used during signup itself — the
  // signup/artisan endpoint validates and kicks off verification on its own.
  verifyNin: (nin: string) =>
    request('/verifyNin', { method: 'POST', body: JSON.stringify({ nin }) }),
}

// ---- Artisans ----
export const ArtisanAPI = {
  list: (params: Record<string, string> = {}) =>
    request(`/artisans?${new URLSearchParams(params).toString()}`),
  get: (id: string) => request(`/artisans/${id}`),
}

// ---- Requests ----
export const RequestAPI = {
  create: (data: object) => request('/requests', { method: 'POST', body: JSON.stringify(data) }),
  list: (status?: string) => request(`/requests${status ? `?status=${status}` : ''}`),
  get: (id: string) => request(`/requests/${id}`),
  proposePrice: (id: string, amount: number) =>
    request(`/requests/${id}/price`, { method: 'PATCH', body: JSON.stringify({ action: 'propose', amount }) }),
  acceptPrice: (id: string, amount: number) =>
    request(`/requests/${id}/price`, { method: 'PATCH', body: JSON.stringify({ action: 'accept', amount }) }),
  setStatus: (id: string, status: string) =>
    request(`/requests/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}

// ---- Messages ----
export const MessageAPI = {
  listConversations: () => request('/messages/conversations'),
  getConversation: (id: string) => request(`/messages/conversations/${id}`),
  send: (id: string, data: object) =>
    request(`/messages/conversations/${id}`, { method: 'POST', body: JSON.stringify(data) }),
  endChat: (id: string) => request(`/messages/conversations/${id}/end`, { method: 'PATCH' }),
  // The bargain: either side proposes/counters a price inside the chat thread.
  proposePrice: (conversationId: string, amount: number, note?: string) =>
    request(`/messages/conversations/${conversationId}/price`, {
      method: 'POST',
      body: JSON.stringify({ amount, note }),
    }),
  // Client attaches the "before" reference photo during chat.
  uploadBeforePhoto: (conversationId: string, imageUrl: string) =>
    request(`/messages/conversations/${conversationId}/before-photo`, {
      method: 'POST',
      body: JSON.stringify({ imageUrl }),
    }),
}

// ---- Agreements (AI-drafted from the chat thread) ----
export const AgreementAPI = {
  // Backend reads the chat + latest matched price proposal and has the AI draft terms.
  generate: (conversationId: string) =>
    request(`/agreements/generate`, { method: 'POST', body: JSON.stringify({ conversationId }) }),
  get: (id: string) => request(`/agreements/${id}`),
  getByRequest: (requestId: string) => request(`/agreements/by-request/${requestId}`),
  // Each side approves independently; once both are true the backend checks the client's wallet balance.
  approve: (id: string) => request(`/agreements/${id}/approve`, { method: 'PATCH' }),
}

// ---- Wallet (Paystack test mode) ----
export const WalletAPI = {
  get: () => request('/wallet'),
  // Kicks off a Paystack (test) checkout; backend returns an authorization_url to redirect to.
  initializeFunding: (amount: number) =>
    request('/wallet/fund/initialize', { method: 'POST', body: JSON.stringify({ amount }) }),
  verifyFunding: (reference: string) =>
    request(`/wallet/fund/verify/${reference}`),
  withdraw: (amount: number, bankAccount: string) =>
    request('/wallet/withdraw', { method: 'POST', body: JSON.stringify({ amount, bankAccount }) }),
}

// ---- Work evidence (before/after photos + approval) ----
export const WorkAPI = {
  // Artisan submits the "after" photo once the job is done.
  submitAfterPhoto: (requestId: string, imageUrl: string) =>
    request(`/work/${requestId}/after-photo`, { method: 'POST', body: JSON.stringify({ imageUrl }) }),
  getEvidence: (requestId: string) => request(`/work/${requestId}/evidence`),
  // Client approves -> backend releases funds to the artisan.
  approve: (requestId: string) => request(`/work/${requestId}/approve`, { method: 'PATCH' }),
}

// ---- Disputes (raised, then handled manually by the Pact team — not built this hackathon) ----
export const DisputeAPI = {
  raise: (requestId: string, reason: string) =>
    request('/disputes', { method: 'POST', body: JSON.stringify({ requestId, reason }) }),
  get: (id: string) => request(`/disputes/${id}`),
}

// ---- Reviews ----
export const ReviewAPI = {
  submit: (data: object) => request('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  forArtisan: (artisanId: string) => request(`/reviews/artisan/${artisanId}`),
}