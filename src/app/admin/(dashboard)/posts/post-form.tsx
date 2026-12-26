"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, Upload } from "lucide-react";
import type { Post } from "@/lib/types";
import { slugify } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { savePost, type ActionState } from "./actions";

const EXCERPT_MAX = 200;

export default function PostForm({ post }: { post: Post | null }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(savePost, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [coverUrl, setCoverUrl] = useState(post?.cover_url ?? "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<"cover" | "inline" | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const inlineInput = useRef<HTMLInputElement>(null);

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;

  async function upload(file: File, kind: "cover" | "inline") {
    setUploadError(null);
    const effectiveSlug = slug || slugify(title);
    if (!effectiveSlug) {
      setUploadError("Enter a title before uploading, so the file can be filed under it.");
      return;
    }
    setUploading(kind);
    try {
      const fd = new FormData();
      fd.set("file", file);
      fd.set("slug", effectiveSlug);
      fd.set("folder", "posts");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadError(data.error ?? `Upload failed (${res.status}).`);
        return;
      }
      if (kind === "cover") setCoverUrl(data.url);
      else setBody((b) => `${b}${b.endsWith("\n") || b === "" ? "" : "\n"}\n![Describe this image](${data.url})\n`);
    } catch {
      setUploadError("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(null);
    }
  }

  const field = "bg-white/[0.03] border-white/10 text-white placeholder:text-white/30";

  return (
    <form action={formAction} className="space-y-8 max-w-4xl">
      {post && <input type="hidden" name="id" value={post.id} />}

      <Card className="bg-white/[0.02] border-white/10 text-white">
        <CardHeader>
          <CardTitle>Basics</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              required
              maxLength={120}
              className={field}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              placeholder="How an AI voice agent books appointments after hours"
            />
            <p className="text-xs text-[#A1A1AA]">
              Write it the way someone would search for it. Aim for under 60 characters ({title.length} now).
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug (the address: /blog/your-slug)</Label>
            <Input
              id="slug"
              name="slug"
              required
              className={field}
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
            />
            {post?.published && <p className="text-xs text-amber-300">This post is live. Changing the slug breaks existing links to it.</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="excerpt">
              Summary ({excerpt.length}/{EXCERPT_MAX})
            </Label>
            <Textarea id="excerpt" name="excerpt" required rows={3} maxLength={EXCERPT_MAX} className={field} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
            <p className="text-xs text-[#A1A1AA]">
              One or two sentences that answer the title directly. Shown on the blog page and used as the description in Google results.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (one per line, up to 8)</Label>
            <Textarea id="tags" name="tags" rows={3} className={field} defaultValue={(post?.tags ?? []).join("\n")} placeholder={"AI voice agents\nn8n"} />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/[0.02] border-white/10 text-white">
        <CardHeader>
          <CardTitle>Article</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="body">Body (Markdown, {words} words)</Label>
            <Textarea id="body" name="body" required rows={22} className={`${field} font-mono text-sm`} value={body} onChange={(e) => setBody(e.target.value)} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input ref={inlineInput} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f, "inline"); e.target.value = ""; }} />
            <Button type="button" variant="outline" className="border-white/10 text-white bg-transparent hover:bg-white/10" disabled={uploading !== null} onClick={() => inlineInput.current?.click()}>
              {uploading === "inline" ? <Loader2 className="animate-spin" /> : <Upload size={16} />} Insert image
            </Button>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
            <p className="font-bold text-white/80">Formatting</p>
            <p className="mt-1 font-mono">## Section heading &nbsp; ### Sub-heading &nbsp; **bold** &nbsp; *italic* &nbsp; [link text](https://…) &nbsp; - list item &nbsp; 1. numbered item &nbsp; &gt; quote</p>
            <p className="mt-2">
              Do not repeat the title in the body; it is added for you. Start each section with a direct answer to the question in its heading, then explain. Replace
              &ldquo;Describe this image&rdquo; with what the image shows.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/[0.02] border-white/10 text-white">
        <CardHeader>
          <CardTitle>Cover image and visibility</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="space-y-2">
            <Label htmlFor="cover_url">Cover image URL (optional)</Label>
            <div className="flex gap-2">
              <Input id="cover_url" name="cover_url" className={field} value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="Paste a URL or upload" />
              <input ref={coverInput} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f, "cover"); e.target.value = ""; }} />
              <Button type="button" variant="outline" className="shrink-0 border-white/10 text-white bg-transparent hover:bg-white/10" disabled={uploading !== null} onClick={() => coverInput.current?.click()}>
                {uploading === "cover" ? <Loader2 className="animate-spin" /> : <Upload size={16} />} Upload cover
              </Button>
            </div>
            {coverUrl && <img src={coverUrl} alt="" className="mt-2 h-32 w-auto rounded-xl border border-white/10 object-cover" />}
            <p className="text-xs text-[#A1A1AA]">JPEG, PNG or WebP up to 5 MB, ideally 3:2 (for example 1536x1024). Stored under media/posts/&lt;slug&gt;/.</p>
          </div>
          {uploadError && (
            <p role="alert" className="text-sm font-bold text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">{uploadError}</p>
          )}
          <div className="flex items-center gap-3">
            <Switch id="published" name="published" checked={published} onCheckedChange={setPublished} />
            <Label htmlFor="published">Published (visible on the site and in the sitemap)</Label>
          </div>
        </CardContent>
      </Card>

      {state.error && (
        <p role="alert" className="text-sm font-bold text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">{state.error}</p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending} className="font-bold h-11 px-8">
          {pending ? <Loader2 className="animate-spin" /> : post ? "Save changes" : "Create post"}
        </Button>
        <Button asChild variant="ghost" className="text-white/70">
          <Link href="/admin/posts">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
