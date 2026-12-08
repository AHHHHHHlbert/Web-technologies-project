import { notFound } from "next/navigation";
import Field from "../../../components/Field";
import Button from "../../../components/Button";
import { getPost, editPost } from "@/lib/blog";

type EditPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage(props: EditPageProps) {
  const id = Number((await props.params).id);
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Edit post</h1>
      <form action={editPost} className="flex flex-col gap-4 max-w-lg">
        <input type="hidden" name="id" value={post.id} />
        <Field
          label="Title"
          name="title"
          defaultValue={post.title}
          className="flex flex-col"
          inputClassName="border p-2"
        />
        <label className="flex flex-col">
          Content
          <textarea
            name="content"
            defaultValue={post.content}
            className="border p-2"
            rows={6}
          />
        </label>
        <Button type="submit">Save</Button>
      </form>
    </>
  );
}
