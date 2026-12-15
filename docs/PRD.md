# StudySprint MVP: PRD

Published as GitHub issue [#1](https://github.com/nauman555/StudySprint_APP/issues/1). Keep the two in sync.

## Problem Statement

A learner wants to memorize a set of facts (vocabulary, definitions, exam questions) but has no simple place to write them down as question/answer pairs and drill them. Re-reading notes is passive, and drilling every card equally wastes time on cards they already know while the hard ones get too little practice.

## Solution

StudySprint is a tiny web flashcard app. The learner creates a **deck**, adds **cards** to it (front = question, back = answer), and **studies** the deck. Study mode uses **Leitner boxes**: every card sits in a box from 1 to 5. Answering a card correctly moves it up one box (max 5); missing it sends it back to box 1. Cards in lower boxes are shown first, so the cards the learner struggles with get the most attention.

There is no login: everyone using the app shares one space of decks.

## User Stories

**Decks**

1. As a learner, I want to see a list of all decks on the home page, so that I can pick what to study.
2. As a learner, I want to see how many cards each deck has, so that I know how big it is before I open it.
3. As a learner, I want to create a deck by entering a name, so that I can group related cards.
4. As a learner, I want leading and trailing spaces in a deck name removed, so that names stay tidy.
5. As a learner, I want to be told when I submit an empty deck name, so that I don't create a nameless deck.
6. As a learner, I want to be told when a deck name is longer than 100 characters, so that names stay readable.
7. As a learner, I want validation errors shown next to the form, so that I can fix my input without losing my place.
8. As a learner, I want to be allowed to create two decks with the same name, so that I am not blocked by an arbitrary rule.
9. As a learner, I want to delete a deck, so that I can remove decks I no longer need.
10. As a learner, I want to confirm before a deck is deleted, so that I don't lose it by a misclick.
11. As a learner, I want a deck's cards to be deleted along with the deck, so that no orphan cards are left behind.
12. As a learner, I want to open a deck from the list, so that I can see and manage its cards.

**Cards**

13. As a learner, I want to see every card in a deck with its front, back and current box, so that I can review its contents and my progress.
14. As a learner, I want to add a card with a front and a back, so that I can build up the deck.
15. As a learner, I want a new card to start in box 1, so that it is studied early.
16. As a learner, I want to be told when the front or back is empty (including whitespace only), so that I don't create half-finished cards.
17. As a learner, I want to be told when the front or back is longer than 200 characters, so that cards stay short and focused.
18. As a learner, I want to delete a card, with confirmation, so that I can remove mistakes.
19. As a learner, I want a friendly error if I try to add a card to a deck that no longer exists, so that I understand what happened.
20. As a learner, I want to see a "not found" page when I open a deck that does not exist, so that I'm not shown a broken page.

**Studying**

21. As a learner, I want to start studying a deck from its page, so that I can drill it.
22. As a learner, I want cards in lower boxes shown first, so that I practise what I know least.
23. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
24. As a learner, I want to see only the front first, so that I can try to recall the answer.
25. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
26. As a learner, I want to mark a card "Got it" or "Missed it", so that I can grade myself honestly without typing.
27. As a learner, I want "Got it" to move the card up one box, never beyond box 5, so that well-known cards come up later.
28. As a learner, I want "Missed it" to send the card back to box 1, so that it comes up first next time.
29. As a learner, I want my answer saved immediately, so that my progress survives if I leave mid-session.
30. As a learner, I want to see which box the current card is in, so that I understand where it stands.
31. As a learner, I want each card shown once per session, so that a session has a clear end.
32. As a learner, I want a summary at the end showing how many cards I got right out of the total, so that I can see how I did.
33. As a learner, I want a way back to the deck from the summary, so that I can add cards or study again.
34. As a learner, I want to be told to add cards first when I study an empty deck, with a link back, so that I'm not shown an empty session.
35. As a learner, I want refreshing the study page to restart the pass while keeping saved boxes, so that nothing I answered is lost.

## Leitner Rules

1. Every card is in exactly one box, numbered 1 to 5. A new card starts in box 1.
2. **Got it**: the card moves up one box: 1→2, 2→3, 3→4, 4→5. A card in box 5 stays in box 5.
3. **Missed it**: the card goes back to box 1 from any box. A card in box 1 stays in box 1.
4. **Order**: a study session shows every card in the deck exactly once, sorted by box ascending (box 1 first). Cards in the same box are shown oldest first (by created_at).
5. The order is fixed when the session starts. Answering a card changes its saved box but does not reorder the rest of the current session.
6. There are no due dates: every card is shown in every session, whatever its box.

## Acceptance Criteria

**Validation** (the server checks these, and the messages appear next to the form):

- Creating a deck with an empty or whitespace-only name shows "Deck name is required" and creates nothing.
- Creating a deck with a 101-character name shows "Deck name must be 100 characters or fewer". A name of exactly 100 characters is saved.
- Creating a deck named "  Spanish  " saves it as "Spanish".
- Two decks can have the same name.
- Saving a card with an empty or whitespace-only front shows "Front is required". The same for the back shows "Back is required". If both are empty, both messages are shown.
- Saving a card with a 201-character front shows "Front must be 200 characters or fewer". The same for the back shows "Back must be 200 characters or fewer". Exactly 200 characters is saved.
- Front and back are trimmed before saving.
- Adding a card to a deck that has been deleted shows "This deck no longer exists".

**Decks and cards**

- The home page lists every deck with its card count, e.g. "Spanish · 12 cards".
- A new card appears in the deck's list showing "Box 1".
- Deleting a deck or card first asks for confirmation. Cancelling changes nothing.
- Deleting a deck also deletes all its cards.
- Opening a deck with an unknown id shows the 404 page.

**Study**

- With cards A (box 3), B (box 1, older), C (box 1, newer) and D (box 2), the session shows B, C, D, A.
- Only the front is shown until "Show answer" is clicked. Then the back and the "Got it" / "Missed it" buttons appear.
- The current card's box is shown as "Box N".
- "Got it" on a box-2 card saves it as box 3. "Got it" on a box-5 card leaves it in box 5.
- "Missed it" on a box-4 card saves it as box 1.
- The new box is saved before the next card is shown. Leaving mid-session keeps the boxes already answered.
- After the last card, a summary shows "You got X of N right" and a link back to the deck.
- Studying a deck with no cards shows "Add some cards first" and a link back to the deck.
- Refreshing the study page starts a new pass in the order given by the saved boxes.

**Automated tests** (`npm test` passes):

- `nextBox` gives the right result for every box 1–5, for both Got it and Missed it.
- `orderForStudy` sorts by box, breaks ties by created_at, returns an empty list for no cards, and does not change its input.
- The validation functions return exactly the messages above at the boundary lengths 0, 100/101 and 200/201, and for whitespace-only input.

## Implementation Decisions

- **Stack**: Next.js App Router (TypeScript), Tailwind (no component library), Supabase Postgres, Vitest, deployed on Vercel.
- **No authentication / no ownership**: a single shared space; no user or owner columns.
- **Schema**:
  - `decks`: id, name (required, max 100 chars after trimming), created_at.
  - `cards`: id, deck_id (FK to decks, on delete cascade), front, back (each required, max 200 chars after trimming), box (integer, default 1, check constraint 1–5), created_at.
  - No review-history or session tables.
  - Schema lives as a SQL migration in the repo and is applied manually through the Supabase SQL editor.
- **Security**: Row Level Security is enabled on both tables with **no public policies**, so the browser cannot reach the database directly. All data access goes through Server Components and Server Actions using a server-only Supabase client authenticated with `SUPABASE_SECRET_KEY` from `process.env`. That key is never imported into client components.
- **Pages**:
  - Home: deck list with card counts, create-deck form, delete per deck.
  - Deck page: card list (front, back, box), add-card form, delete per card, link to study. Unknown deck id → `notFound()`.
  - Study page: one-pass study session.
- **No editing** of decks or cards; create and delete only. Deletes use the browser's built-in confirm dialog.
- **Leitner module** (pure, no I/O): the single home of the study rules.
  - `nextBox(box, correct)` → `min(box + 1, 5)` when correct, `1` when not.
  - `orderForStudy(cards)` → cards sorted by box ascending, ties broken by created_at ascending; does not mutate its input.
- **Validation module** (pure, no I/O): `validateDeckInput` and `validateCardInput` trim input and return either cleaned values or per-field error messages. Every Server Action that writes calls it before touching the database.
- **Study session state** (current index, revealed flag, correct count) lives only in the client. Each answer calls a Server Action that computes the new box with `nextBox` and persists it. A missed card is not repeated within the session. A refresh restarts the pass with boxes as saved.
- **No due dates or spaced scheduling**: Leitner boxes control order only.
- **Error display**: Server Actions return field errors, which are shown inline next to the form. A foreign-key failure on card insert becomes a friendly message.
- No pagination, no seed data, no reset-progress feature.

## Testing Decisions

- Good tests check external behaviour through a module's public interface (inputs → outputs), not implementation details. They should survive refactors of the internals.
- **Seams (both pure TypeScript, unit-tested with Vitest)**:
  1. **Leitner module**: `nextBox` for every box when correct and when missed, including the cap at 5 and staying at 1 when box 1 is missed. `orderForStudy`: box ordering, created_at tie-break, empty input, input not mutated.
  2. **Validation module**: trimming, required fields (empty and whitespace only), boundary lengths (exactly 100/200 is valid, 101/201 is invalid) for deck name and card front/back, and the per-field error shape.
- Tests are written first (TDD). Tests are never deleted or weakened to make them pass.
- **Not tested automatically**: Server Actions, the Supabase data layer and pages are kept thin and verified by hand against a real Supabase project. No DB or integration tests.
- **Prior art**: none yet; this is a greenfield repo.

## Out of Scope

- Login, accounts, per-user or private decks.
- Editing decks or cards.
- Due dates, spaced-repetition scheduling, review history and statistics over time.
- Typed answers or answer matching; any AI features or paid APIs.
- Repeating missed cards within a session; a reset-progress button.
- Import/export, seed data, search, pagination, images or rich text on cards.
- DB/integration and end-to-end tests.

## Further Notes

- This is a 2-hour assignment: keep files under about 200 lines and prefer simple, readable code.
- Any new npm package (beyond the Next.js/Tailwind/Supabase/Vitest baseline) needs approval first.
- Because the app is shared and unauthenticated, anyone with the URL can create and delete decks. That is accepted for the MVP and should be stated in the README.
