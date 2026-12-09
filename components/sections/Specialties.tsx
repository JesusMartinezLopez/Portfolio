import { BrainCircuit, CodeXml, Workflow } from "lucide-react";
import { SectionHeading, Tags } from "@/components/ui/Primitives";
import { AIArchitecture, AutomationWorkflow, WebArchitecture } from "@/components/visuals/Diagrams";

const specialties = [
  {
    name: "Artificial Intelligence", theme: "blue", Icon: BrainCircuit, Visual: AIArchitecture,
    description: "Integración de modelos de lenguaje, desarrollo de aplicaciones con IA generativa, procesamiento de respuestas estructuradas y cadenas de ejecución.",
    stack: ["Python", "LangChain", "LLMs", "Pydantic", "LangSmith", "OpenAI", "Claude", "Gemini"],
  },
  {
    name: "Web Development", theme: "violet", Icon: CodeXml, Visual: WebArchitecture,
    description: "Aplicaciones Full Stack, interfaces modernas, APIs, bases de datos y despliegue.",
    stack: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Java", "Python", "PostgreSQL", "Supabase"],
  },
  {
    name: "AI Automation", theme: "orange", Icon: Workflow, Visual: AutomationWorkflow,
    description: "Automatización de procesos, integración de servicios y workflows inteligentes.",
    stack: ["n8n", "JavaScript", "REST APIs", "LLMs", "JSON"],
  },
];

export function Specialties() {
  return (
    <section id="especialidades" className="section wrap" tabIndex={-1}>
      <SectionHeading label="01 — WHAT I DO" title="Tecnología para crear soluciones." description="Mis áreas de especialización y desarrollo profesional." />
      <div className="specialties-grid">
        {specialties.map(({ name, theme, Icon, description, stack, Visual }) => (
          <article data-reveal className={`specialty specialty-${theme} theme-${theme}`} key={name}>
            <div className="specialty-copy"><span className="theme-icon"><Icon size={24} aria-hidden="true" /></span><h3>{name}</h3><p>{description}</p></div>
            <Visual />
            <Tags items={stack} />
          </article>
        ))}
      </div>
    </section>
  );
}
