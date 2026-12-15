# 06: Polished UI

GitHub issue: [#9](https://github.com/nauman555/StudySprint_APP/issues/9) · Parent: [#1](https://github.com/nauman555/StudySprint_APP/issues/1)

**What to build:**

Give StudySprint a calm, focused study look. Today every page uses the default Next.js starter style (Geist, zinc greys, body text set in Arial). This ticket changes look and feel only. Behaviour, the copy in the acceptance criteria of tickets 03–05, and the data model stay the same.

**Design direction**

- **Subject and job:** a learner drilling short question/answer cards, often on a phone. The main job of the UI is to make the card in front of them big and easy to read, and the two answer buttons obvious.
- **The one memorable element:** a big card in the centre of study mode that flips over (3D, 300 ms or less) to show the answer. It is the only animated element and the only element with a shadow. Everything around it stays quiet.
- **Palette:** a warm off-white page with one strong accent. Tokens live in `app/globals.css` and are used through Tailwind's `@theme`.
  - `paper` #F8F6F1: page background (warm off-white).
  - `card` #FFFFFF: the study card and form fields.
  - `ink` #23262D: text, and the "Missed it" outline.
  - `muted` #6A6E76: secondary text.
  - `line` #E3DED3: hairlines and panel edges.
  - `field` #8A857A: input borders (at least 3:1 against card and paper).
  - `accent` #2F45C6: the one accent (deep cobalt) for primary buttons, "Got it", the focus ring and box markers.
  - `danger` #B3261E: error text and Delete links only, never decoration.
- **Type:** one family, Atkinson Hyperlegible Next, loaded with `next/font/google` (no new npm package).
  - Card text is large: about 28 px on a phone and 36 px on a desktop.
  - One type scale (14 / 16 / 20 / 28 / 36 px) and sentence case everywhere.
- **Layout:** one centred column, max about 36rem. Lists are rows divided by hairlines, not a grid of shadowed cards.
  - On a phone, "Missed it" and "Got it" sit side by side at full width, "Got it" on the right.
  - The deck page gets a **box strip** showing how many of the deck's cards are in each of boxes 1–5.
- **Light theme only:** no dark mode for now.
- **Avoid:**
  - Terracotta accents, gradients and all-caps labels.
  - A "→" appended to links and buttons.
  - The same radius and shadow on every element.

**Components**

- New:
  - `lib/boxes.ts` (`countByBox`, test-first).
  - `BoxMeter`: five pips plus "Box N".
  - `BoxStrip`: counts per box on the deck page.
  - `FlipCard`: front and back faces with the flip.
  - `styles.ts`: shared button and input classes.
- Restyled:
  - The layout and global CSS.
  - The home page, `CreateDeckForm` and `DeleteDeckButton`.
  - The deck page, `AddCardForm` and `DeleteCardButton`.
  - The study page and `StudySession`.

**Blocked by:** 05 (#6) Study mode with Leitner boxes (native GitHub dependency)

**Status:** ready-for-agent

- [ ] The app uses Atkinson Hyperlegible Next, loaded with `next/font/google`. No new npm packages, and Geist and Arial are gone.
- [ ] The colours come from the named tokens in `app/globals.css`. No `zinc-*` classes are left in `app/`. The background is warm off-white, and one accent colour is used for primary actions.
- [ ] Study mode shows one big card in the centre. "Show answer" flips it to show the back in 300 ms or less. With `prefers-reduced-motion: reduce`, the back appears without animation.
- [ ] "Got it" (solid accent) and "Missed it" (outlined) are both at least 48 px tall and clearly different. After "Show answer", keyboard focus moves to "Got it".
- [ ] Every button, link and input shows a visible focus ring.
- [ ] Each card's box is shown as "Box N" plus a five-pip marker. Colour is never the only signal.
- [ ] The deck page shows a box strip with the number of cards in each of boxes 1–5. A pure function `countByBox(cards)` builds it, written test-first: an empty deck gives five zeros, it counts boxes 1 and 5 correctly, and it does not change its input.
- [ ] Every page works at 360 px wide with no horizontal scrolling, and a 200-character card front wraps inside the card.
- [ ] Text meets WCAG AA contrast.
- [ ] Every acceptance criterion and message from tickets 03–05 still holds unchanged, for example "Spanish · 12 cards", "Box 1", "You got X of N right" and "Add some cards first". `npm test`, `npm run lint` and `npm run build` pass.
