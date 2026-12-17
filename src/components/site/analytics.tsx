"use client";

import { useEffect } from "react";
import Script from "next/script";
import { track } from "@/lib/analytics";

/**
 * Loads GA4 and reports clicks on the booking link. Rendered only when a
 * measurement ID is configured (see the site layout). Page views, including
 * client-side navigations, are recorded by GA4's own enhanced measurement.
 */
export default function Analytics({ gaId, bookingUrl }: { gaId: string; bookingUrl: string | null }) {
  useEffect(() => {
    if (!bookingUrl) return;
    // One listener covers every "Book a free call" button, the footer link and the chat link.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (link?.getAttribute("href") !== bookingUrl) return;
      track("book_call_click", {
        link_text: (link.textContent ?? "").trim().slice(0, 80),
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [bookingUrl]);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
