"use server";

import { revalidateTag, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { CONTENT_TAG } from "@/lib/content";
import { postSchema, firstIssue } from "@/lib/validation";

export type ActionState = { error?: string; ok?: boolean };

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function afterWrite() {
  revalidateTag(CONTENT_TAG);
  revalidatePath("/admin/posts");
}

export async function savePost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const parsed = postSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: firstIssue(parsed.error) };

  const supabase = createSupabaseAdminClient();
  if (id) {
    if (!uuid.test(id)) return { error: "Invalid post id." };
    const { data: existing, error: readError } = await supabase.from("posts").select("published_at").eq("id", id).maybeSingle();
    if (readError) return { error: readError.message };
    // The publish date is set once, the first time a post goes live, and kept after that.
    const published_at = existing?.published_at ?? (parsed.data.published ? new Date().toISOString() : null);
    const { error } = await supabase.from("posts").update({ ...parsed.data, published_at }).eq("id", id);
    if (error) return { error: error.code === "23505" ? "Another post already uses this slug." : error.message };
  } else {
    const published_at = parsed.data.published ? new Date().toISOString() : null;
    const { error } = await supabase.from("posts").insert({ ...parsed.data, published_at });
    if (error) return { error: error.code === "23505" ? "Another post already uses this slug." : error.message };
  }
  afterWrite();
  redirect("/admin/posts?saved=1");
}

export async function setPostPublished(formData: FormData): Promise<void> {
  await requireAdminUser();
  const id = String(formData.get("id"));
  if (!uuid.test(id)) throw new Error("Invalid post id.");
  const publish = formData.get("value") === "true";
  const supabase = createSupabaseAdminClient();
  const { data: existing, error: readError } = await supabase.from("posts").select("published_at").eq("id", id).maybeSingle();
  if (readError) throw new Error(readError.message);
  const { error } = await supabase
    .from("posts")
    .update({ published: publish, published_at: existing?.published_at ?? (publish ? new Date().toISOString() : null) })
    .eq("id", id);
  if (error) throw new Error(error.message);
  afterWrite();
}

export async function deletePost(formData: FormData): Promise<void> {
  await requireAdminUser();
  const id = String(formData.get("id"));
  if (!uuid.test(id)) throw new Error("Invalid post id.");
  const { error } = await createSupabaseAdminClient().from("posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  afterWrite();
}
