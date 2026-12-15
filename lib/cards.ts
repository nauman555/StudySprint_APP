import "server-only";
import { connection } from "next/server";
import { DeckNotFoundError, isUuid } from "@/lib/decks";
import { nextBox } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase/server";
import type { CardInput } from "@/lib/validation";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

// Postgres error code for a foreign key violation (the deck is gone).
const FOREIGN_KEY_VIOLATION = "23503";

export async function listCards(deckId: string): Promise<Card[]> {
  await connection();
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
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

const MAX_SAVE_ATTEMPTS = 3;

// Moves a card to its next Leitner box, based on the box saved in the database
// (never a box sent by the browser). A card that is gone is ignored.
// The box is only written if it is still the one we read; if another answer
// changed it in between (e.g. a second tab), we read again and retry.
export async function moveCardToNextBox(id: string, correct: boolean): Promise<void> {
  if (!isUuid(id)) return;
  const supabase = getSupabase();
  for (let attempt = 0; attempt < MAX_SAVE_ATTEMPTS; attempt++) {
    const { data: card, error } = await supabase
      .from("cards")
      .select("box")
      .eq("id", id)
      .maybeSingle<{ box: number }>();
    if (error) throw new Error(`Could not load card: ${error.message}`);
    if (!card) return;
    const { data: saved, error: updateError } = await supabase
      .from("cards")
      .update({ box: nextBox(card.box, correct) })
      .eq("id", id)
      .eq("box", card.box)
      .select("id");
    if (updateError) throw new Error(`Could not save card: ${updateError.message}`);
    if (saved.length > 0) return;
  }
  throw new Error("Could not save card: it kept changing, please try again");
}
