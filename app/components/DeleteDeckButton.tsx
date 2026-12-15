"use client";

import { deleteDeckAction } from "@/app/actions";
import { dangerLink } from "@/app/components/styles";

export default function DeleteDeckButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteDeckAction}
      onSubmit={(event) => {
        if (!confirm(`Delete deck "${name}"? Its cards will be deleted too.`)) {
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
