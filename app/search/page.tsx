import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import Shell from "@/components/Shell";
import { searchPosts } from "@/lib/data";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;

  // Search only once there's something to search for.
  const posts = q !== "" ? await searchPosts(q) : [];

  return (
    <Shell>
      <PageHeader title="Search" />
      <form action="/search" className="border-b border-stone-200 px-5 py-4">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search posts"
          className="w-full rounded-full border border-stone-300 px-5 py-2.5 outline-none focus:border-indigo-500"
        />
      </form>
      {q !== "" && (
        <section>
          {posts.length === 0 ? (
            <p className="px-5 py-8 text-center text-stone-500">No posts match</p>
          ) : (
            <PostList posts={posts} />
          )}
        </section>
      )}
    </Shell>
  );
}
