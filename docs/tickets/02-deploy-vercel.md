# 02: Deploy to Vercel with automatic redeploys

GitHub issue: [#3](https://github.com/nauman555/StudySprint_APP/issues/3) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

StudySprint is live on Vercel. From now on, every push to `main` redeploys it automatically, so later tickets ship without extra deploy work.

- A Vercel project linked to the GitHub repo, with the Supabase environment variables set for Production and Preview.
- The deployed home page reads from the same Supabase database as local development.

**Blocked by:** 01 (#2) Scaffold app and show the deck list from Supabase

**Status:** ready-for-agent

- [ ] The production URL loads the home page and shows the decks from Supabase (or "No decks yet").
- [ ] Pushing a commit to `main` triggers a new production deployment with no manual step.
- [ ] Secrets are set only in Vercel's environment settings, never in the repo.
- [ ] The README contains the production URL.

