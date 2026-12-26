/**
 * Google Analytics 4, off by default. Nothing is loaded and no event is sent
 * unless NEXT_PUBLIC_GA_ID holds a measurement ID (G-XXXXXXXXXX) at build time.
 */
const rawGaId = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();

/** The measurement ID, or null when unset or not in the expected format. */
export const gaId: string | null = /^G-[A-Z0-9]{4,20}$/.test(rawGaId) ? rawGaId : null;

export type AnalyticsEvent = "book_call_click" | "contact_form_submit" | "chat_opened" | "checklist_request";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to GA4. Does nothing when analytics is not configured or was blocked by the browser. */
export function track(event: AnalyticsEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}
