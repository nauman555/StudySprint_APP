import "server-only";
import { connection } from "next/server";
import { countByBox, type BoxCounts } from "@/lib/boxes";
import { getSupabase } from "@/lib/supabase/server";

export type Deck = { id: string; name: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Ids come from the URL or a form, so check the shape before querying.
export function isUuid(id: string): boolean {
  return UUID.test(id);
}

export class DeckNotFoundError extends Error {
  constructor() {
    super("This deck no longer exists");
  }
}

export type DeckSummary = {
  id: string;
  name: string;
  created_at: string;
  cardCount: number;
  boxCounts: BoxCounts;
};

type DeckRow = Pick<DeckSummary, "id" | "name" | "created_at"> & { cards: { box: number }[] };

export async function listDecks(): Promise<DeckSummary[]> {
  await connection(); // always read fresh data at request time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at, cards(box)")
    .order("created_at", { ascending: false })
    .returns<DeckRow[]>();
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data.map(({ cards, ...deck }) => ({
    ...deck,
    cardCount: cards.length,
    boxCounts: countByBox(cards),
  }));
}

// Returns null for an unknown or malformed id, so callers can show a 404.
export async function getDeck(id: string): Promise<Deck | null> {
  await connection(); // always read fresh data at request time
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle<Deck>();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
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
