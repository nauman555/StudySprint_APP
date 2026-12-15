import { MAX_BOX } from "@/lib/leitner";

// How many cards sit in each Leitner box: index 0 is box 1, index 4 is box 5.
export function countByBox(cards: readonly { box: number }[]): number[] {
  const counts: number[] = Array(MAX_BOX).fill(0);
  for (const { box } of cards) counts[box - 1] += 1;
  return counts;
}
