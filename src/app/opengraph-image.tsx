import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { siteName } from "@/lib/site";

export const alt = `${siteName}: AI agents that answer enquiries, follow up leads and cut the manual work`;
export const size = ogSize;
export const contentType = ogContentType;

/** Default share image for every page that does not define its own. */
export default function OpenGraphImage() {
  return renderOgImage({
    label: "AI automation agency",
    title: "AI agents that answer enquiries, follow up leads and cut the manual work.",
  });
}
