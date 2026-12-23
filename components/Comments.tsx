import Avatar from "@/components/Avatar";
import { when } from "@/components/PostList";
import SampleTag from "@/components/SampleTag";
import type { Comment } from "@/lib/types";

export default function Comments({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) return <p className="py-2 text-stone-500">No comments yet</p>;
  return (
    <ul className="divide-y divide-stone-200">
      {comments.map((comment) => (
        <li key={comment.id} className="flex gap-3 py-3">
          <Avatar handle={comment.handle} size="md" />
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-1.5">
              <span className="font-bold">@{comment.handle}</span>
              <span className="text-stone-400">· {when(comment.created_at)}</span>
              {comment.sample && <SampleTag />}
            </p>
            <p className="break-words text-stone-800">{comment.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
