"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { answerCardAction } from "@/app/decks/[id]/actions";
import BoxMeter from "@/app/components/BoxMeter";
import FlipCard from "@/app/components/FlipCard";
import { panel, primaryButton, secondaryButton } from "@/app/components/styles";
import type { Card } from "@/lib/cards";

export type SessionCard = Omit<Card, "created_at">;

// One pass through the cards in the given order. Progress lives only here.
export default function StudySession({
  cards: initialCards,
  deckHref,
}: {
  cards: SessionCard[];
  deckHref: string;
}) {
  // Copied once so the order stays fixed even if the server re-renders the page.
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [saveError, setSaveError] = useState(false);
  const [saving, startSaving] = useTransition();
  const gotItRef = useRef<HTMLButtonElement>(null);
  const showAnswerRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLAnchorElement>(null);

  // Keep keyboard focus on the next thing to press. Nothing is focused on the
  // first card, so the page doesn't jump on load.
  useEffect(() => {
    if (revealed) gotItRef.current?.focus();
    else if (index > 0) (showAnswerRef.current ?? backRef.current)?.focus();
  }, [revealed, index]);

  if (index >= cards.length) {
    return (
      <div className={`${panel} p-8 text-center`}>
        <p className="mb-6 text-[28px] leading-snug font-semibold">
          You got {correctCount} of {cards.length} right
        </p>
        <Link ref={backRef} href={deckHref} className={primaryButton}>
          Back to the deck
        </Link>
      </div>
    );
  }

  const card = cards[index];

  function answer(correct: boolean) {
    setSaveError(false);
    startSaving(async () => {
      try {
        await answerCardAction(card.id, correct); // saved before the next card shows
      } catch {
        setSaveError(true);
        return;
      }
      if (correct) setCorrectCount((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="space-y-5">
      <p className="text-center text-sm text-muted">
        Card {index + 1} of {cards.length}
      </p>
      <FlipCard
        key={card.id}
        front={card.front}
        back={card.back}
        flipped={revealed}
        header={<BoxMeter box={card.box} />}
      />
      {!revealed ? (
        <button
          ref={showAnswerRef}
          type="button"
          onClick={() => setRevealed(true)}
          className={`${primaryButton} w-full`}
        >
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={secondaryButton}
          >
            Missed it
          </button>
          <button
            ref={gotItRef}
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={primaryButton}
          >
            Got it
          </button>
        </div>
      )}
      {saveError && (
        <p role="alert" className="text-center text-sm text-danger">
          Could not save your answer. Please try again.
        </p>
      )}
    </div>
  );
}
