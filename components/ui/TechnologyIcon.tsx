import { Box, Braces, Code2, Database, Network, Sparkles, Terminal, Workflow } from "lucide-react";
import {
  siClaude, siCss, siDocker, siDotnet, siFastapi, siGit, siGooglegemini, siHibernate,
  siHtml5, siJavascript, siLangchain, siLanggraph, siN8n, siNextdotjs, siNumpy,
  siOpenjdk, siPhp, siPostgresql, siPydantic, siPython, siReact, siResend, siSqlite,
  siStripe, siSupabase, siTailwindcss, siTypescript, siUnity, siWordpress,
  type SimpleIcon,
} from "simple-icons";

const logos: Record<string, SimpleIcon> = {
  React: siReact, "Next.js": siNextdotjs, Python: siPython, TypeScript: siTypescript,
  n8n: siN8n, LangChain: siLangchain, LangGraph: siLanggraph, Supabase: siSupabase,
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, "Tailwind CSS": siTailwindcss,
  Java: siOpenjdk, PHP: siPhp, "C#": siDotnet, ".NET MAUI": siDotnet, FastAPI: siFastapi,
  Hibernate: siHibernate, Claude: siClaude, Gemini: siGooglegemini, Pydantic: siPydantic,
  PostgreSQL: siPostgresql, SQLite: siSqlite, NumPy: siNumpy, Git: siGit, Docker: siDocker,
  Stripe: siStripe, Resend: siResend, WordPress: siWordpress, Unity: siUnity,
};

const colors: Record<string, string> = {
  React: "#087E9C", JavaScript: "#9B7500", Supabase: "#168253", LangChain: "#176459",
  n8n: "#CB3258", Claude: "#B44D30",
};

const symbols = {
  OpenAI: Sparkles, "Prompt Engineering": Sparkles, "Structured Outputs": Braces,
  JSON: Braces, SQL: Database, PostGIS: Database, CSV: Database, Webhooks: Network,
  "REST APIs": Network, LangSmith: Network, Workflows: Workflow,
  "Visual Studio Code": Terminal, VPS: Box, EasyPanel: Box,
};

export function TechnologyIcon({ name, size = 20 }: { name: string; size?: number }) {
  const logo = logos[name];
  if (logo) {
    return (
      <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill={colors[name] ?? ("#" + logo.hex)}>
        <path d={logo.path} />
      </svg>
    );
  }
  const Icon = symbols[name as keyof typeof symbols] ?? Code2;
  return <Icon aria-hidden="true" size={size} strokeWidth={1.7} />;
}
