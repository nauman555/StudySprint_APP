import { countByBox } from "@/lib/boxes";
import { MAX_BOX } from "@/lib/leitner";

// How many of the deck's cards sit in each Leitner box.
export default function BoxStrip({ cards }: { cards: { box: number }[] }) {
  const counts = countByBox(cards);
  const largest = Math.max(1, ...counts);
  return (
    <section aria-labelledby="box-strip-title" className="mb-10">
      <h2 id="box-strip-title" className="mb-3 text-sm font-semibold text-muted">
        Cards per box
      </h2>
      <ol
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${MAX_BOX}, minmax(0, 1fr))` }}
      >
        {counts.map((count, i) => (
          <li key={i} className="flex flex-col items-center gap-1">
            <div className="flex h-16 w-full items-end rounded-md bg-card ring-1 ring-line">
              <div
                aria-hidden="true"
                className="w-full rounded-md bg-accent"
                style={{ height: `${(count / largest) * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold">
              <span className="sr-only">Box {i + 1}: </span>
              {count}
            </span>
            <span aria-hidden="true" className="text-sm text-muted">
              Box {i + 1}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
