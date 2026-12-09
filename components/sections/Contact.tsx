import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { DownloadCV, SectionHeading, SocialLinks } from "@/components/ui/Primitives";
import { portfolio } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contacto" className="section wrap" tabIndex={-1}>
      <div className="contact-panel" data-reveal>
        <div>
          <SectionHeading label="07 — LET'S CONNECT" title="Construyamos algo juntos." description="Estoy abierto a nuevas oportunidades profesionales, colaboraciones y proyectos relacionados con el desarrollo de software, la inteligencia artificial y la automatización." />
          <DownloadCV />
        </div>
        <div className="contact-card">
          <span className="theme-icon"><Mail size={24} aria-hidden="true" /></span>
          <h3>{portfolio.name}</h3>
          <a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          <p><MapPin size={16} aria-hidden="true" /> {portfolio.location}</p>
          <p className="contact-availability"><span aria-hidden="true" /> Abierto a oportunidades profesionales</p>
          <div className="button-row"><a className="button button-primary" href={`mailto:${portfolio.email}`}>Enviar email <ArrowUpRight size={17} aria-hidden="true" /></a><CopyEmailButton email={portfolio.email} /></div>
          <SocialLinks includeEmail={false} />
        </div>
      </div>
    </section>
  );
}
