# 01: Scaffold app and show the deck list from Supabase

GitHub issue: [#2](https://github.com/nauman555/StudySprint_APP/issues/2) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

The skeleton of StudySprint, working end to end. Opening the home page reads decks from Supabase and lists them. While there are none, it shows "No decks yet".

- Next.js (App Router, TypeScript) with Tailwind and Vitest. `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work.
- A SQL migration in the repo creates `decks(id, name, created_at)` and `cards(id, deck_id → decks on delete cascade, front, back, box int default 1 check 1–5, created_at)`. Row Level Security is enabled on both tables with no public policies. The migration is applied by hand in the Supabase SQL editor.
- A server-only Supabase client is configured from `process.env` and uses `SUPABASE_SECRET_KEY`. Importing it into a client component must fail the build.
- A `.env.example` lists the required variable names with no values.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] With an empty database, the home page shows "No decks yet".
- [ ] A deck inserted by hand in Supabase appears on the home page after a reload.
- [ ] The browser never receives `SUPABASE_SECRET_KEY` (it is not referenced from any client component).
- [ ] The migration creates both tables with the constraints above, and RLS is on with no policies.
- [ ] `npm test` runs (with at least one passing test), and `npm run lint` and `npm run build` pass.
- [ ] No `.env` file is committed.

