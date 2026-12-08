import Link from "next/link";
import Button from "../components/Button";
import { getPosts, deletePost } from "@/lib/blog";

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      <Link href="/blog/new" className="underline">
        Write a new post
      </Link>
      {posts.length === 0 && <p className="mt-4">No posts yet.</p>}
      <ul className="mt-4 flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="font-bold underline">
              {post.title}
            </Link>
            <div className="flex gap-2 mt-1">
              <Link href={`/blog/edit/${post.id}`} className="underline">
                Edit
              </Link>
              <form action={deletePost.bind(null, post.id)}>
                <Button type="submit">Delete</Button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
