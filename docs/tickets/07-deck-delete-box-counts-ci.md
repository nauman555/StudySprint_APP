# 07: Clearer deck delete, box counts per deck, tests in CI

GitHub issue: [#10](https://github.com/nauman555/StudySprint_APP/issues/10) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

Three small improvements, then a code review of the branch with fixes.

- **Delete a deck, with an "Are you sure?" step.** The home page already has a Delete button per deck that uses the browser's confirm dialog (as the PRD requires). Reword the dialog so it asks plainly and says what will be lost: *Are you sure you want to delete "Spanish"? Its 12 cards will be deleted too.*
- **Show how many cards are in each box, for each deck.** The deck page already has a "Cards per box" strip. Show the same counts on the home page, next to each deck, as a small five-bar meter.
  - `listDecks` returns each deck's box counts, built with the existing `countByBox`. The card count comes from the same data.
  - Screen readers hear the counts as text, e.g. "Box 1: 3 cards, Box 2: 0 cards, …".
- **Run the tests in CI.** Add a GitHub Action that runs `npm test` on every push to any branch: Ubuntu, Node 24, `npm ci`, with the npm cache. The tests don't use Supabase, so no secrets are needed.
- **Review.** Run `/mattpocock-skills:code-review` on the branch and fix what it finds: bugs, CLAUDE.md breaches and spec gaps. List judgement calls for the user to decide.

**Blocked by:** 06 (#9) Polished UI (native GitHub dependency)

**Status:** ready-for-agent

- [ ] Clicking Delete on a deck asks "Are you sure you want to delete "<name>"? Its N cards will be deleted too." ("1 card" for one card; a deck with no cards gets only the question). Cancelling changes nothing. Confirming deletes the deck and its cards.
- [ ] Each deck on the home page shows a five-bar meter of its cards per box, which also works with no cards (five empty bars). "Spanish · 12 cards" is unchanged.
- [ ] The box counts are announced as text to screen readers; colour is never the only signal.
- [ ] The home page still works at 360 px wide with no horizontal scrolling.
- [ ] `.github/workflows/test.yml` runs `npm ci` and `npm test` on every push, and the run passes on GitHub.
- [ ] The code review has been run on the branch, its bugs and standard breaches are fixed, and its judgement calls are listed for the user.
- [ ] `npm test`, `npm run lint` and `npm run build` pass. No new npm packages.
