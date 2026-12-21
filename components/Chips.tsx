import Link from "next/link";
import type { PostCount } from "@/lib/types";

// One button for each person. Pressing one adds their handle to ?from= in the
// address, or takes it out again, and the feed shows only those people.
export default function Chips({ counts, from }: { counts: PostCount[]; from: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-stone-200 px-5 py-3">
      {counts.map(({ handle }) => {
        const pressed = from.includes(handle);
        const next = pressed ? from.filter((h) => h !== handle) : [...from, handle];
        return (
          <Link
            key={handle}
            href={next.length > 0 ? `/?from=${next.join(",")}` : "/"}
            className={
              pressed
                ? "rounded-full border border-indigo-600 bg-indigo-600 px-4 py-1 text-sm font-medium text-white"
                : "rounded-full border border-stone-300 px-4 py-1 text-sm font-medium text-stone-700 hover:bg-stone-100"
            }
          >
            {handle}
          </Link>
        );
      })}
    </div>
  );
}
