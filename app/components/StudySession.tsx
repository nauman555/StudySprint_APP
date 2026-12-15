"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCardAction } from "@/app/decks/[id]/actions";
import type { Card } from "@/lib/cards";

export type SessionCard = Omit<Card, "created_at">;

const buttonClass = "rounded-md px-4 py-2 disabled:opacity-50";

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

  if (index >= cards.length) {
    return (
      <div className="space-y-4">
        <p className="text-xl">
          You got {correctCount} of {cards.length} right
        </p>
        <Link href={deckHref} className="underline">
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
    <div className="space-y-4">
      <p className="text-sm text-zinc-500">
        Card {index + 1} of {cards.length} · Box {card.box}
      </p>
      <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="text-2xl break-words">{card.front}</p>
        {revealed && (
          <p className="mt-4 border-t border-zinc-200 pt-4 text-xl break-words text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            {card.back}
          </p>
        )}
      </div>
      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${buttonClass} bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900`}
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${buttonClass} bg-green-700 text-white`}
          >
            Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${buttonClass} bg-red-700 text-white`}
          >
            Missed it
          </button>
        </div>
      )}
      {saveError && (
        <p role="alert" className="text-sm text-red-600">
          Could not save your answer. Please try again.
        </p>
      )}
    </div>
  );
}
