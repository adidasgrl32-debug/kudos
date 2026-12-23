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
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
    LIMIT 10
  `;
}

export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
    ORDER BY posts.created_at DESC
  `;
  return rows;
}

export async function getPost(id: number) {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ${id}
  `;
  return rows[0] ?? null;
}

export async function countPostsBy(handle: string) {
  const rows = await sql`
    SELECT COUNT(*)::int AS count
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
  `;
  return rows[0]?.count ?? 0;
}

export async function searchPosts(q: string) {
  const pattern = `%${q}%`;
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.body ILIKE ${pattern}
    ORDER BY posts.created_at DESC
  `;
}

export async function getPopular() {
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.likes >= 150
    ORDER BY posts.likes DESC
  `;
}

export async function getTopPostsBy(handle: string) {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
      AND likes >= 100
    ORDER BY likes DESC
  `;
  return rows;
}

export async function getLikesTotal(handle: string) {
   const rows = await sql`
    SELECT COALESCE(SUM(posts.likes), 0)::int AS total
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
  `;
  return rows[0]?.total ?? 0;
}

export async function getAverageLikes(handle: string) {
    const rows = await sql`
      SELECT COALESCE(AVG(posts.likes),0)::float AS avg
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE users.handle = ${handle}
  `;
  return rows[0]?.avg ?? 0;
}

export async function getPostCounts() {
  return sql`
    SELECT users.handle, COUNT(*)
    FROM posts
    JOIN users ON posts.user_id = users.id
    GROUP BY users.handle
    ORDER BY users.handle
  `;
}

export async function getPostsFrom(handles: string[]) {
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle IN ${sql(handles)}
    ORDER BY posts.created_at DESC
  `;
}

export async function getUsers() {
  return sql`
    SELECT id, handle
    FROM users
    ORDER BY id
  `;
}

export async function getUser(handle: string) {
   const rows = await sql`
      SELECT id, handle, name
      FROM users
      WHERE handle = ${handle}
   `;
  return rows[0] ?? null;
}

export async function createPost(body: string) {
  if (body.length > 280) {
    return { error: "Posts can be at most 280 characters" };
  }
  const rows = await sql`
    INSERT INTO posts (user_id, body)
    VALUES (
    (SELECT id FROM users WHERE handle = 'you'),
    ${body}
    )
    RETURNING id
    `;
  return rows[0];
}

export async function deletePost(id: number) {
  const rows = await sql`
    DELETE FROM posts
    WHERE id = ${id}
      AND user_id = (SELECT id FROM users WHERE handle = 'you')
    RETURNING id
  `;
  return rows.length;
}

export async function getComments(postId: number) {
  const rows = await sql`
    SELECT comments.id, users.handle, comments.body, comments.created_at
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.post_id = ${postId}
    ORDER BY comments.created_at ASC, comments.id ASC
  `;
  return rows;
}

export async function addComment(postId: number, body: string) {
  const me = await getMe();
  if (!me) throw new Error('Not signed in');

  await sql`
    INSERT INTO comments (post_id, user_id, body)
    VALUES (${postId}, ${me.id}, ${body})
  `;
}

export async function countComments(postId: number) {
  const [row] = await sql`
    SELECT COUNT(*)::int AS count
    FROM comments
    WHERE post_id = ${postId}
  `;
  return row.count;
}

// ── Kudos: comments ends here ──

// ── Kudos: rules ──

// The Sign up page calls this with the handle and name typed in.
// TODO: add this member to users, and return { id } with the id Postgres
// gave the new row.
export async function createUser(handle: string, name: string) {
  return { error: "Signing up isn't set up yet" };
}

// The Delete account button in Settings calls this with your id.
// TODO: delete this member's row from users, and nobody else's.
export async function deleteAccount(id: number) {
  // Deletes nothing yet.
}

// ── Kudos: rules ends here ──
