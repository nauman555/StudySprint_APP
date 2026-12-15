# 04: Deck page: add, list and delete cards

GitHub issue: [#5](https://github.com/nauman555/StudySprint_APP/issues/5) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

A learner can open a deck and manage its cards.

- A pure card-validation function, written test-first. It trims front and back and returns either clean values or per-field error messages.
- The deck page lists every card with its front, back and "Box N".
- An add-card form backed by a Server Action that validates on the server and shows errors inline. New cards start in box 1.
- Each card has a delete button that asks for confirmation first.
- The page has a link to study the deck.

**Blocked by:** 03 (#4) Create, list and delete decks

**Status:** ready-for-agent

- [ ] An empty or whitespace-only front shows "Front is required". The same for the back shows "Back is required". If both are empty, both messages are shown.
- [ ] A 201-character front shows "Front must be 200 characters or fewer". The same for the back shows "Back must be 200 characters or fewer". Exactly 200 characters is saved.
- [ ] Front and back are trimmed before saving.
- [ ] A new card appears in the list showing "Box 1".
- [ ] Adding a card to a deck that has been deleted shows "This deck no longer exists".
- [ ] Opening a deck with an unknown id shows the 404 page.
- [ ] Deleting a card asks for confirmation. Cancelling changes nothing.
- [ ] Unit tests cover the validation: lengths 0, 200 and 201 for each field, whitespace-only input, trimming and both fields failing at once.

