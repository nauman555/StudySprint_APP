import type { BoxCounts } from "@/lib/boxes";

export function cardCountLabel(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}

// The text of the browser's confirm dialog before a deck is deleted.
export function deleteDeckPrompt(name: string, cardCount: number): string {
  const question = `Are you sure you want to delete "${name}"?`;
  if (cardCount === 0) return question;
  return `${question} Its ${cardCountLabel(cardCount)} will be deleted too.`;
}

// Box counts as text, for screen readers.
export function boxCountsLabel(counts: BoxCounts): string {
  return counts.map((count, i) => `Box ${i + 1}: ${cardCountLabel(count)}`).join(", ");
}
