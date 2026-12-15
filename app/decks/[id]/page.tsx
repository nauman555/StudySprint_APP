import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddCardForm from "@/app/components/AddCardForm";
import DeleteCardButton from "@/app/components/DeleteCardButton";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="mt-8 text-zinc-500">Loading deck…</p>}>
        <DeckDetails params={params} />
      </Suspense>
    </main>
  );
}

async function DeckDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <div className="mt-4 mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="rounded-md border border-zinc-300 px-4 py-2 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Study this deck
        </Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <h2 className="mb-4 text-xl font-medium">Cards</h2>
      {cards.length === 0 ? (
        <p className="text-zinc-500">No cards yet</p>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {cards.map((card) => (
            <li key={card.id} className="flex items-start justify-between gap-4 px-4 py-3">
              <div className="min-w-0 break-words">
                <p className="font-medium">{card.front}</p>
                <p className="text-zinc-600 dark:text-zinc-400">{card.back}</p>
                <p className="mt-1 text-xs text-zinc-500">Box {card.box}</p>
              </div>
              <DeleteCardButton id={card.id} front={card.front} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
