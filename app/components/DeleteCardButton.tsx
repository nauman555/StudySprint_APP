"use client";

import { deleteCardAction } from "@/app/decks/[id]/actions";

export default function DeleteCardButton({ id, front }: { id: string; front: string }) {
  return (
    <form
      action={deleteCardAction}
      onSubmit={(event) => {
        if (!confirm(`Delete card "${front}"?`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        aria-label={`Delete card ${front}`}
        className="text-sm text-red-600 hover:underline"
      >
        Delete
      </button>
    </form>
  );
}
