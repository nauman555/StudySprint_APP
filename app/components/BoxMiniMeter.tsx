import { barHeights, type BoxCounts } from "@/lib/boxes";
import { boxCountsLabel } from "@/lib/format";

// A small five-bar meter of how many cards sit in each box, for a deck row.
// The bars are visual only; screen readers get the counts as text.
export default function BoxMiniMeter({ counts }: { counts: BoxCounts }) {
  return (
    <span className="inline-flex items-end gap-0.5">
      <span aria-hidden="true" className="flex h-5 items-end gap-0.5">
        {barHeights(counts).map((height, i) => (
          <span key={i} className="flex h-full w-2 items-end rounded-sm bg-line">
            <span
              className="w-full rounded-sm bg-accent"
              style={{ height: `${height}%` }}
            />
          </span>
        ))}
      </span>
      <span className="sr-only">{boxCountsLabel(counts)}</span>
    </span>
  );
}
