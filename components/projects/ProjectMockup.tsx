import { ArrowDown, Braces, CodeXml, Database, Droplet, FileJson, Flame, Leaf, MapPin, Search, ShieldCheck, Wrench, Zap } from "lucide-react";
import { Connector } from "@/components/visuals/Diagrams";
import { TechnologyIcon } from "@/components/ui/TechnologyIcon";
import type { Project } from "@/data/projects";

function Marketplace() {
  const services = [{ name: "Fontanería", Icon: Droplet }, { name: "Electricidad", Icon: Zap }, { name: "Reformas", Icon: Wrench }, { name: "Jardinería", Icon: Leaf }];
  return (
    <div className="market-devices" aria-hidden="true">
      <div className="market-browser">
        <div className="browser-bar"><span /><span /><span /><b>proxifix.es</b></div>
        <div className="market-nav"><strong>proxi<span>fix.</span></strong><span>Profesionales</span></div>
        <div className="market-screen">
          <div className="market-screen-copy"><small><MapPin size={11} /> Servicios cerca de ti</small><strong>Encuentra al<br />profesional adecuado<span>.</span></strong></div>
          <div className="market-search"><Search size={14} /> ¿Qué servicio necesitas? <span>Buscar</span></div>
          <div className="market-services">{services.map(({ name, Icon }) => <span key={name}><Icon size={16} />{name}</span>)}</div>
        </div>
      </div>
      <div className="market-phone">
        <div className="phone-notch" /><strong>proxifix<span>.</span></strong><span>Servicios cerca de ti</span>
        <div><Search size={11} /> Buscar servicio</div>
        {services.slice(0, 3).map(({ name, Icon }) => <p key={name}><Icon size={12} />{name}</p>)}
      </div>
    </div>
  );
}

function Flow({ llm }: { llm: boolean }) {
  const nodes = llm
    ? [{ label: "Prompt", icon: "Prompt Engineering" }, { label: "LLM", icon: "LangChain" }, { label: "Parser", icon: "Structured Outputs" }]
    : [{ label: "Entrada", icon: "Webhooks" }, { label: "Validar", icon: "JSON" }, { label: "Procesar", icon: "n8n" }, { label: "Salida", icon: "Structured Outputs" }];
  return (
    <div className="mock-flow" aria-hidden="true">
      <div className="mock-flow-nodes">
        {nodes.map(({ label, icon }, index) => (
          <div className="mock-flow-item" key={label}>
            {index > 0 && <Connector />}
            <div className="mock-node"><TechnologyIcon name={icon} size={23} /><span>{label}</span></div>
          </div>
        ))}
      </div>
      {llm && <div className="llm-trace"><span><CodeXml size={15} /> LangSmith</span><ArrowDown size={16} /><code><ShieldCheck size={15} /> {"{ valid: true }"}</code></div>}
    </div>
  );
}

function DataVisual() {
  return (
    <div className="data-visual" aria-hidden="true">
      <div className="data-editor"><span><TechnologyIcon name="Python" size={16} /> transform.py</span>
        <code><b>from</b> pipeline <b>import</b> normalize<br /><br />records = read_csv(<em>&quot;data.csv&quot;</em>)<br />output = normalize(records)<br />write_json(output)</code>
      </div>
      <div className="data-cards"><span><Database size={16} /> SQLite</span><span><FileJson size={16} /> JSON</span><span><Braces size={16} /> REST API</span></div>
    </div>
  );
}

function GameVisual() {
  const cards = [{ Icon: Zap, theme: "electric" }, { Icon: Flame, theme: "fire" }, { Icon: Leaf, theme: "leaf" }];
  return (
    <div className="game-visual" aria-hidden="true">
      <div className="game-pitch"><i /><i /><i /></div>
      <div className="game-hand">
        {cards.map(({ Icon, theme }) => <div key={theme} className={`game-card ${theme}`}><i /><Icon size={26} /><span>◆ ◆ ◇</span></div>)}
      </div>
    </div>
  );
}

const descriptions = {
  market: "Mockup de Proxifix en navegador y móvil, con búsqueda y categorías de servicios.",
  workflow: "Flujo conceptual de n8n con entrada, validación, procesamiento y salida.",
  llm: "Cadena conceptual de prompt, modelo y parser, con trazabilidad en LangSmith.",
  data: "Ejemplo conceptual de transformación en Python a partir de CSV, con SQLite, JSON y REST API.",
  game: "Tablero conceptual con cartas abstractas e indicadores de energía.",
};

export function ProjectMockup({ visual }: { visual: Project["visual"] }) {
  return (
    <figure className={`project-mockup mockup-${visual}`} aria-label={descriptions[visual]} data-motion-region>
      {visual === "market" && <Marketplace />}
      {visual === "workflow" && <Flow llm={false} />}
      {visual === "llm" && <Flow llm />}
      {visual === "data" && <DataVisual />}
      {visual === "game" && <GameVisual />}
      <figcaption>Representación conceptual</figcaption>
    </figure>
  );
}
