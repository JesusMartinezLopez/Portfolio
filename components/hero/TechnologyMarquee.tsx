import { marqueeTechnologies } from "@/data/technologies";
import { AnimationToggle } from "@/components/ui/AnimationControls";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";

export function TechnologyMarquee() {
  return (
    <div className="technology-strip" data-motion-region>
      <div className="wrap strip-inner">
        <span className="strip-label">TECNOLOGÍAS</span>
        <div className="marquee" role="region" aria-label="Logotipos de tecnologías destacadas" tabIndex={0}>
          <div className="marquee-track looping">
            {[false, true].map((duplicate) => (
              <ul key={String(duplicate)} className="marquee-group" aria-label={duplicate ? undefined : "Tecnologías destacadas"} aria-hidden={duplicate || undefined}>
                {marqueeTechnologies.map((name) => <li key={name}><TechnologyIcon name={name} size={22} /> {name}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <AnimationToggle />
      </div>
    </div>
  );
}
