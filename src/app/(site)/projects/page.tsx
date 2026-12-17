import type { Metadata } from "next";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import ProjectCard from "@/components/site/project-card";
import FinalCTASection from "@/components/sections/cta-final";
import { getAllPublishedProjects } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Our work: AI agents and automation projects",
  description:
    "Voice agents, chatbots, lead generation systems, n8n workflows and AI web apps built by Sami Automates, with what each one does and what changed for the client.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getAllPublishedProjects();
  const categories = [...new Set(projects.map((p) => p.category))];

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Work", path: "/projects" }])} />
      <PageHeader
        title="Systems we have shipped."
        lead="Real systems for real clients, built and deployed by us. Open any one to see what it does, what it connects to and what changed for the business."
      />

      <div className="wrap pb-24 md:pb-32">
        {projects.length === 0 ? (
          <p className="t-body">Project examples could not be loaded just now. Refresh in a minute, or ask for examples on a call.</p>
        ) : (
          categories.map((category) => (
            <section key={category} className="border-t border-line py-12 md:py-16">
              <h2 className="t-h3 !text-[clamp(1.5rem,2.4vw,2rem)] text-white">{category}</h2>
              <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((p) => p.category === category)
                  .map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
              </div>
            </section>
          ))
        )}
      </div>

      <FinalCTASection title="Want something like this for your business?" />
    </>
  );
}
