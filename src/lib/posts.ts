import type { Post } from "@/lib/types";

/** "17 December 2026". Fixed locale and UTC so server and browser always agree. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** The date a post is listed under: when it first went live. */
export const postDate = (post: Post): string => post.published_at ?? post.created_at;

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
