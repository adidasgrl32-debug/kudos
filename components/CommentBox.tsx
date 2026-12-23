"use client";

import { useState, useTransition } from "react";
import { comment } from "@/app/actions";

export default function CommentBox({ postId }: { postId: number }) {
  const [body, setBody] = useState("");
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex items-start gap-3 pt-4">
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        maxLength={280}
        rows={1}
        placeholder="Write a comment"
        className="min-w-0 flex-1 resize-none rounded-2xl border border-stone-300 px-4 py-2.5 outline-none focus:border-indigo-500"
      />
      <button
        onClick={() =>
          startTransition(async () => {
            await comment(postId, body);
            setBody("");
          })
        }
        disabled={body.trim() === "" || pending}
        className="rounded-full border border-stone-300 px-5 py-2.5 font-semibold hover:bg-stone-100 disabled:opacity-40"
      >
        Comment
      </button>
    </div>
  );
}
