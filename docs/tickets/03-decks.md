# 03: Create, list and delete decks

GitHub issue: [#4](https://github.com/nauman555/StudySprint_APP/issues/4) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

A learner can create, see and delete decks on the home page.

- A pure deck-validation function, written test-first. It trims the name and returns either the clean value or per-field error messages.
- A create-deck form backed by a Server Action that validates on the server and shows errors inline next to the form.
- The deck list shows each deck's name and card count and links to its deck page.
- Each deck has a delete button that asks for confirmation first. Deleting a deck also deletes its cards.

**Blocked by:** 01 (#2) Scaffold app and show the deck list from Supabase

**Status:** ready-for-agent

- [ ] An empty or whitespace-only name shows "Deck name is required" and creates nothing.
- [ ] A 101-character name shows "Deck name must be 100 characters or fewer". A name of exactly 100 characters is saved.
- [ ] "  Spanish  " is saved as "Spanish".
- [ ] Two decks can have the same name.
- [ ] The list shows each deck with its card count, e.g. "Spanish · 12 cards".
- [ ] Deleting asks for confirmation. Cancelling changes nothing. Confirming removes the deck and its cards.
- [ ] Unit tests cover the validation: lengths 0, 100 and 101, whitespace-only input and trimming.

