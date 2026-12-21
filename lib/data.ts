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
    ORDER BY created_at DESC
    LIMIT 10
  `;
  return rows;
}

export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE handle = ${handle}
    ORDER BY created_at DESC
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

export async function countPostsBy(handle: string) {
  const rows = await sql`
    SELECT COUNT(*)::int AS count
    FROM posts
    WHERE handle = ${handle}
  `;
  return rows[0]?.count ?? 0;
}

export async function searchPosts(q: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE body ILIKE ${`%${q.trim()}%`}
    ORDER BY created_at DESC
  `;
  return rows;
}

export async function getPopular() {
  const rows = await sql`
   SELECT id, handle, body, likes, created_at
   FROM posts
   WHERE likes >= 150
   ORDER BY likes DESC
  `;
  return rows;
}

export async function getTopPostsBy(handle: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE handle = ${handle}
      AND likes >= 100
    ORDER BY likes DESC
  `;
  return rows;
}

export async function getLikesTotal(handle: string) {
   const rows = await sql`
    SELECT COALESCE(SUM(likes), 0) ::int AS total
    FROM posts
    WHERE handle = ${handle}
  `;
  return rows[0]?.total ?? 0;
}

export async function getAverageLikes(handle: string) {
    const rows = await sql`
      SELECT COALESCE(AVG(likes),0)::float AS avg
      FROM posts
      WHERE handle = ${handle}
  `;
  return rows[0]?.avg ?? 0;
}

export async function getPostCounts() {
  const rows = await sql`
    SELECT handle, COUNT(*)::int AS count
    FROM posts
    GROUP BY handle
    ORDER BY handle ASC
  `;
  return rows;
}

export async function getPostsFrom(handles: string[]) {
  if (handles.length === 0) return [];

    const rows = await sql`
      SELECT id, handle, body, likes, created_at
      FROM posts
      WHERE handle IN ${sql(handles)}
      ORDER BY created_at DESC
  `;
  return rows;
}
