// Every page on Kudos gets its data from the functions in this file.
// Right now they return made-up posts, so the pages show those, each tagged
// "sample data". Your job is to make each function ask your database instead,
// with a query you write in SQL.
//
// Try each query in Supabase's SQL Editor first, then put it in the function.
// Later projects add their functions to the end of this file.
// `postgres` and `getMe` are for later projects.
import postgres from "postgres";
import { sql } from "./db";
import { getMe } from "./session";

export async function getPosts() {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
  `;
  return rows;
}

export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE handle = ${handle}
  `;
  return rows;
}

export async function getPost(id: number) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE id = ${id}
  `;
  return rows[0] ?? null;
}
