import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import { BookCallLink, PillLink } from "@/components/site/pill-link";
import HowItWorks from "@/components/sections/how-it-works";
import FinalCTASection from "@/components/sections/cta-final";
import JsonLd from "@/components/site/json-ld";
import { services } from "@/lib/marketing";
import { breadcrumbList, pageMetadata, servicePath } from "@/lib/seo";
import { siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "AI voice agents, chatbots and automation services",
  description:
    "Six services, each at a fixed price: AI voice agents, chatbots, lead generation, CRM and sales automation, n8n workflow automation and custom AI web apps.",
  path: "/services",
});

/** Overview: each service has its own page with the detail, projects and questions. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Services", path: "/services" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": services.map((s) => ({
            "@type": "Service",
            "@id": `${siteUrl}${servicePath(s.slug)}#service`,
            name: s.title,
            serviceType: s.title,
            description: s.summary,
            url: `${siteUrl}${servicePath(s.slug)}`,
            provider: { "@type": "ProfessionalService", name: siteName, url: siteUrl },
          })),
        }}
      />

      <PageHeader
        title="AI systems built around how your business runs."
        lead="Six kinds of system. Each one is connected to the tools you already use, quoted at a fixed price, and tested with you before it goes live."
      >
        <BookCallLink />
      </PageHeader>

      <div className="wrap pb-10">
        {services.map((service) => (
          <section key={service.slug} id={service.slug} className="grid grid-cols-1 gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <h2 className="t-h2 text-white">{service.title}</h2>
              <p className="t-lead mt-6 max-w-[46ch]">{service.summary}</p>
            </div>
            <div>
              <h3 className="text-[15px] font-normal tracking-normal text-white/55">What you get</h3>
              <ul className="mt-4 grid gap-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[17px] text-white/90">
                    <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-purple/25 text-brand-glow" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <PillLink href={servicePath(service.slug)} variant="ghost">
                  <span>
                    See how it works<span className="sr-only">: {service.title}</span>
                  </span>
                </PillLink>
              </div>
            </div>
          </section>
        ))}
      </div>

      <HowItWorks />
      <FinalCTASection title="Not sure which one you need?" body="Most businesses start with one system and add the next once it has proved itself. Tell us where leads and hours slip away today and we will recommend where to start." />
    </>
  );
}
