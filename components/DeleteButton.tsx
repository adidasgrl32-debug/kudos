"use client";

import { useState, useTransition } from "react";
import { removePost } from "@/app/actions";

export default function DeleteButton({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <>
      <button
        onClick={() =>
          startTransition(async () => {
            const result = await removePost(id);
            setError(result.error ?? null);
          })
        }
        disabled={pending}
        className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
      >
        Delete
      </button>
      {error && <span className="text-sm text-red-600">{error}</span>}
    </>
  );
}
