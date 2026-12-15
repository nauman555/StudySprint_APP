// The Leitner study rules. Pure: no I/O.

export const MAX_BOX = 5;

// Got it: up one box (capped at 5). Missed it: back to box 1.
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : 1;
}

export type StudyCard = { box: number; created_at: string };

// Lowest box first; within a box, oldest first. Returns a new array.
export function orderForStudy<T extends StudyCard>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
