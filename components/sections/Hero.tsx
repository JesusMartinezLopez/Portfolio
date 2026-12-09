import type { CSSProperties } from "react";
import { ArrowDown, ArrowDownRight, MapPin } from "lucide-react";
import { HeroTechnologyVisual } from "@/components/hero/HeroTechnologyVisual";
import { TechnologyMarquee } from "@/components/hero/TechnologyMarquee";
import { DownloadCV, SocialLinks } from "@/components/ui/Primitives";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="nombre" data-motion-region tabIndex={-1}>
      <div className="hero-field">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="availability intro-in"><span className="looping" aria-hidden="true" />{portfolio.availability}</p>
            <p className="hero-greeting intro-in" style={{ "--step": 1 } as CSSProperties}>¡Hola! Soy</p>
            <h1 id="nombre" className="intro-in" style={{ "--step": 2 } as CSSProperties}>Jesús Martínez{" "}<br />López<span>.</span></h1>
            <p className="hero-title intro-in" style={{ "--step": 3 } as CSSProperties}>{portfolio.title}</p>
            <p className="hero-description intro-in" style={{ "--step": 4 } as CSSProperties}>{portfolio.description}</p>
            <div className="button-row hero-actions intro-in" style={{ "--step": 5 } as CSSProperties}>
              <a className="button button-primary" href="#proyectos">Descubre mi trabajo <ArrowDownRight size={19} aria-hidden="true" /></a>
              <DownloadCV />
            </div>
            <div className="hero-meta intro-in" style={{ "--step": 6 } as CSSProperties}>
              <SocialLinks />
              <span className="hero-location"><MapPin aria-hidden="true" size={16} />{portfolio.location}</span>
            </div>
          </div>
          <HeroTechnologyVisual />
        </div>
      </div>
      <TechnologyMarquee />
      <div className="wrap scroll-cue-wrap"><a className="scroll-cue" href="#especialidades"><ArrowDown className="looping" size={17} aria-hidden="true" /> Descubre más sobre mí</a></div>
    </section>
  );
}
