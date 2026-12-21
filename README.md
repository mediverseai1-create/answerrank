# AnswerRank
Next.js 16 + Supabase + Gemini. Tracks how AI answers mention your brand.

## Setup
1. Create a Supabase project; run `supabase/schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env.local` and fill in the values (never commit it).
3. Stripe: add a webhook endpoint `https://<your-domain>/api/stripe/webhook` for `checkout.session.completed`; put its signing secret in `STRIPE_WEBHOOK_SECRET`.
   Plans activate by matching the payer's email to the account email and the amount ($47 Starter, $57 Growth, $97 Pro).
4. Supabase Auth: set Site URL and add `<domain>/auth/callback` to redirect URLs.

## Hostinger (Node.js Web App, GitHub deploy)
- Node 22+, framework Next.js, package manager npm
- Build: `npm run build` (runs `next build --webpack`) · Start: `npm run start`
- Set every variable from `.env.example` in the Hostinger dashboard.

## Local
`npm install && npm run dev`
