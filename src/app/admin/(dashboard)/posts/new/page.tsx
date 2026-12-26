import PostForm from "../post-form";

export const dynamic = "force-dynamic";

export default function NewPostPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black">New post</h1>
      <PostForm post={null} />
    </div>
  );
}
