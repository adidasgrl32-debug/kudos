"use client";

import { useTransition } from "react";
import { switchUser } from "@/app/actions";

// Only while Kudos runs on your computer: act as any member, in every tab.
export default function SwitchUser({ users, me }: { users: { id: number; handle: string }[]; me: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <details className="relative">
      <summary className="cursor-pointer list-none text-sm text-stone-500 hover:text-stone-800">
        {pending ? "Switching…" : "Switch user"}
      </summary>
      <ul className="absolute bottom-7 left-0 z-10 max-h-72 w-44 overflow-y-auto rounded-xl border border-stone-200 bg-white py-1 shadow-lg">
        {users.length === 0 && <li className="px-3 py-1.5 text-sm text-stone-500">No members</li>}
        {users.map((user) => (
          <li key={user.id}>
            <button
              onClick={(event) => {
                event.currentTarget.closest("details")?.removeAttribute("open");
                startTransition(() => switchUser(user.id, user.handle));
              }}
              className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-stone-100 ${
                user.handle === me ? "font-semibold" : ""
              }`}
            >
              @{user.handle}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
