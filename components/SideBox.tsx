import Link from "next/link";
import SampleTag from "@/components/SampleTag";
import type { Post, PostCount } from "@/lib/types";

function Title({ children, sample }: { children: React.ReactNode; sample?: boolean }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
      {children}
      {sample && <SampleTag />}
    </h2>
  );
}

// A short list of posts, for Popular and Top posts.
export function PostsBox({ title, posts, empty }: { title: string; posts: Post[]; empty?: string }) {
  return (
    <section className="mb-8">
      <Title sample={posts.some((post) => post.sample)}>{title}</Title>
      {posts.length === 0 ? (
        <p className="text-sm text-stone-500">{empty}</p>
      ) : (
        <ul className="divide-y divide-stone-200">
          {posts.map((post) => (
            <li key={post.id} className="py-2.5">
              <Link href={`/${post.handle}`} className="font-bold hover:underline">
                @{post.handle}
              </Link>
              <Link href={`/post/${post.id}`} className="block break-words text-stone-800">
                {post.body}
              </Link>
              <p className="text-sm text-stone-500">♥ {post.likes}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Each person and how many posts they have.
export function MembersBox({ counts }: { counts: PostCount[] }) {
  return (
    <section>
      <Title sample={counts.some((row) => row.sample)}>Members</Title>
      <ul className="divide-y divide-stone-200">
        {counts.map((row) => (
          <li key={row.handle} className="flex items-center justify-between py-2.5">
            <Link href={`/${row.handle}`} className="font-bold hover:underline">
              @{row.handle}
            </Link>
            <span className="text-stone-500">
              {row.count} {row.count === 1 ? "post" : "posts"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
