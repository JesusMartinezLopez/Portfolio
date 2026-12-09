import type { CSSProperties } from "react";
import { Braces, CodeXml, Database, Globe2, Layers3, Zap } from "lucide-react";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";

export function Connector() {
  return <span aria-hidden="true" className="connector"><i className="looping" /></span>;
}

export function AIArchitecture() {
  const models = ["OpenAI", "Claude", "Gemini"];
  return (
    <div className="diagram ai-diagram" role="img" aria-label="Diagrama conceptual: OpenAI, Claude y Gemini se integran en LangChain para obtener respuestas estructuradas." data-motion-region>
      <div className="ai-inputs" aria-hidden="true">
        {models.map((name) => <div key={name} className="diagram-node"><TechnologyIcon name={name} size={16} />{name}</div>)}
      </div>
      <svg className="ai-diagram-lines" viewBox="0 0 110 120" preserveAspectRatio="none" aria-hidden="true">
        {["M0 19 C66 19 41 60 110 60", "M0 60 H110", "M0 101 C66 101 41 60 110 60"].map((path, index) => (
          <g key={path}><path d={path} /><circle r="3" className="looping" style={{ offsetPath: `path('${path}')`, animationDelay: `${index * -0.85}s` }} /></g>
        ))}
      </svg>
      <div className="diagram-node ai-core" aria-hidden="true"><TechnologyIcon name="LangChain" size={23} />LangChain</div>
      <Connector />
      <div className="diagram-node ai-output" aria-hidden="true"><Braces size={18} /><span>Structured<br />Output</span></div>
    </div>
  );
}

export function WebArchitecture() {
  const layers = [{ label: "Interfaz", Icon: Globe2 }, { label: "API", Icon: CodeXml }, { label: "Datos", Icon: Database }];
  return (
    <div className="diagram web-diagram" role="img" aria-label="Interfaz, API y datos conectados en una aplicación Full Stack.">
      {layers.map(({ label, Icon }, index) => <div key={label} aria-hidden="true" className="web-layer" style={{ "--layer": index } as CSSProperties}><Icon size={16} />{label}</div>)}
    </div>
  );
}

export function AutomationWorkflow() {
  return (
    <div className="diagram automation-diagram" role="img" aria-label="Flujo conceptual de automatización: entrada, ejecución de nodos y salida estructurada." data-motion-region>
      <span className="diagram-node" aria-hidden="true"><Zap size={17} /></span>
      <Connector />
      <span className="diagram-node" aria-hidden="true"><Layers3 size={17} /></span>
      <Connector />
      <span className="diagram-node" aria-hidden="true"><Braces size={17} /></span>
    </div>
  );
}
