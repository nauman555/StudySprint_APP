import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StudySession from "@/app/components/StudySession";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderForStudy } from "@/lib/leitner";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <Suspense fallback={<p className="text-zinc-500">Loading cards…</p>}>
        <Study params={params} />
      </Suspense>
    </main>
  );
}

async function Study({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const deckHref = `/decks/${deck.id}`;
  // The order is fixed here, once per page load; a refresh starts a new pass.
  const cards = orderForStudy(await listCards(deck.id)).map(({ id, front, back, box }) => ({
    id,
    front,
    back,
    box,
  }));

  return (
    <>
      <Link href={deckHref} className="text-sm text-zinc-500 hover:underline">
        ← Back to {deck.name}
      </Link>
      <h1 className="mt-4 mb-8 text-3xl font-semibold">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p>
          Add some cards first.{" "}
          <Link href={deckHref} className="underline">
            Back to the deck
          </Link>
        </p>
      ) : (
        <StudySession cards={cards} deckHref={deckHref} />
      )}
    </>
  );
}
