import { getPublishedPosts } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { siteName } from "@/lib/site";
import { slugSchema } from "@/lib/validation";

export const alt = `Article by ${siteName}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Share image for one article: its title. Unknown slugs get a generic image. */
export default async function PostOpenGraphImage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const { slug } = await params;
  const post = slugSchema.safeParse(slug).success ? (await getPublishedPosts()).find((p) => p.slug === slug) : undefined;
  return renderOgImage({ label: "Blog", title: post?.title ?? "Practical guides to AI agents and automation." });
}
