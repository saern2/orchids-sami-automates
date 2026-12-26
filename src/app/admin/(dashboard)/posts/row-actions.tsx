"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ExternalLink, Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import type { Post } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { deletePost, setPostPublished } from "./actions";

export default function PostRowActions({ post }: { post: Post }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const run = (action: (fd: FormData) => Promise<void>, fields: Record<string, string>) => {
    const fd = new FormData();
    fd.set("id", post.id);
    for (const [k, v] of Object.entries(fields)) fd.set(k, v);
    startTransition(async () => {
      await action(fd);
    });
  };

  const iconBtn = "h-8 w-8 rounded-lg border border-white/10 bg-transparent hover:bg-white/10 text-white/80";

  return (
    <div className="inline-flex items-center gap-1">
      {post.published && (
        <Button asChild variant="ghost" size="icon" className={iconBtn} title="View on site">
          <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer">
            <ExternalLink size={14} />
          </a>
        </Button>
      )}
      <Button asChild variant="ghost" size="icon" className={iconBtn} title="Edit">
        <Link href={`/admin/posts/${post.id}`}>
          <Pencil size={14} />
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={iconBtn}
        title={post.published ? "Unpublish" : "Publish"}
        disabled={pending}
        onClick={() => run(setPostPublished, { value: String(!post.published) })}
      >
        {post.published ? <EyeOff size={14} /> : <Eye size={14} />}
      </Button>
      <Button variant="ghost" size="icon" className={`${iconBtn} hover:bg-red-500/20 hover:text-red-300`} title="Delete" disabled={pending} onClick={() => setConfirmOpen(true)}>
        <Trash2 size={14} />
      </Button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="bg-[#0a0a0a] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle>Delete &ldquo;{post.title}&rdquo;?</DialogTitle>
            <DialogDescription className="text-[#A1A1AA]">This cannot be undone. Links to the post will stop working.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)} className="text-white/80">
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="bg-red-600 hover:bg-red-500 text-white font-bold"
              disabled={pending}
              onClick={() => {
                run(deletePost, {});
                setConfirmOpen(false);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
