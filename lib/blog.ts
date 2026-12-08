"use server";

import { redirect } from "next/navigation";

type Post = { id: number; title: string; content: string };

const posts: Post[] = [];
let nextId = 1;

export async function getPosts() {
  return posts;
}

export async function getPost(id: number) {
  return posts.find((p) => p.id === id) ?? null;
}

export async function createPost(form: FormData) {
  posts.push({
    id: nextId++,
    title: String(form.get("title")),
    content: String(form.get("content")),
  });
  redirect("/blog");
}

export async function editPost(form: FormData) {
  const post = posts.find((p) => p.id === Number(form.get("id")));
  if (post) {
    post.title = String(form.get("title"));
    post.content = String(form.get("content"));
  }
  redirect("/blog");
}

export async function deletePost(id: number) {
  const index = posts.findIndex((p) => p.id === id);
  if (index !== -1) posts.splice(index, 1);
  redirect("/blog");
}
