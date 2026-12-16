import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

// Inter (variable, latin) is self-hosted: no request to Google at build time or in the browser.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const title = "AI agents, chatbots and workflow automation | Sami Automates";
const description =
  "Sami Automates builds AI voice agents, chatbots, lead generation systems and n8n automations that answer every enquiry, follow up every lead and take repetitive work off your team. Fixed price, agreed before work starts.";

// Share images come from app/opengraph-image.tsx (and one per project page).
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${siteName}` },
  description,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  // Added only when the variable is set (Google Search Console → HTML tag method).
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#07070c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
