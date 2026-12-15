import "server-only";
import { connection } from "next/server";
import { getSupabase } from "@/lib/supabase/server";

export type DeckSummary = {
  id: string;
  name: string;
  created_at: string;
  cardCount: number;
};

type DeckRow = Omit<DeckSummary, "cardCount"> & { cards: { count: number }[] };

export async function listDecks(): Promise<DeckSummary[]> {
  await connection(); // always read fresh data at request time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false })
    .returns<DeckRow[]>();
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data.map(({ cards, ...deck }) => ({
    ...deck,
    cardCount: cards[0]?.count ?? 0,
  }));
}

export async function createDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

// Cards are removed by the database (on delete cascade).
export async function deleteDeck(id: string): Promise<void> {
  const { error } = await getSupabase().from("decks").delete().eq("id", id);
  if (error) throw new Error(`Could not delete deck: ${error.message}`);
}
