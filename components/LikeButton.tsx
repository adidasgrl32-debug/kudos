"use client";

import { useState, useTransition } from "react";
import { like } from "@/app/actions";

function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.2 4.3 2.4.4.7 1 1 1.7 1s1.3-.3 1.7-1C14.4 5.7 15.8 4.5 18 4.5c3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export default function LikeButton({ postId, likes }: { postId: number; likes: number }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <>
      <button
        onClick={() =>
          startTransition(async () => {
            const result = await like(postId);
            setError(result.error ?? null);
          })
        }
        disabled={pending}
        aria-label="Like"
        className="flex items-center gap-1.5 hover:text-rose-600 disabled:opacity-50"
      >
        <Heart />
        {likes}
      </button>
      {error && <p className="order-last basis-full text-red-600">{error}</p>}
    </>
  );
}
