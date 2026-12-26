import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import SystemDiagram from "@/components/site/system-diagram";
import ProjectCard from "@/components/site/project-card";
import JsonLd from "@/components/site/json-ld";
import { BookCallLink, PillLink } from "@/components/site/pill-link";
import FinalCTASection from "@/components/sections/cta-final";
import { getAllPublishedProjects } from "@/lib/content";
import { hasDiagram, visualFor } from "@/lib/project-visuals";
import { slugSchema } from "@/lib/validation";
import { breadcrumbList, pageMetadata, serviceForCategory, servicePath } from "@/lib/seo";
import { siteName, siteUrl } from "@/lib/site";
import type { Project } from "@/lib/types";

type Params = { params: Promise<{ slug: string }> };

/** Looks the project up in the cached published list. The slug is validated before it is used. */
async function findProject(slug: string): Promise<{ project: Project; others: Project[] } | null> {
  if (!slugSchema.safeParse(slug).success) return null;
  const all = await getAllPublishedProjects();
  const project = all.find((p) => p.slug === slug);
  if (!project) return null;
  const rest = all.filter((p) => p.slug !== slug);
  const related = [...rest.filter((p) => p.category === project.category), ...rest.filter((p) => p.category !== project.category)];
  return { project, others: related.slice(0, 3) };
}

const clientLabel = (project: Project) =>
  project.client_public && project.client_name ? project.client_name : "Private client";

const paragraphs = (body: string) => body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = await findProject(slug);
  if (!found) return { title: "Project not found", robots: { index: false } };
  const { project } = found;
  // The share image is generated from the title in ./opengraph-image.tsx.
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
    ownImage: true,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const found = await findProject(slug);
  if (!found) notFound();
  const { project, others } = found;
  const visual = visualFor(project);
  const showDiagram = hasDiagram(project.slug);
  const service = serviceForCategory(project.category);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${siteUrl}/projects/${project.slug}`,
          creator: { "@type": "Organization", name: siteName, url: siteUrl },
          keywords: project.stack.join(", "),
        }}
      />

      <JsonLd
        data={breadcrumbList([
          { name: "Work", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <PageHeader title={project.title} lead={visual.outcome} back={{ href: "/projects", label: "All projects" }}>
        <ul className="flex flex-wrap gap-2">
          <li className="chip">{project.category}</li>
          {project.stack.map((tool) => (
            <li key={tool} className="chip">
              {tool}
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="wrap">
        {/* Projects without a coded diagram show the cover uploaded in /admin (3:2, 1536x1024). */}
        {showDiagram && <SystemDiagram visual={visual} />}
        {!showDiagram && project.cover_url && (
          <div className="panel relative aspect-[3/2] overflow-hidden">
            <Image src={project.cover_url} alt={`${project.title}: system overview`} fill priority sizes="(min-width: 1320px) 1240px, 95vw" className="object-cover" />
          </div>
        )}

        <dl className={`grid grid-cols-1 border-t border-line sm:grid-cols-3 ${showDiagram || project.cover_url ? "mt-10" : ""}`}>
          {[
            ["Client", clientLabel(project)],
            ["Built for", project.use_case ?? project.category],
            ["Built with", project.stack.join(", ")],
          ].map(([label, value], i) => (
            <div key={label} className={`border-b border-line py-6 sm:py-8 ${i > 0 ? "sm:border-l sm:pl-8" : ""} sm:pr-8`}>
              <dt className="text-[15px] text-dim-text">{label}</dt>
              <dd className="mt-1 text-[19px] tracking-[-0.02em] text-white">{value}</dd>
            </div>
          ))}
        </dl>

        {project.results.length > 0 && (
          <section className="py-14 md:py-20">
            <h2 className="t-h2 text-white">What changed.</h2>
            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {project.results.map((result) => (
                <li key={result} className="panel p-8 text-[21px] leading-[1.3] tracking-[-0.02em] text-white">
                  {result}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="grid grid-cols-1 gap-14 border-t border-line py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
          <section>
            <h2 className="t-h2 text-white">The problem and the build.</h2>
            <div className="mt-8 grid max-w-[62ch] gap-5">
              {paragraphs(project.body).map((text) => (
                <p key={text.slice(0, 40)} className="t-lead">
                  {text}
                </p>
              ))}
            </div>
          </section>

          {project.features.length > 0 && (
            <section>
              <h2 className="t-h2 text-white">What it does.</h2>
              <ul className="mt-8 grid gap-4">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[18px] text-white/90">
                    <span className="mt-[4px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-purple/25 text-brand-glow" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="border-t border-line py-12">
          {service && (
            <p className="t-body mb-8 max-w-[62ch]">
              This project is part of our{" "}
              <Link href={servicePath(service.slug)} className="link-underline text-white">
                {service.title}
              </Link>{" "}
              service.
            </p>
          )}
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BookCallLink>Get something like this</BookCallLink>
            <PillLink href="/contact" variant="ghost">
              Send a message instead
            </PillLink>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="band band-raised">
          <div className="wrap">
            <h2 className="t-h2 text-white">More projects.</h2>
            <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTASection />
    </>
  );
}
