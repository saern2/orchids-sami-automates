import { getFeaturedProjects } from "@/lib/content";
import ProjectCard from "@/components/site/project-card";
import { PillLink } from "@/components/site/pill-link";

/** Featured projects on the home page. Each card opens the project's own page. */
export default async function WorkSection() {
  const projects = (await getFeaturedProjects()).slice(0, 6);

  return (
    <section id="work" className="band">
      <div className="wrap">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="t-h2 text-white">Systems we have shipped.</h2>
          <p className="t-lead mt-6">
            Real systems for real clients, built and deployed by us. Open any one to see what it does, what it
            connects to and what changed for the business.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="t-body mt-14 text-center">
            Project examples could not be loaded just now. Refresh in a minute, or ask for examples on a call.
          </p>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
            {/* Four on a phone, all six from tablet width up. */}
            {projects.map((project, i) => (
              <div key={project.id} className={i > 3 ? "hidden md:block" : undefined}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-14 flex justify-center">
          <PillLink href="/projects" variant="ghost">
            See all projects
          </PillLink>
        </div>
      </div>
    </section>
  );
}
