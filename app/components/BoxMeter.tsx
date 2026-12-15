import { MAX_BOX } from "@/lib/leitner";

// "Box N" plus five pips, filled up to the card's box. The text carries the
// meaning; the pips are a visual extra, hidden from screen readers.
export default function BoxMeter({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className="flex gap-1">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-2 w-3 rounded-sm ${i < box ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
