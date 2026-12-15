# StudySprint_APP

A small flashcard app using Leitner boxes: PRD, tickets, tests, GitHub, Vercel and Supabase.
Tools: Node JS , NEXT JS.

**Live app:** https://studysprintapp.vercel.app

## Deployment

The app is deployed on Vercel (project `studysprintapp`, team FDE_NA), linked to this GitHub repo.

- Every push to `main` redeploys production automatically. Other branches get preview deployments.
- For deployments, `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel → Settings → Environment
  Variables (Production and Preview), never in the repo. After changing them, redeploy.
- `vercel.json` pins the framework preset to Next.js.

## Setup

1. `npm install`
2. In your Supabase project, open the SQL editor and run each file in `supabase/migrations/`
   in order (`0001_init.sql` first).
   `0001` creates the `decks` and `cards` tables with Row Level Security on and no policies,
   so only the server can reach the data.
3. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY`
   (Supabase → Project Settings → API keys). Never commit `.env.local`.
4. `npm run dev` and open http://localhost:3000.

## Commands

`npm run dev` · `npm test` · `npm run lint` · `npm run build` · `npm run typecheck`

## Security note

`SUPABASE_SECRET_KEY` is used only in server code (`lib/supabase/server.ts` imports
`server-only`, so a client component importing it fails the build).
The app has no login: it is one shared space, so anyone with the URL can create and delete
decks and cards, and study (which changes card boxes). This is accepted for the MVP.
