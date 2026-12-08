import Field from "../../components/Field";
import Button from "../../components/Button";
import { createPost } from "@/lib/blog";

export default function NewPost() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">New blog post</h1>
      <form action={createPost} className="flex flex-col gap-4 max-w-lg">
        <Field
          label="Title"
          name="title"
          className="flex flex-col"
          inputClassName="border p-2"
        />
        <label className="flex flex-col">
          Content
          <textarea name="content" className="border p-2" rows={6} />
        </label>
        <Button type="submit">Publish</Button>
      </form>
    </>
  );
}
