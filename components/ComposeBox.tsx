"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { post } from "@/app/actions";

// The box at the top of the feed. It has no length limit of its own.
export default function ComposeBox() {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function send() {
    startTransition(async () => {
      const result = await post(body);
      if (result.id !== undefined) {
        router.push(`/post/${result.id}`);
        router.refresh();
      } else {
        setError(result.error ?? "Something went wrong");
      }
    });
  }

  return (
    <div className="border-b border-stone-200 px-5 py-4">
      <div className="flex items-start gap-3">
        <textarea
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
            setError(null);
          }}
          placeholder="Write a post"
          rows={2}
          className="min-w-0 flex-1 resize-none rounded-2xl border border-stone-300 px-4 py-2.5 outline-none focus:border-indigo-500"
        />
        <button
          onClick={send}
          disabled={body === "" || pending}
          className="rounded-full border border-stone-300 px-5 py-2.5 font-semibold hover:bg-stone-100 disabled:opacity-40"
        >
          Post
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
