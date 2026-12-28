import { sql } from "@/lib/db";

export type BadgeState = { count: number } | { error: string };

// How many posts the database holds, or why Kudos can't reach it.
export async function readBadge(): Promise<BadgeState> {
  try {
    const [{ count }] = await sql`SELECT count(*)::int AS count FROM posts`;
    return { count };
  } catch (error) {
    return { error: messageOf(error) };
  }
}

// Says whether Kudos can reach your database, and how many posts it holds.
export default function DbBadge({ state }: { state: BadgeState }) {
  if ("count" in state) {
    return (
      <p className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">
        <span className="size-2 rounded-full bg-green-600" />
        Connected to your database · {state.count.toLocaleString("en-US")} posts
      </p>
    );
  }
  return (
    <div className="text-sm">
      <p className="inline-flex items-center gap-2 rounded-full bg-stone-200 px-3 py-1 text-stone-700">
        <span className="size-2 rounded-full bg-stone-500" />
        Not connected to a database
      </p>
      <p className="mt-2 break-words font-mono text-xs text-stone-500">{state.error}</p>
    </div>
  );
}

function messageOf(error: unknown) {
  if (error instanceof Error) return error.message || (error as { code?: string }).code || error.name;
  return String(error);
}
