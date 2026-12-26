import { getAllPublishedProjects } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { siteName } from "@/lib/site";
import { slugSchema } from "@/lib/validation";

export const alt = `Project by ${siteName}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Share image for one project: its title and category. Unknown slugs get the generic image. */
export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const { slug } = await params;
  const project = slugSchema.safeParse(slug).success
    ? (await getAllPublishedProjects()).find((p) => p.slug === slug)
    : undefined;

  return renderOgImage({
    label: project?.category ?? "Our work",
    title: project?.title ?? "Systems we have shipped.",
  });
}
