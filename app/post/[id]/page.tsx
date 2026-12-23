import CommentBox from "@/components/CommentBox";
import Comments from "@/components/Comments";
import PageHeader from "@/components/PageHeader";
import { PostCard } from "@/components/PostList";
import Shell from "@/components/Shell";
import { getComments, getPost } from "@/lib/data";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Only a whole number that fits Postgres's integer type can be a post's id.
  const postId = Number(id);
  const isId = /^\d+$/.test(id) && postId >= 1 && postId <= 2147483647;
  const post = isId ? await getPost(postId) : null;
  const comments = post ? await getComments(post.id) : [];

  return (
    <Shell>
      <PageHeader title="Post" />
      {post ? (
        <>
          <div className="border-b border-stone-200">
            <PostCard post={post} />
          </div>
          <section className="px-5 py-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-stone-500">Comments</h2>
            <Comments comments={comments} />
            <CommentBox postId={post.id} />
          </section>
        </>
      ) : (
        <p className="px-5 py-5 text-stone-500">This post doesn&apos;t exist</p>
      )}
    </Shell>
  );
}
