import type { ReactNode } from "react";
import { panel } from "@/app/components/styles";

// The only element with a shadow.
const face = `flip-card-face ${panel} flex min-h-64 flex-col p-6 shadow-[0_10px_30px_-12px_rgb(35_38_45/0.35)] sm:min-h-80 sm:p-8`;

const cardText = "m-auto max-w-full text-center text-[28px] leading-snug wrap-anywhere sm:text-4xl";

// The big study card. Flips (unless reduced motion is on) to show the back.
export default function FlipCard({
  front,
  back,
  flipped,
  header,
}: {
  front: string;
  back: string;
  flipped: boolean;
  header: ReactNode;
}) {
  return (
    <div className="flip-card">
      <div className="flip-card-inner" data-flipped={flipped}>
        <div className={face} aria-hidden={flipped}>
          {header}
          <p className={cardText}>{front}</p>
        </div>
        <div className={`${face} flip-card-back`} aria-hidden={!flipped}>
          {header}
          <p className="mt-4 text-center text-base text-muted wrap-anywhere">{front}</p>
          {/* Rendered only once flipped, so the answer can't be read early. */}
          <p className={cardText}>{flipped ? back : ""}</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {flipped ? `Answer: ${back}` : ""}
      </p>
    </div>
  );
}
