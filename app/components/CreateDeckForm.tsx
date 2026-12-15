"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";
import { fieldError, fieldLabel, primaryButton, textInput } from "@/app/components/styles";

export default function CreateDeckForm() {
  const [state, formAction, pending] = useActionState<CreateDeckState, FormData>(
    createDeckAction,
    {},
  );
  const error = state.errors?.name;

  return (
    <form action={formAction} className="mb-10" noValidate>
      <label htmlFor="deck-name" className={fieldLabel}>
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          key={state.name ?? "empty"}
          placeholder="e.g. Spanish"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className={`${textInput} sm:flex-1`}
        />
        <button
          type="submit"
          disabled={pending}
          className={primaryButton}
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className={fieldError}>
          {error}
        </p>
      )}
    </form>
  );
}
