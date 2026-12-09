import type { Project } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import shared from "./Section.module.css";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className={shared.section} aria-labelledby="projects-heading">
      <div className={shared.inner}>
        <h2 id="projects-heading" className={shared.heading}>
          Projects
        </h2>
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
