import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import { BookCallLink } from "@/components/site/pill-link";
import HowItWorks from "@/components/sections/how-it-works";
import FinalCTASection from "@/components/sections/cta-final";
import { services } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Services: AI agents, chatbots, lead generation and workflow automation",
  description:
    "What Sami Automates builds: AI voice agents, chatbots and assistants, lead generation and outreach, CRM and sales automation, n8n workflow automation and custom AI web apps.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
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
              <p className="t-body max-w-[62ch]">{service.detail}</p>
              <h3 className="mt-10 text-[15px] font-normal tracking-normal text-white/55">What you get</h3>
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
              <h3 className="mt-10 text-[15px] font-normal tracking-normal text-white/55">Works with</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.connects.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <HowItWorks />
      <FinalCTASection title="Not sure which one you need?" body="Most businesses start with one system and add the next once it has proved itself. Tell us where leads and hours slip away today and we will recommend where to start." />
    </>
  );
}
