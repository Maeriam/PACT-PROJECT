<<<<<<< HEAD
# Pact — Hackathon Frontend

Agree. Work. Verify. Get Paid.

React + TypeScript + Vite + Tailwind v4. This builds on the existing
Pact UI/routing conventions (role-based layouts, the shared `ui.tsx`
component kit) and adds the pieces needed for hackathon day: the in-chat
bargain, the AI-drafted agreement, the wallet funding gate, and the
before/after job-completion review.

See **TEAM_SPLIT.md** for who owns what.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
```

## Structure

```
src/
  components/
    ui.tsx              Shared design system: Button, Input, Badge, Modal, Card, Tabs, Avatar...
    layout/              ClientLayout.tsx, ArtisanLayout.tsx — sidebar + mobile nav shells
    chat/                Bargain UI: PriceProposalBubble, PriceProposalInput, GenerateAgreementBanner
    wallet/              FundWalletBanner — shown when the client's balance can't cover the job
    work/                BeforeAfterCompare, ApproveWorkPanel (approve + small dispute link)
    fairquote/           FairQuoteSidebarNote — stub, shown in chat + Contract sidebars
    ArtisanCard.tsx
  pages/
    Landing, Login, SignUpRole, ClientSignUp, ArtisanSignUp, Terms   (public)
    client/              Dashboard, FindArtisan, ArtisanProfile, MyRequests, Messages, Contract,
                         Wallet, Notifications, Profile, Settings, FairQuote (stub), Dispute (stub),
                         JobReview (before/after approve)
    artisan/             Dashboard, Requests, Messages, Wallet, Reviews, Profile, Settings,
                         Contract, JobComplete (after-photo upload)
  context/AppContext.tsx  Auth state — user, role, login/signup/logout, demoLogin for dev
  services/api.ts         Thin fetch wrapper + one object per domain (AuthAPI, ArtisanAPI,
                         RequestAPI, MessageAPI, AgreementAPI, WalletAPI, WorkAPI, DisputeAPI, ReviewAPI)
  types/index.ts          Shared TS types — RequestStatus, Agreement, WorkEvidence, Dispute, etc.
  data/mock.ts             Demo data so every page renders without a backend
  App.tsx                  All routing + role guards (ClientRoute / ArtisanRoute)
```

## The core flow this hackathon is built around

1. Client and artisan chat as normal (`pages/*/Messages.tsx`).
2. Either side taps the ₦ icon to send a **price proposal**
   (`components/chat/PriceProposalInput.tsx`) — this is the bargain.
3. Once both sides have proposed, a **Generate Agreement** banner appears.
   Tapping it is meant to call the backend, which reads the chat thread and
   has an AI draft the agreement terms (`AgreementAPI.generate`) — currently
   a stubbed timeout that routes to the Contract page.
4. Both client and artisan **approve** the agreement on their respective
   Contract pages (`AgreementAPI.approve`).
5. Backend checks the client's wallet balance. If short, the client sees a
   **Fund Wallet** banner (`components/wallet/FundWalletBanner.tsx`) linking
   to the Wallet page, where **Paystack test mode** funding happens
   (`WalletAPI.initializeFunding` / `verifyFunding` — see the `TODO` on the
   "Pay with Paystack" button).
6. Once funded, the artisan gets notified they can start
   (`pages/artisan/Contract.tsx` shows this state).
7. Artisan submits an **after-photo** on completion
   (`pages/artisan/JobComplete.tsx` → `WorkAPI.submitAfterPhoto`).
8. Client reviews before/after on `pages/client/JobReview.tsx`
   (`components/work/BeforeAfterCompare.tsx`) and either **approves**
   (releases funds) or taps the small **"Raise a dispute"** link
   (`pages/client/Dispute.tsx` — captured but reviewed manually by the Pact
   team, not automated this hackathon).

FairQuote (AI-estimated materials pricing) is out of scope for the hackathon
but has a placeholder page and sidebar note so there's a real spot for it —
see `components/fairquote/`.

## What's real vs. stubbed

Everything renders and typechecks (`npm run build` passes). Forms hold local
state and call handler props — every spot that needs a real backend call has
a `// TODO:` comment pointing at the matching `services/api.ts` function.
Swap those in as the backend comes online; the UI shape shouldn't need to
change.
=======
# PACT-PROJECT
PACT is a trust infrastructure for informal work. It helps two people who may not know each other reach a clear agreement, understand whether a quote is reasonable, protect the hirer's payment, verify completion, and build a portable record of successful transactions.
>>>>>>> a285c27104c7812a52690cded9a27c5cbc3f587c
