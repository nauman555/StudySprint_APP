export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export type DeckInput = { name: string };

export const DECK_NAME_MAX = 100;

export function validateDeckInput(input: {
  name: unknown;
}): ValidationResult<DeckInput> {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name === "") {
    return { ok: false, errors: { name: "Deck name is required" } };
  }
  if (name.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Deck name must be ${DECK_NAME_MAX} characters or fewer` },
    };
  }
  return { ok: true, value: { name } };
}

export type CardInput = { front: string; back: string };

export const CARD_TEXT_MAX = 200;

const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function cardFieldError(label: string, value: string): string | undefined {
  if (value === "") return `${label} is required`;
  if (value.length > CARD_TEXT_MAX) {
    return `${label} must be ${CARD_TEXT_MAX} characters or fewer`;
  }
  return undefined;
}

export function validateCardInput(input: {
  front: unknown;
  back: unknown;
}): ValidationResult<CardInput> {
  const value = { front: clean(input.front), back: clean(input.back) };
  const errors: Partial<Record<keyof CardInput, string>> = {};
  const frontError = cardFieldError("Front", value.front);
  const backError = cardFieldError("Back", value.back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value };
}
