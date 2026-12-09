import type { CSSProperties } from "react";
import { CodeXml, Orbit } from "lucide-react";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import { NetworkDepth } from "./NetworkDepth";

const nodes = [
  { name: "React", detail: "Frontend", x: 24, y: 23, color: "#0D83A6", line: "M144 106 C144 168 270 145 300 230" },
  { name: "Next.js", detail: "Full Stack", x: 72, y: 20, color: "#343F52", line: "M432 92 C433 162 310 153 300 230" },
  { name: "Python", detail: "Development", x: 16, y: 52, color: "#3776AB", line: "M96 239 C170 239 174 211 300 230" },
  { name: "n8n", detail: "Automation", x: 84, y: 49, color: "#CB3258", line: "M504 225 C449 222 408 263 300 230" },
  { name: "Supabase", detail: "Backend", x: 26, y: 77, color: "#15865A", line: "M156 354 C155 293 264 322 300 230" },
  { name: "LangChain", detail: "AI Engineering", x: 75, y: 78, color: "#176459", line: "M450 359 C434 288 345 307 300 230" },
];

export function HeroTechnologyVisual() {
  return (
    <figure className="network intro-in" style={{ "--step": 2 } as CSSProperties} aria-label="Red tecnológica. React, Next.js, Python, n8n, Supabase y LangChain se conectan con el perfil Web y AI Engineering de Jesús Martínez." data-motion-region>
      <NetworkDepth>
        <div className="network-glow looping" />
        <div className="network-caption"><Orbit size={15} /> ECOSISTEMA TECNOLÓGICO</div>
        <div className="network-guide guide-top" /><div className="network-guide guide-bottom" />
        <div className="network-cross cross-a">+</div><div className="network-cross cross-b">+</div>
        <svg className="network-connections" viewBox="0 0 600 460" preserveAspectRatio="none" focusable="false">
          <ellipse cx="300" cy="230" rx="217" ry="113" transform="rotate(-16 300 230)" className="orbit" />
          <ellipse cx="300" cy="230" rx="181" ry="133" transform="rotate(22 300 230)" className="orbit orbit-dashed" />
          <circle cx="300" cy="230" r="118" className="orbit" />
          {nodes.map((node, index) => (
            <g key={node.name} className={`network-line connection-${index}`} style={{ "--node": node.color } as CSSProperties}>
              <path d={node.line} />
              <circle r="3" cx="0" cy="0" className="network-particle looping" style={{ offsetPath: `path('${node.line}')`, animationDelay: `${index * -1.11}s` }} />
            </g>
          ))}
          <circle cx="354" cy="113" r="4" className="orbit-dot" /><circle cx="233" cy="330" r="3" className="orbit-dot" />
          <circle cx="113" cy="324" r="2" className="orbit-dot" /><circle cx="508" cy="135" r="2" className="orbit-dot" />
        </svg>
        <div className="network-center">
          <div className="network-identity looping">
            <span className="network-code"><CodeXml size={24} strokeWidth={2} /></span>
            <span><strong>Jesús Martínez</strong><small>Web + AI Engineering</small></span>
          </div>
        </div>
        {nodes.map((node, index) => (
          <div key={node.name} className={`network-position position-${index}`} style={{ "--x": `${node.x}%`, "--y": `${node.y}%`, "--delay": `${index * -0.83}s`, "--node": node.color } as CSSProperties}>
            <div className="network-card looping">
              <span className="network-icon"><TechnologyIcon name={node.name} size={22} /></span>
              <span><strong>{node.name}</strong><small>{node.detail}</small></span>
            </div>
          </div>
        ))}
        <div className="network-legend"><span /> WEB DEVELOPMENT <i /> ARTIFICIAL INTELLIGENCE</div>
      </NetworkDepth>
    </figure>
  );
}
