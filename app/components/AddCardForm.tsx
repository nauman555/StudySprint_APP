"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "@/app/decks/[id]/actions";

const inputClass =
  "w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900";

export default function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState<AddCardState, FormData>(
    addCardAction,
    {},
  );
  // React resets the form after each action; a new key re-applies the echoed values.
  const key = `${state.savedCount ?? 0}:${state.values?.front ?? ""}:${state.values?.back ?? ""}`;

  return (
    <form action={formAction} className="mb-8 space-y-3" noValidate>
      <input type="hidden" name="deckId" value={deckId} />
      <Field
        name="front"
        label="Front"
        placeholder="e.g. hola"
        defaultValue={state.values?.front}
        error={state.errors?.front}
        fieldKey={key}
      />
      <Field
        name="back"
        label="Back"
        placeholder="e.g. hello"
        defaultValue={state.values?.back}
        error={state.errors?.back}
        fieldKey={key}
      />
      {state.formError && (
        <p role="alert" className="text-sm text-red-600">
          {state.formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}

function Field(props: {
  name: "front" | "back";
  label: string;
  placeholder: string;
  defaultValue?: string;
  error?: string;
  fieldKey: string;
}) {
  const id = `card-${props.name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {props.label}
      </label>
      <input
        id={id}
        name={props.name}
        key={props.fieldKey}
        defaultValue={props.defaultValue ?? ""}
        placeholder={props.placeholder}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className={inputClass}
      />
      {props.error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">
          {props.error}
        </p>
      )}
    </div>
  );
}
