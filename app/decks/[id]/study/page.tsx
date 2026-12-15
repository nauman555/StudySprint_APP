import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StudySession from "@/app/components/StudySession";
import { backLink, pageShell, panel, primaryButton } from "@/app/components/styles";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderForStudy } from "@/lib/leitner";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={pageShell}>
      <Suspense fallback={<p className="text-muted">Loading cards…</p>}>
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
      <Link href={deckHref} className={backLink}>
        ← {deck.name}
      </Link>
      <h1 className="mt-3 mb-6 text-[28px] leading-tight font-semibold wrap-anywhere">
        Study: {deck.name}
      </h1>
      {cards.length === 0 ? (
        <div className={`${panel} p-8 text-center`}>
          <p className="mb-6 text-xl">Add some cards first</p>
          <Link href={deckHref} className={primaryButton}>
            Back to the deck
          </Link>
        </div>
      ) : (
        <StudySession cards={cards} deckHref={deckHref} />
      )}
    </>
  );
}
