"use server";
// What the buttons and forms on Kudos do. You don't need to change this file.
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { addComment, createPost, deletePost } from "@/lib/data";
import { signInAs } from "@/lib/session";

export async function switchUser(id: number, handle: string) {
  await signInAs({ id, handle });
  refresh();
}

export async function post(body: string): Promise<{ id?: number; error?: string }> {
  const result: { id?: number; error?: string } = await createPost(body);
  return { id: result.id, error: result.error };
}

// Goes home when the post was removed. Otherwise the page stays as it is.
export async function removePost(id: number): Promise<{ error?: string }> {
  const removed = await deletePost(id);
  if (removed === 1) redirect("/");
  return { error: "This post is gone, or it isn't yours" };
}

export async function comment(postId: number, body: string) {
  await addComment(postId, body.trim());
  refresh();
}
