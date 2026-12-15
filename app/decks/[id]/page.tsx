import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddCardForm from "@/app/components/AddCardForm";
import BoxMeter from "@/app/components/BoxMeter";
import BoxStrip from "@/app/components/BoxStrip";
import DeleteCardButton from "@/app/components/DeleteCardButton";
import { backLink, pageShell, primaryButton, ruledList } from "@/app/components/styles";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={pageShell}>
      <Link href="/" className={backLink}>
        ← All decks
      </Link>
      <Suspense fallback={<p className="mt-8 text-muted">Loading deck…</p>}>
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
      <div className="mt-3 mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="min-w-0 text-4xl leading-tight font-semibold wrap-anywhere">{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className={primaryButton}>
          Study this deck
        </Link>
      </div>
      <BoxStrip cards={cards} />
      <AddCardForm deckId={deck.id} />
      <h2 className="mb-3 text-xl font-semibold">Cards</h2>
      {cards.length === 0 ? (
        <p className="text-muted">No cards yet</p>
      ) : (
        <ul className={ruledList}>
          {cards.map((card) => (
            <li key={card.id} className="flex items-start justify-between gap-4 py-4">
              <div className="min-w-0 wrap-anywhere">
                <p className="font-semibold">{card.front}</p>
                <p className="text-muted">{card.back}</p>
                <p className="mt-2">
                  <BoxMeter box={card.box} />
                </p>
              </div>
              <DeleteCardButton id={card.id} front={card.front} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
