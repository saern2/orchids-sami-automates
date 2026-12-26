import Link from "next/link";
import { Plus } from "lucide-react";
import { listPosts } from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PostRowActions from "./row-actions";

export const dynamic = "force-dynamic";

const day = (iso: string | null) => (iso ? new Date(iso).toISOString().slice(0, 10) : "not yet");

export default async function AdminPostsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [posts, { saved }] = await Promise.all([listPosts(), searchParams]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Blog</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">
            {posts.length} total · {posts.filter((p) => p.published).length} published
          </p>
        </div>
        <Button asChild className="font-bold">
          <Link href="/admin/posts/new">
            <Plus size={16} /> New post
          </Link>
        </Button>
      </div>

      {saved && (
        <p role="status" className="text-sm font-bold text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-4 py-3">
          Saved. The blog and the sitemap have been refreshed.
        </p>
      )}

      <div className="rounded-2xl border border-white/10 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-[#A1A1AA]">Title</TableHead>
              <TableHead className="text-[#A1A1AA]">Published</TableHead>
              <TableHead className="text-[#A1A1AA]">First published</TableHead>
              <TableHead className="text-[#A1A1AA]">Last edited</TableHead>
              <TableHead className="text-[#A1A1AA] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.length === 0 && (
              <TableRow className="border-white/10">
                <TableCell colSpan={5} className="text-center text-[#A1A1AA] py-10">
                  No posts yet. The Blog link appears on the public site once the first post is published.
                </TableCell>
              </TableRow>
            )}
            {posts.map((post) => (
              <TableRow key={post.id} className="border-white/10">
                <TableCell className="font-bold">
                  <Link href={`/admin/posts/${post.id}`} className="hover:text-purple-400">
                    {post.title}
                  </Link>
                  <div className="text-[11px] text-[#A1A1AA] font-normal">/blog/{post.slug}</div>
                </TableCell>
                <TableCell>
                  <span className={`inline-block h-2.5 w-2.5 rounded-full ${post.published ? "bg-emerald-400" : "bg-white/15"}`} />
                </TableCell>
                <TableCell className="tabular-nums text-white/80">{day(post.published_at)}</TableCell>
                <TableCell className="tabular-nums text-white/80">{day(post.updated_at)}</TableCell>
                <TableCell className="text-right">
                  <PostRowActions post={post} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
