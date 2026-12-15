import { Suspense } from "react";
import { listDecks } from "@/lib/decks";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-semibold">StudySprint</h1>
      <h2 className="mb-4 text-xl font-medium">Decks</h2>
      <Suspense fallback={<p className="text-zinc-500">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}

async function DeckList() {
  const decks = await listDecks();
  if (decks.length === 0) {
    return <p className="text-zinc-500">No decks yet</p>;
  }
  return (
    <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {decks.map((deck) => (
        <li key={deck.id} className="px-4 py-3">
          {deck.name}
        </li>
      ))}
    </ul>
  );
}
