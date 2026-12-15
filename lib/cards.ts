import "server-only";
import { connection } from "next/server";
import { DeckNotFoundError, isUuid } from "@/lib/decks";
import { getSupabase } from "@/lib/supabase/server";
import type { CardInput } from "@/lib/validation";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
};

// Postgres error code for a foreign key violation (the deck is gone).
const FOREIGN_KEY_VIOLATION = "23503";

export async function listCards(deckId: string): Promise<Card[]> {
  await connection();
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .returns<Card[]>();
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data;
}

// New cards start in box 1 (the column default).
export async function createCard(deckId: string, card: CardInput): Promise<void> {
  if (!isUuid(deckId)) throw new DeckNotFoundError();
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error?.code === FOREIGN_KEY_VIOLATION) throw new DeckNotFoundError();
  if (error) throw new Error(`Could not create card: ${error.message}`);
}

export async function deleteCard(id: string): Promise<void> {
  if (!isUuid(id)) return;
  const { error } = await getSupabase().from("cards").delete().eq("id", id);
  if (error) throw new Error(`Could not delete card: ${error.message}`);
}
