# Hackathon day — who owns what

Three streams that touch almost no shared files, so merges stay painless.
Shared files (`components/ui.tsx`, `context/AppContext.tsx`, `services/api.ts`,
`types/index.ts`) are already extended with what each stream needs — try not
to add to them mid-day without a quick heads up in the group chat.

## Dev A — Public pages + Auth
**This is the first thing judges see, so it's worth the most polish time.**

- `pages/Landing.tsx`
- `pages/Login.tsx`, `pages/SignUpRole.tsx`, `pages/ClientSignUp.tsx`, `pages/ArtisanSignUp.tsx`
- `pages/Terms.tsx`
- Wire real signup/login calls through `context/AppContext.tsx` (`login`,
  `signupClient`, `signupArtisan` are already there — they silently fall
  back to demo users if the backend isn't reachable, so this is safe to
  build against before the backend is up).

## Dev B — Discovery, dashboard, jobs, account
- `pages/client/Dashboard.tsx`, `pages/artisan/Dashboard.tsx` (decide early
  whether either goes fully live or stays data-driven off mock/demo state —
  either is fine for a one-day build, just be consistent)
- `pages/client/FindArtisan.tsx`, `pages/client/ArtisanProfile.tsx`
- `pages/client/MyRequests.tsx`, `pages/artisan/Requests.tsx`
- `pages/client/Notifications.tsx`
- `pages/client/Profile.tsx` / `Settings.tsx`, `pages/artisan/Profile.tsx` / `Settings.tsx` / `Reviews.tsx`
- `components/ArtisanCard.tsx`

## Dev C — Chat, bargain, agreement, wallet, job completion
The core loop: **bargain in chat → AI drafts agreement → both approve →
wallet check → fund → artisan starts → after-photo → client approves/disputes.**

- `pages/client/Messages.tsx`, `pages/artisan/Messages.tsx` — price
  proposals are wired to `components/chat/PriceProposalInput.tsx`, and the
  "Generate Agreement" banner appears once both sides have a proposal in
  the thread (see the `TODO`s — swap the demo condition for a real
  "latest proposal from each side matches" check once
  `MessageAPI.proposePrice` returns real data)
- `pages/client/Contract.tsx`, `pages/artisan/Contract.tsx` — approve
  flow + the wallet-shortfall banner (`components/wallet/FundWalletBanner.tsx`)
- `pages/client/Wallet.tsx` — this is where Paystack **test mode** goes;
  see the `TODO` next to the "Pay with Paystack" button and
  `services/api.ts` → `WalletAPI.initializeFunding` / `verifyFunding`
- `pages/artisan/Wallet.tsx` — payout/withdrawal side
- `pages/client/JobReview.tsx` (before/after compare + approve/dispute)
  and `pages/artisan/JobComplete.tsx` (after-photo upload)
- `components/chat/`, `components/wallet/`, `components/work/`

## Not being built this hackathon — stub only
Both of these need to *exist* (a page or a button) but not actually work:

- **FairQuote**: `pages/client/FairQuote.tsx` (linked from the chat header)
  + `components/fairquote/FairQuoteSidebarNote.tsx` (shown in the chat
    sidebar and on the Contract page, next to the materials-cost line item)
- **Dispute**: `pages/client/Dispute.tsx`, linked as a small text link under
  the Approve button on `JobReview.tsx` — not a competing button. Explain
  in the demo that the Pact team reviews disputes manually
  (`services/api.ts` → `DisputeAPI` is scaffolded for later).

## Quick start
```bash
npm install
cp .env.example .env   # fill in VITE_API_URL once the backend is up
npm run dev
```

Demo login: use `demoLogin('client')` / `demoLogin('artisan')` from
`context/AppContext.tsx` if you want to skip real auth while building UI.
