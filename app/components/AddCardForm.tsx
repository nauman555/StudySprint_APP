"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "@/app/decks/[id]/actions";
import { fieldError, fieldLabel, panel, primaryButton, textInput } from "@/app/components/styles";

export default function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState<AddCardState, FormData>(
    addCardAction,
    {},
  );
  // React resets the form after each action; a new key re-applies the echoed values.
  const key = `${state.savedCount ?? 0}:${state.values?.front ?? ""}:${state.values?.back ?? ""}`;

  return (
    <form
      action={formAction}
      className={`${panel} mb-10 space-y-4 p-5`}
      noValidate
    >
      <h2 className="text-xl font-semibold">Add a card</h2>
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
        <p role="alert" className="text-sm text-danger">
          {state.formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={primaryButton}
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
      <label htmlFor={id} className={fieldLabel}>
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
        className={textInput}
      />
      {props.error && (
        <p id={errorId} role="alert" className={fieldError}>
          {props.error}
        </p>
      )}
    </div>
  );
}
