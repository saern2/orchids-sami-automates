import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbList, pageMetadata, servicePath } from "@/lib/seo";
import { Check } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import { BookCallLink } from "@/components/site/pill-link";
import FinalCTASection from "@/components/sections/cta-final";
import { industries, services } from "@/lib/marketing";

export const metadata: Metadata = pageMetadata({
  title: "Industries we build AI automation for",
  description:
    "AI agents and automation for clinics, real estate, agencies, home services, professional firms and content businesses, with what we build for each.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Industries", path: "/industries" }])} />
      <PageHeader
        title="AI automation for the way your industry works."
        lead="The tools are the same; the problems are not. Here is what slows each kind of business down, and what we build to fix it."
      >
        <BookCallLink />
      </PageHeader>

      <div className="wrap grid grid-cols-1 gap-6 pb-24 md:grid-cols-2 md:pb-32">
        {industries.map((industry) => (
          <section key={industry.slug} id={industry.slug} className="panel p-8 md:p-10">
            <h2 className="t-h3 !text-[clamp(1.6rem,2.6vw,2.1rem)] text-white">{industry.name}</h2>
            <p className="t-body mt-4">{industry.problem}</p>
            <h3 className="mt-8 text-[15px] font-normal tracking-normal text-white/55">What the system handles</h3>
            <ul className="mt-4 grid gap-3">
              {industry.handled.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[17px] text-white/90">
                  <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-purple/25 text-brand-glow" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[16.5px] leading-relaxed text-dim-text">
              Usually built with{" "}
              {industry.services.map((slug, i) => {
                const service = services.find((s) => s.slug === slug);
                if (!service) return null;
                return (
                  <span key={slug}>
                    {i > 0 && " and "}
                    <Link href={servicePath(slug)} className="link-underline text-white/90">
                      {service.title.toLowerCase().replace(/\bai\b/g, "AI").replace(/\bcrm\b/g, "CRM")}
                    </Link>
                  </span>
                );
              })}
              .
              {industry.project && (
                <>
                  {" "}
                  <Link href={`/projects/${industry.project}`} className="link-underline text-white/90">
                    See a system we built
                  </Link>
                  .
                </>
              )}
            </p>
          </section>
        ))}
      </div>

      <FinalCTASection title="Your industry not listed?" body="The same approach works for most businesses with leads to answer and repetitive work to remove. Tell us how yours runs and we will say plainly whether we can help." />
    </>
  );
}
