export function publicPath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

export const portfolio = {
  name: "Jesús Martínez López",
  title: "Full Stack & AI Developer",
  location: "Albacete, España",
  email: "jesusmartinezafellay@gmail.com",
  availability: "Disponible para nuevos retos profesionales",
  description: "Combino el desarrollo de software con la inteligencia artificial para construir aplicaciones modernas, automatizaciones inteligentes y soluciones digitales que resuelven problemas reales.",
  seoDescription: "Portfolio de Jesús Martínez López, desarrollador Full Stack e Inteligencia Artificial especializado en desarrollo web, integración de modelos LLM y automatización de procesos.",
  cv: "/cv/CV_Jesus_Martinez_Lopez.pdf",
  socials: {
    github: "https://github.com/JesusMartinezLopez",
    linkedin: "https://www.linkedin.com/in/jesus-martinez-lopez-123373261/",
  },
};

export const navigation = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "experiencia", label: "Experiencia" },
] as const;
