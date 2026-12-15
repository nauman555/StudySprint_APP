# 05: Study mode with Leitner boxes

GitHub issue: [#6](https://github.com/nauman555/StudySprint_APP/issues/6) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

A learner can study a deck using Leitner boxes.

- A pure Leitner module, written test-first:
  - `nextBox(box, correct)` returns `min(box + 1, 5)` when correct and `1` when missed.
  - `orderForStudy(cards)` sorts by box ascending, breaks ties by created_at ascending, and does not change its input.
- The study page runs one pass through every card in that order. The order is fixed when the session starts.
- Each card shows its front and "Box N". "Show answer" reveals the back plus "Got it" / "Missed it". Each answer calls a Server Action that saves the new box before the next card is shown.
- Session progress lives only in the browser. A missed card is not repeated within the session.
- The README notes that the app is a shared space with no login, so anyone with the URL can create and delete decks.

**Blocked by:** 04 (#5) Deck page: add, list and delete cards

**Status:** ready-for-agent

- [ ] With cards A (box 3), B (box 1, older), C (box 1, newer) and D (box 2), the session shows B, C, D, A.
- [ ] Only the front is shown until "Show answer" is clicked.
- [ ] "Got it" on a box-2 card saves it as box 3. "Got it" on a box-5 card leaves it in box 5.
- [ ] "Missed it" on a box-4 card saves it as box 1.
- [ ] Leaving mid-session keeps the boxes already answered. Refreshing starts a new pass based on the saved boxes.
- [ ] After the last card, the page shows "You got X of N right" and a link back to the deck.
- [ ] Studying a deck with no cards shows "Add some cards first" and a link back to the deck.
- [ ] Unit tests cover `nextBox` for every box 1–5, both correct and missed, and `orderForStudy` for box ordering, the tie-break, empty input and not changing its input.

