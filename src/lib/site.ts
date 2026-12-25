export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const siteName = "Sami Automates";

/** The person behind the business, spelled as on LinkedIn. Used in copy, bylines and structured data. */
export const founderName = "Samiullah Memon";

/**
 * Where every "Book a free call" button goes: the 15-minute cal.com meeting.
 * NEXT_PUBLIC_BOOKING_URL overrides it without a code change (https only). If
 * the value is ever invalid, buttons fall back to the contact page so no
 * visitor lands on a dead link.
 */
const DEFAULT_BOOKING_URL = "https://cal.com/sami-automates-pc2s80/15min";
const rawBooking = (process.env.NEXT_PUBLIC_BOOKING_URL ?? DEFAULT_BOOKING_URL).trim();
export const bookingIsExternal = /^https:\/\/[^\s]+$/.test(rawBooking);
export const callLength = "15-minute";
export const bookingUrl = bookingIsExternal ? rawBooking : "/contact";

export const socialLinks = {
  x: "https://x.com/MemonSamiullah4",
  linkedin: "https://www.linkedin.com/in/samiullahmemon-956393209",
  whatsapp: "https://wa.me/923103011955",
};
