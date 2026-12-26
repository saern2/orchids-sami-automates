import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/site/page-header";
import ContactForm from "@/components/sections/contact-form";
import { PillLink } from "@/components/site/pill-link";
import { getSetting } from "@/lib/content";
import { bookingIsExternal, bookingUrl, socialLinks } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact: book a free call or send a message",
  description:
    "Book a free 15-minute call or send a message. Tell us what you want automated and we reply within 24 hours with what we would build.",
  path: "/contact",
});

export default async function ContactPage() {
  const contact = await getSetting("contact");
  const whatsapp = contact?.whatsapp ?? socialLinks.whatsapp;

  return (
    <>
      <PageHeader
        title="Tell us what you want automated."
        lead="Leads nobody follows up, calls that go to voicemail, hours lost to copy and paste. Describe it in a few lines and we reply within 24 hours with what we would build and what it would cost."
      />

      <div className="wrap grid grid-cols-1 gap-10 pb-24 md:pb-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <ContactForm />

        <aside className="grid content-start gap-6">
          {bookingIsExternal && (
            <div className="panel p-8">
              <h2 className="t-h3 text-white">Prefer to talk?</h2>
              <p className="t-body mt-3">Pick a time for a free 15-minute call. No preparation needed.</p>
              <div className="mt-6">
                <PillLink href={bookingUrl}>Book a free call</PillLink>
              </div>
            </div>
          )}
          <div className="panel p-8">
            <h2 className="t-h3 text-white">Reach us directly</h2>
            <ul className="mt-5 grid gap-4 text-[17px]">
              {contact?.email && (
                <li>
                  <span className="block text-[15px] text-dim-text">Email</span>
                  <a href={`mailto:${contact.email}`} className="link-underline break-all text-white">
                    {contact.email}
                  </a>
                </li>
              )}
              <li>
                <span className="block text-[15px] text-dim-text">WhatsApp</span>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-underline text-white">
                  Message us on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
