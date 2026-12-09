import { Award, BookOpen, Braces, BriefcaseBusiness, BrainCircuit, CodeXml, Compass, Database, Gamepad2, GraduationCap, Languages, Layers3, Server, Workflow } from "lucide-react";
import { SectionHeading, Tags } from "@/components/ui/Primitives";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import { about, certifications, complementary, education, experience } from "@/data/profile";
import { technologyGroups } from "@/data/technologies";

export function About() {
  return (
    <section id="sobre-mi" className="section wrap" tabIndex={-1}>
      <SectionHeading label="03 — ABOUT ME" title="Más allá del código." />
      <div className="about-grid" data-reveal>
        <div className="about-copy">{about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="about-values">
          <div className="about-value theme-blue"><span className="theme-icon"><Compass size={23} aria-hidden="true" /></span><h3>Mentalidad de producto</h3><p>Entender el problema y cuidar cada decisión, desde la arquitectura hasta la experiencia de usuario.</p></div>
          <div className="about-value theme-violet"><span className="theme-icon"><Braces size={23} aria-hidden="true" /></span><h3>Calidad del código</h3><p>Resolver problemas con atención al detalle y dejar una base que el equipo pueda mantener.</p></div>
          <div className="about-value theme-orange"><span className="theme-icon"><BookOpen size={23} aria-hidden="true" /></span><h3>Aprendizaje continuo</h3><p>Explorar herramientas, adaptarme a nuevos retos y trasladar lo aprendido a proyectos prácticos.</p></div>
        </div>
      </div>
    </section>
  );
}

const groupIcons = [CodeXml, BrainCircuit, Workflow, Server, Database, Layers3, Gamepad2];

export function Skills() {
  return (
    <section id="stack" className="section stack-section" tabIndex={-1}>
      <div className="wrap">
        <SectionHeading label="04 — TECHNOLOGY STACK" title="Tecnologías con las que trabajo." description="Un ecosistema de herramientas y tecnologías que me permite construir soluciones de software, inteligencia artificial y automatización." />
        <div className="stack-grid">
          {technologyGroups.map(({ title, theme, items }, index) => {
            const Icon = groupIcons[index];
            return (
              <article data-reveal className={`stack-card theme-${theme}`} key={title}>
                <h3><span className="theme-icon"><Icon size={20} aria-hidden="true" /></span>{title}</h3>
                <ul>{items.map((name) => <li key={name}><TechnologyIcon name={name} size={19} /><span>{name}</span></li>)}</ul>
              </article>
            );
          })}
          <article data-reveal className="stack-card learning-card theme-blue">
            <h3><span className="theme-icon"><BookOpen size={20} aria-hidden="true" /></span>En formación</h3>
            <p><TechnologyIcon name="LangGraph" /> <strong>LangGraph</strong></p>
            <p>Aprendizaje en curso.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experiencia" className="section wrap" tabIndex={-1}>
      <SectionHeading label="05 — EXPERIENCE" title="Mi trayectoria profesional." />
      <ol className="timeline">
        {experience.map(({ company, location, role, period, points, stack }) => (
          <li key={company} data-reveal>
            <span className="timeline-pin" aria-hidden="true"><BriefcaseBusiness size={18} /></span>
            <div className="timeline-date"><span>{period}</span><small>{location}</small></div>
            <article className="timeline-card">
              <h3>{company}</h3><p className="timeline-role">{role}</p>
              <ul className="detail-list">{points.map((point) => <li key={point}>{point}</li>)}</ul>
              <Tags items={stack} />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  return (
    <section id="formacion" className="section education-section" tabIndex={-1}>
      <div className="wrap">
        <SectionHeading label="06 — EDUCATION & CERTIFICATIONS" title="Aprendizaje y evolución constante." />
        <div className="education-grid">
          <article className="education-card theme-blue" data-reveal>
            <h3><span className="theme-icon"><GraduationCap size={22} aria-hidden="true" /></span>Formación académica</h3>
            <ul>{education.map(({ title, place, period }) => <li key={title}><strong>{title}</strong><span>{place} · {period}</span></li>)}</ul>
          </article>
          <article className="education-card theme-violet" data-reveal>
            <h3><span className="theme-icon"><BrainCircuit size={22} aria-hidden="true" /></span>Formación complementaria en IA</h3>
            <ul>{complementary.map(({ title, detail }) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}</ul>
          </article>
          <article className="education-card certifications-card theme-orange" data-reveal>
            <h3><span className="theme-icon"><Award size={22} aria-hidden="true" /></span>Certificaciones</h3>
            <ul>{certifications.map(({ title, issuer, year }) => <li key={title}><strong>{title}</strong><span>{issuer} · {year}</span></li>)}</ul>
          </article>
          <article className="education-card theme-teal" data-reveal>
            <h3><span className="theme-icon"><Languages size={22} aria-hidden="true" /></span>Idiomas</h3>
            <ul><li><strong>Español</strong><span>Nativo</span></li><li><strong>Inglés</strong><span>B1 · Certificado por la Universidad de Cambridge</span></li></ul>
          </article>
        </div>
      </div>
    </section>
  );
}
