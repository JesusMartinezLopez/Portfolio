import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExternalLink, Tags } from "@/components/ui/Primitives";
import { ProjectMockup } from "./ProjectMockup";
import type { Project } from "@/data/projects";

export function ProjectState({ project }: { project: Project }) {
  return <span className={`project-state state-${project.visual}`}><i aria-hidden="true" />{project.status}</span>;
}

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.visual === "market";
  return (
    <article className={`project-card${featured ? " featured-card" : ""}`}>
      <ProjectMockup visual={project.visual} />
      <div className="project-copy">
        <div className="project-meta"><span>{project.category}</span><ProjectState project={project} /></div>
        <h3>{project.shortName}</h3>
        <p>{project.description}</p>
        <Tags items={project.stack.slice(0, featured ? 5 : 4)} />
        <div className="project-links">
          <Link className={featured ? "button button-primary" : "text-link"} href={`/proyectos/${project.slug}`} aria-label={`Ver proyecto: ${project.shortName}`}>Ver proyecto <ArrowRight size={17} aria-hidden="true" /></Link>
          {project.url && <ExternalLink url={project.url}>Visitar Proxifix</ExternalLink>}
        </div>
      </div>
    </article>
  );
}
