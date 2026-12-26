/**
 * Same frame as the rest of the public site. This page sits outside the (site)
 * folder on purpose: a CDN or proxy may encode the parentheses in its script
 * path, and Next.js then answers 404 for paths that also contain [slug].
 */
export { default } from "@/app/(site)/layout";
