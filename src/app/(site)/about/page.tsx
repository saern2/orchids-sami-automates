import type { Metadata } from "next";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import AboutMe from "@/components/sections/about-me";
import StatsBar from "@/components/sections/stats-bar";
import { buildStats } from "@/components/sections/hero";
import TestimonialsSection from "@/components/sections/testimonials";
import FinalCTASection from "@/components/sections/cta-final";
import { getSetting } from "@/lib/content";
import { founderName, siteName, siteUrl, socialLinks } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About: who builds your AI agents and automations",
  description:
    "Sami Automates is run by Samiullah Memon. We build AI agents, chatbots and n8n automations, and you work directly with the person who builds your system.",
  path: "/about",
});

const principles = [
  {
    title: "We build, we do not just advise",
    body: "You get a working system connected to your own tools, not a slide deck of recommendations.",
  },
  {
    title: "Fixed price before work starts",
    body: "You know the scope, the cost and the go-live date before you commit to anything.",
  },
  {
    title: "Proven in production",
    body: "Our systems run for real clients, including a medical practice and a US real estate company, not just in demos.",
  },
  {
    title: "Systems you own",
    body: "Everything is built inside your accounts, so it stays with your business and under your control.",
  },
];

export default async function AboutPage() {
  const [reviews, contact] = await Promise.all([getSetting("fiverr"), getSetting("contact")]);

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "About", path: "/about" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${siteUrl}/about`,
          mainEntity: {
            "@type": "Person",
            "@id": `${siteUrl}/about#founder`,
            name: founderName,
            jobTitle: "Founder",
            worksFor: { "@type": "Organization", name: siteName, url: siteUrl },
            url: `${siteUrl}/about`,
            image: `${siteUrl}/sami.png`,
            sameAs: [contact?.linkedin ?? socialLinks.linkedin],
          },
        }}
      />
      <PageHeader
        title="We build AI systems that businesses actually use."
        lead="Sami Automates designs, builds and supports AI agents and automations for growing businesses. The work is practical: systems that answer leads, book appointments and remove manual tasks."
      />

      <div className="wrap pb-16 md:pb-24">
        <StatsBar stats={buildStats(reviews)} />
      </div>

      <AboutMe reviews={reviews} showLink={false} />

      <section className="band">
        <div className="wrap">
          <h2 className="t-h2 max-w-[16ch] text-white">How we work with clients.</h2>
          <ul className="mt-14 grid grid-cols-1 border-l border-t border-line md:grid-cols-2">
            {principles.map((p) => (
              <li key={p.title} className="border-b border-r border-line p-8 md:p-12">
                <h3 className="t-h3 text-white">{p.title}</h3>
                <p className="t-body mt-3 max-w-[48ch]">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TestimonialsSection reviews={reviews} />
      <FinalCTASection />
    </>
  );
}
