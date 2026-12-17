import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!supabaseUrl) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL is not set. It must be present at build time (see .env.example).",
  );
}
const supabaseHost = new URL(supabaseUrl).hostname;

// Sent with every response. There is deliberately no Content-Security-Policy here: a strict one
// would have to list Supabase storage, cal.com and Google Analytics and is easy to get wrong.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Two years, this host only (subdomains are not included, so other services on the domain are unaffected).
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  // Always put <title> and the meta tags in <head>. By default Next streams the metadata of
  // dynamic pages (the project pages) into <body> for browsers, which some SEO tools miss.
  htmlLimitedBots: /.*/,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    // Uploaded files get a new UUID name every time, so a URL never changes content.
    // Keep optimised copies for 31 days instead of re-fetching from Supabase every minute.
    minimumCacheTTL: 2678400,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: supabaseHost,
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
