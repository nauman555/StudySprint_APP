import { MAX_BOX } from "@/lib/leitner";

// How many cards sit in each Leitner box: index 0 is box 1, index 4 is box 5.
export type BoxCounts = readonly number[];

export function countByBox(cards: readonly { box: number }[]): number[] {
  const counts: number[] = Array(MAX_BOX).fill(0);
  for (const { box } of cards) counts[box - 1] += 1;
  return counts;
}

// Bar heights (0-100) for a chart of box counts, scaled to the fullest box.
export function barHeights(counts: BoxCounts): number[] {
  const largest = Math.max(1, ...counts);
  return counts.map((count) => (count / largest) * 100);
}
