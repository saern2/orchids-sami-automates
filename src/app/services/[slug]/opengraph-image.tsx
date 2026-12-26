import { services } from "@/lib/marketing";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { servicePages } from "@/lib/service-pages";
import { siteName } from "@/lib/site";

export const alt = `Service by ${siteName}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Share image for one service. Unknown slugs get the generic image. */
export default async function ServiceOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return renderOgImage({
    label: service?.title ?? "Services",
    title: (service && servicePages[service.slug]?.heading) ?? "AI systems built around how your business runs.",
  });
}
