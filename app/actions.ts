"use server";

import { refresh } from "next/cache";
import { createDeck, deleteDeck } from "@/lib/decks";
import { validateDeckInput, type DeckInput } from "@/lib/validation";

export type CreateDeckState = {
  errors?: Partial<Record<keyof DeckInput, string>>;
  name?: string; // echo the input back so the form keeps it on error
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const result = validateDeckInput({ name: raw });
  if (!result.ok) {
    return { errors: result.errors, name: typeof raw === "string" ? raw : "" };
  }
  await createDeck(result.value.name);
  refresh();
  return {};
}

export async function deleteDeckAction(formData: FormData): Promise<void> {
  const id = formData.get("id");
  if (typeof id !== "string" || id === "") return;
  await deleteDeck(id);
  refresh();
}
