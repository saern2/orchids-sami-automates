import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/site/page-header";
import { getSetting } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What information the Sami Automates website collects, why, and how to ask for it to be removed.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  const contact = await getSetting("contact");
  const email = contact?.email ?? null;

  return (
    <>
      <PageHeader title="Privacy Policy" lead="Last updated: 26 December 2026. This page explains what this website collects and what we do with it." />
      <div className="wrap prose-legal max-w-[820px] pb-28" style={{ marginInline: 0 }}>
        <h2>Who we are</h2>
        <p>
          This website is operated by Sami Automates, run by Samiullah Memon. In this policy, &ldquo;we&rdquo; means Sami
          Automates.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Contact form:</strong> the name, email address, optional phone number and message you enter.
          </li>
          <li>
            <strong>Free checklist:</strong> the email address you enter to open it, and the article you asked from. The
            tests you tick are saved only in your own browser and are not sent to us.
          </li>
          <li>
            <strong>Site assistant:</strong> the questions you type into the chat window, together with a random session
            identifier that keeps one conversation together. It is not linked to your name unless you type it.
          </li>
          <li>
            <strong>Call bookings:</strong> if you book a call, the booking is handled by Cal.com, which collects the
            details you enter under its own privacy policy.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider keeps standard server logs, such as IP address and
            pages requested, for security and reliability. Your IP address is also used briefly to limit repeated form
            and chat submissions.
          </li>
        </ul>
        <p>This website does not use advertising cookies or third-party tracking pixels.</p>

        <h2>How we use it</h2>
        <p>
          We use what you send only to reply to you, to prepare a proposal if you ask for one, to contact you about
          your voice agent if you asked for the checklist, and to keep the website
          secure. We do not sell your information or share it for marketing.
        </p>

        <h2>Who processes it</h2>
        <p>
          Messages are passed to our own automation tools so that we receive them, and questions sent to the site
          assistant may be processed by an AI model provider to generate an answer. The website is hosted by Hostinger
          and its content is stored with Supabase. These providers process data on our behalf.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiries for as long as needed to answer them and to manage any work that follows. You can ask us to
          delete your enquiry at any time.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask for a copy of the information we hold about you, ask us to correct it, or ask us to delete it.
          {email ? (
            <>
              {" "}
              Write to <a href={`mailto:${email}`}>{email}</a> and we will respond.
            </>
          ) : (
            " Use the contact page and we will respond."
          )}
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, the new version will be published on this page with a new date.</p>
      </div>
    </>
  );
}
