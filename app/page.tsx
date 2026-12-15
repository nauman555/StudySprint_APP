import Link from "next/link";
import { Suspense } from "react";
import BoxMiniMeter from "@/app/components/BoxMiniMeter";
import CreateDeckForm from "@/app/components/CreateDeckForm";
import DeleteDeckButton from "@/app/components/DeleteDeckButton";
import { pageShell, ruledList } from "@/app/components/styles";
import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";

export default function Home() {
  return (
    <main className={pageShell}>
      <h1 className="mb-2 text-4xl font-semibold">StudySprint</h1>
      <p className="mb-8 text-muted">Flashcards that bring back the ones you miss.</p>
      <CreateDeckForm />
      <h2 className="mb-3 text-xl font-semibold">Decks</h2>
      <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}

async function DeckList() {
  const decks = await listDecks();
  if (decks.length === 0) {
    return <p className="text-muted">No decks yet</p>;
  }
  return (
    <ul className={ruledList}>
      {decks.map((deck) => (
        <li key={deck.id} className="flex items-center justify-between gap-4 py-2">
          <Link
            href={`/decks/${deck.id}`}
            className="min-w-0 flex-1 rounded py-2 wrap-anywhere underline-offset-4 hover:underline"
          >
            {deck.name}
            <span className="text-muted"> · {cardCountLabel(deck.cardCount)}</span>
          </Link>
          <BoxMiniMeter counts={deck.boxCounts} />
          <DeleteDeckButton id={deck.id} name={deck.name} cardCount={deck.cardCount} />
        </li>
      ))}
    </ul>
  );
}
