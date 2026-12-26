import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import FAQ from "@/components/sections/faq";
import FinalCTASection from "@/components/sections/cta-final";
import HowItWorks from "@/components/sections/how-it-works";
import JsonLd from "@/components/site/json-ld";
import PageHeader from "@/components/site/page-header";
import { BookCallLink, PillLink } from "@/components/site/pill-link";
import ProjectCard from "@/components/site/project-card";
import SystemDiagram from "@/components/site/system-diagram";
import { getAllPublishedProjects, getSetting } from "@/lib/content";
import { industries, services, startingPrice } from "@/lib/marketing";
import { visualFor } from "@/lib/project-visuals";
import { breadcrumbList, pageMetadata, servicePath } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";
import { siteName, siteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

const MAX_PROJECTS = 3;

// Do not set `dynamicParams = false` here: once an admin save clears the content cache, Next.js then
// answers 404 for every service page until the next deploy. Unknown slugs get notFound() below.

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

function findService(slug: string) {
  const service = services.find((s) => s.slug === slug);
  const page = service && servicePages[service.slug];
  return service && page ? { service, page } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = findService(slug);
  if (!found) return { title: "Service not found", robots: { index: false } };
  return pageMetadata({
    title: found.page.metaTitle,
    description: found.page.metaDescription,
    path: servicePath(slug),
    ownImage: true,
  });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const found = findService(slug);
  if (!found) notFound();
  const { service, page } = found;

  // If the database is unreachable this is [], and the page renders without projects.
  const [projects, contact] = await Promise.all([getAllPublishedProjects(), getSetting("contact")]);
  const related = service.projectCategory
    ? projects.filter((p) => p.category === service.projectCategory).slice(0, MAX_PROJECTS)
    : [];
  const { diagram } = page;
  const diagramProject = "project" in diagram ? projects.find((p) => p.slug === diagram.project) : undefined;
  const visual = "visual" in diagram ? diagram.visual : diagramProject && visualFor(diagramProject);
  const usedBy = industries.filter((i) => i.services.includes(service.slug));
  const url = `${siteUrl}${servicePath(service.slug)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: service.title,
          serviceType: service.title,
          description: service.summary,
          url,
          provider: { "@type": "ProfessionalService", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl },
        }}
      />
      <JsonLd
        data={breadcrumbList([
          { name: "Services", path: "/services" },
          { name: service.title, path: servicePath(service.slug) },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />

      <PageHeader title={page.heading} lead={service.summary} back={{ href: "/services", label: "All services" }}>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <BookCallLink size="lg" />
          {related.length > 0 && (
            <PillLink href="#projects" variant="ghost" size="lg">
              See what we built
            </PillLink>
          )}
        </div>
        <p className="mt-5 text-[15px] text-dim-text">Free 15-minute call. Projects start from {startingPrice}, with the price fixed before any work starts.</p>
      </PageHeader>

      <div className="wrap">
        {visual && <SystemDiagram visual={visual} />}

        <div className="grid grid-cols-1 gap-14 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
          <section>
            <h2 className="t-h2 text-white">How it helps.</h2>
            <p className="t-lead mt-8 max-w-[62ch]">{service.detail}</p>
            <h3 className="mt-10 text-[15px] font-normal tracking-normal text-white/55">Works with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.connects.map((tool) => (
                <li key={tool} className="chip">
                  {tool}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="t-h2 text-white">What you get.</h2>
            <CheckList items={service.includes} />
          </section>
        </div>

        <section className="grid grid-cols-1 gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="t-h2 text-white">A good place to start if this sounds familiar.</h2>
            {usedBy.length > 0 && (
              <p className="t-body mt-8 max-w-[52ch]">
                Often built for{" "}
                {usedBy.map((industry, i) => (
                  <span key={industry.slug}>
                    {i > 0 && (i === usedBy.length - 1 ? " and " : ", ")}
                    <Link href={`/industries#${industry.slug}`} className="link-underline text-white/90">
                      {industry.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
          <CheckList items={page.goodFit} flush />
        </section>
      </div>

      {related.length > 0 && (
        <section id="projects" className="band border-t border-line">
          <div className="wrap">
            <h2 className="t-h2 text-white">{related.length > 1 ? "Systems we have built." : "A system we have built."}</h2>
            <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <HowItWorks />
      <FAQ email={contact?.email ?? null} items={page.faqs} />
      <FinalCTASection title={page.ctaTitle} />
    </>
  );
}

function CheckList({ items, flush = false }: { items: string[]; flush?: boolean }) {
  return (
    <ul className={`grid content-start gap-4 ${flush ? "" : "mt-8"}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[18px] text-white/90">
          <span className="mt-[4px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-purple/25 text-brand-glow" aria-hidden="true">
            <Check size={13} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
