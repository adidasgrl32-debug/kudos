"use client";

import { useTransition } from "react";
import { deleteMyAccount } from "@/app/actions";

export default function DeleteAccountButton({ disabled }: { disabled: boolean }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      onClick={() => startTransition(() => deleteMyAccount())}
      disabled={disabled || pending}
      className="rounded-full border border-red-300 px-5 py-2.5 font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40"
    >
      Delete account
    </button>
  );
}
