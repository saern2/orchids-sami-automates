import Link from "next/link";
import type { Project } from "@/lib/types";
import { visualFor } from "@/lib/project-visuals";
import ProjectThumb from "./project-thumb";

export default function ProjectCard({ project, as: Heading = "h3" }: { project: Project; as?: "h2" | "h3" }) {
  const { outcome } = visualFor(project);
  return (
    <article className="min-w-0">
      <Link href={`/projects/${project.slug}`} className="group block rounded-[28px]">
        <ProjectThumb project={project} />
        <Heading className="mt-5 text-[22px] font-medium leading-snug tracking-[-0.025em] text-white">{project.title}</Heading>
        <p className="mt-2 text-[16.5px] leading-relaxed text-dim-text">{outcome}</p>
      </Link>
    </article>
  );
}
