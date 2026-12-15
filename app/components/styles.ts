// Shared class strings so every form and button looks the same.

const button =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-5 font-semibold disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButton = `${button} bg-accent text-white hover:bg-accent/90`;

export const secondaryButton = `${button} border-2 border-ink bg-card text-ink hover:bg-paper`;

export const textInput =
  "w-full min-h-12 rounded-lg border border-field bg-card px-3 text-base text-ink placeholder:text-muted aria-[invalid=true]:border-danger";

export const fieldLabel = "mb-1 block text-sm font-semibold";

export const fieldError = "mt-1 text-sm text-danger";

export const dangerLink =
  "min-h-11 rounded px-1 text-sm text-danger underline-offset-4 hover:underline";

export const quietLink = "rounded text-muted underline-offset-4 hover:text-ink hover:underline";

export const backLink = `${quietLink} text-sm`;

export const pageShell = "mx-auto w-full max-w-xl px-5 py-8 sm:py-12";

// A white panel with a hairline edge (no shadow: only the study card has one).
export const panel = "rounded-2xl bg-card ring-1 ring-line";

// Lists of decks and cards: rows divided by hairlines.
export const ruledList = "divide-y divide-line border-y border-line";
