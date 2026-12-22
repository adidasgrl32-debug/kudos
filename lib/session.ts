// Who is using Kudos right now. You don't need to change this file.
//
// `await getMe()` gives the member who is signed in, as { id, handle }.
// Kudos has no passwords: you are the member called "you", id 7, unless the
// Switch user menu in the sidebar picked someone else. That menu only exists
// while you run Kudos on your own computer.
import "server-only";
import { cookies } from "next/headers";

export type Me = { id: number; handle: string };

const YOU: Me = { id: 7, handle: "you" };
const COOKIE = "kudos_me";

export const canSwitchUser = process.env.NODE_ENV !== "production";

export async function getMe(): Promise<Me> {
  if (!canSwitchUser) return YOU;
  const saved = (await cookies()).get(COOKIE)?.value;
  if (!saved) return YOU;
  try {
    const me = JSON.parse(saved);
    if (Number.isInteger(me.id) && typeof me.handle === "string") return { id: me.id, handle: me.handle };
  } catch {}
  return YOU;
}

// Used by Switch user (and, later, by signing up and deleting an account).
export async function signInAs(me: Me) {
  (await cookies()).set(COOKIE, JSON.stringify({ id: me.id, handle: me.handle }), { path: "/", sameSite: "lax" });
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
