"use server";

import { refresh } from "next/cache";
import { createCard, deleteCard, moveCardToNextBox } from "@/lib/cards";
import { DeckNotFoundError } from "@/lib/decks";
import { validateCardInput, type CardInput } from "@/lib/validation";

export type AddCardState = {
  errors?: Partial<Record<keyof CardInput, string>>;
  formError?: string;
  values?: CardInput; // echoed back so the form keeps them
  savedCount?: number; // bumps on success so the form resets
};

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export async function addCardAction(
  prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const raw = { front: text(formData.get("front")), back: text(formData.get("back")) };
  const deckId = text(formData.get("deckId"));
  const savedCount = prev.savedCount ?? 0;

  const result = validateCardInput(raw);
  if (!result.ok) return { errors: result.errors, values: raw, savedCount };

  try {
    await createCard(deckId, result.value);
  } catch (error) {
    if (error instanceof DeckNotFoundError) {
      return { formError: error.message, values: raw, savedCount };
    }
    throw error;
  }
  refresh();
  return { savedCount: savedCount + 1 };
}

export async function deleteCardAction(formData: FormData): Promise<void> {
  const id = formData.get("id");
  if (typeof id !== "string" || id === "") return;
  await deleteCard(id);
  refresh();
}

// Saves the card's new box. No refresh: the study order stays fixed for the session.
export async function answerCardAction(cardId: string, correct: boolean): Promise<void> {
  if (typeof cardId !== "string" || typeof correct !== "boolean") return;
  await moveCardToNextBox(cardId, correct);
}
