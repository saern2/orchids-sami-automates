import { notFound } from "next/navigation";
import { getPostById } from "@/lib/admin-data";
import PostForm from "@/app/admin/(dashboard)/posts/post-form";

export const dynamic = "force-dynamic";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuid.test(id)) notFound();
  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black">{post.title}</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">Editing post</p>
      </div>
      <PostForm post={post} />
    </div>
  );
}
