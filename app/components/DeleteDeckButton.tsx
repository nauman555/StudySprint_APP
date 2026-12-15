"use client";

import { deleteDeckAction } from "@/app/actions";
import { dangerLink } from "@/app/components/styles";
import { deleteDeckPrompt } from "@/lib/format";

export default function DeleteDeckButton({
  id,
  name,
  cardCount,
}: {
  id: string;
  name: string;
  cardCount: number;
}) {
  return (
    <form
      action={deleteDeckAction}
      onSubmit={(event) => {
        if (!confirm(deleteDeckPrompt(name, cardCount))) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        aria-label={`Delete deck ${name}`}
        className={dangerLink}
      >
        Delete
      </button>
    </form>
  );
}
