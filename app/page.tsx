import Link from "next/link";
import { Suspense } from "react";
import CreateDeckForm from "@/app/components/CreateDeckForm";
import DeleteDeckButton from "@/app/components/DeleteDeckButton";
import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-semibold">StudySprint</h1>
      <CreateDeckForm />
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
        <li key={deck.id} className="flex items-center justify-between gap-4 px-4 py-3">
          <Link href={`/decks/${deck.id}`} className="hover:underline">
            {deck.name}
            <span className="text-zinc-500"> · {cardCountLabel(deck.cardCount)}</span>
          </Link>
          <DeleteDeckButton id={deck.id} name={deck.name} />
        </li>
      ))}
    </ul>
  );
}
