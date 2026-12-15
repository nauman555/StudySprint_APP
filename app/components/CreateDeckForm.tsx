"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";

export default function CreateDeckForm() {
  const [state, formAction, pending] = useActionState<CreateDeckState, FormData>(
    createDeckAction,
    {},
  );
  const error = state.errors?.name;

  return (
    <form action={formAction} className="mb-8" noValidate>
      <label htmlFor="deck-name" className="mb-1 block text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          key={state.name ?? "empty"}
          placeholder="e.g. Spanish"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="flex-1 rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
