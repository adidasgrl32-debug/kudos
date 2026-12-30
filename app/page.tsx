import Chips from "@/components/Chips";
import ComposeBox from "@/components/ComposeBox";
import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import Shell from "@/components/Shell";
import { MembersBox, PostsBox } from "@/components/SideBox";
import { countCommentsFor, getPopular, getPostCounts, getPosts, getPostsFrom } from "@/lib/data";

export default async function FeedPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from: fromText } = await searchParams;
  const from = fromText ? fromText.split(",").filter((handle) => handle !== "") : undefined;

  const posts = from ? await getPostsFrom(from) : await getPosts();

  const commentCounts = await countCommentsFor(posts.map((post) => post.id));
  const countsByPostId = new Map(commentCounts.map((row) => [row.post_id, row.count]));
  const feed = posts.map((post) => ({
    ...post,
    comments: countsByPostId.get(post.id) ?? 0,
  }));

  const popular = await getPopular();
  const members = await getPostCounts();

  return (
    <Shell
      aside={
        <>
          <PostsBox title="Popular" posts={popular} empty="No popular posts yet" />
          <MembersBox counts={members} />
        </>
      }
    >
      <PageHeader title="Home" />
      <ComposeBox />
      <Chips counts={members} from={from ?? []} />
      {feed.length === 0 ? <p className="px-5 py-5 text-stone-500">No posts yet</p> : <PostList posts={feed} />}
    </Shell>
  );
}
