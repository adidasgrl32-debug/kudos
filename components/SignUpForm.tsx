"use client";

import { useState, useTransition } from "react";
import { signUp } from "@/app/actions";

export default function SignUpForm() {
  const [handle, setHandle] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await signUp(handle, name);
          setError(result?.error ?? null);
        });
      }}
      className="max-w-sm space-y-4 px-5 py-5"
    >
      <label className="block">
        <span className="mb-1 block font-medium">Handle</span>
        <input
          value={handle}
          onChange={(event) => setHandle(event.target.value)}
          className="w-full rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-indigo-500"
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">Name</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-indigo-500"
        />
      </label>
      <button
        disabled={handle === "" || pending}
        className="rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
      >
        Sign up
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}
