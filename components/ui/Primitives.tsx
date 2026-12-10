import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { siGithub } from "simple-icons";
import { portfolio, publicPath } from "@/data/portfolio";

export function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span aria-hidden="true" />{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Tecnologías">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function DownloadCV() {
  return <a className="button button-outline" href={publicPath(portfolio.cv)} download><ArrowDownToLine size={17} aria-hidden="true" /> Descargar CV</a>;
}

export function Brand({ href = "/#inicio" }: { href?: string }) {
  return <Link href={href} className="brand" aria-label="JM. — Inicio">JM<span>.</span></Link>;
}

export function SocialLinks({ includeEmail = true }: { includeEmail?: boolean }) {
  return (
    <div className="social-links">
      {portfolio.socials.github && (
        <a className="icon-button" href={portfolio.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>
        </a>
      )}
      {portfolio.socials.linkedin && (
        <a className="icon-button" href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 10h4v11H3V10Zm7 0h3.8v1.5h.06a4.17 4.17 0 0 1 3.72-1.85C21 9.65 22 11.8 22 14.6V21h-4v-5.67c0-1.35-.03-2.85-1.86-2.85-1.86 0-2.14 1.45-2.14 2.75V21h-4V10Z" /></svg>
        </a>
      )}
      {includeEmail && <a className="icon-button" href={`mailto:${portfolio.email}`} aria-label="Enviar email"><Mail size={18} aria-hidden="true" /></a>}
    </div>
  );
}

export function ExternalLink({ url, children }: { url: string; children: string }) {
  return <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}
