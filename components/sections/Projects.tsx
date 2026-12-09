import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { SectionHeading } from "@/components/ui/Primitives";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="proyectos" className="section projects-section" tabIndex={-1}>
      <div className="wrap">
        <SectionHeading label="02 — SELECTED WORK" title="Proyectos seleccionados." description="Una selección de productos, soluciones y desarrollos que reflejan mi evolución como desarrollador de software e inteligencia artificial." />
        <div data-reveal>
          <ProjectFilters cards={projects.map((project) => ({ slug: project.slug, category: project.category, content: <ProjectCard project={project} /> }))} />
        </div>
      </div>
    </section>
  );
}
