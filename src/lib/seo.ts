import type { Metadata } from "next";
import { services, type Service } from "@/lib/marketing";
import { siteName, siteUrl } from "@/lib/site";

/**
 * Metadata for an inner page. Sets the canonical and makes the Open Graph and
 * Twitter cards describe this page (without it they inherit the home page's
 * title and URL from the root layout). Because a page-level openGraph object
 * replaces the inherited one, the default share image (app/opengraph-image.tsx)
 * is named here; pass `ownImage` for a route that has its own opengraph-image file.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  ownImage?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: siteName };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName, title: fullTitle, description, ...(ownImage ? {} : { images: [image] }) },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(ownImage ? {} : { images: [image] }) },
  };
}

/** BreadcrumbList structured data. Home is added automatically; pass the rest of the trail in order. */
export function breadcrumbList(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/** Address of a service's own page. */
export const servicePath = (slug: string): string => `/services/${slug}`;

/** The service a project belongs to, matched on the project's category. */
export function serviceForCategory(category: string): Service | undefined {
  return services.find((s) => s.projectCategory === category);
}
