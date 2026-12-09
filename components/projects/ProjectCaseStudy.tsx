import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CornerDownRight } from "lucide-react";
import { ProjectMockup } from "./ProjectMockup";
import { ProjectState } from "./ProjectCard";
import { ExternalLink, Tags } from "@/components/ui/Primitives";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import { AnimationToggle, RevealOnScroll } from "@/components/ui/AnimationControls";
import { projects, type Project } from "@/data/projects";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="contenido" tabIndex={-1} className="wrap case-main">
      <div className="case-back">
        <Link className="text-link" href="/#proyectos"><ArrowLeft size={17} aria-hidden="true" /> Volver a proyectos</Link>
        {(project.visual === "workflow" || project.visual === "llm") && <AnimationToggle />}
      </div>
      <article>
        <header className="case-header">
          <div className="project-meta"><span>{project.category}{project.year && ` · ${project.year}`}</span><ProjectState project={project} /></div>
          <h1>{project.name}<span>.</span></h1>
          <p>{project.description}</p>
          {project.url && <ExternalLink url={project.url}>Visitar Proxifix</ExternalLink>}
        </header>
        <div className="case-visual"><ProjectMockup visual={project.visual} /></div>
        <div className="case-grid">
          <section><h2>Contexto y problema</h2><p>{project.problem}</p></section>
          <section><h2>Objetivos</h2><ul className="detail-list">{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>Solución técnica</h2><p>{project.solution}</p></section>
          <section><h2>Mi rol</h2><p>{project.role}</p></section>
          <section className="case-full"><h2>Funcionalidades principales</h2><ul className="detail-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          <section className="case-full case-architecture">
            <h2>Arquitectura técnica</h2>
            <ol>
              {project.architecture.map((node) => <li key={node}><TechnologyIcon name={node.includes("PostGIS") ? "PostgreSQL" : node} /><span>{node}</span></li>)}
            </ol>
            {project.integrations && <ul>{project.integrations.map((item) => <li key={item}><CornerDownRight aria-hidden="true" size={16} />{item}</li>)}</ul>}
          </section>
          <section className="case-full"><h2>Tecnologías utilizadas</h2><Tags items={project.stack} /></section>
          <section><h2>Desafíos técnicos</h2><p>{project.challenge}</p></section>
          <section><h2>{project.status === "En producción" ? "Resultado" : "Aprendizajes y estado"}</h2><p>{project.outcome}</p></section>
        </div>
      </article>
      <div className="case-end">
        <Link className="next-project" href={`/proyectos/${nextProject.slug}`}><span><small>Siguiente proyecto</small><strong>{nextProject.shortName}</strong></span><ArrowRight aria-hidden="true" /></Link>
        <Link className="button button-primary" href="/#contacto">Hablemos <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <RevealOnScroll />
    </main>
  );
}
