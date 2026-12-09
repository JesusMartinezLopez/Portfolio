export const categories = ["Full Stack", "Inteligencia Artificial", "Automatización", "Backend & APIs", "Game Development"] as const;

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: typeof categories[number];
  status: "En producción" | "Proyecto formativo" | "En desarrollo";
  year?: number;
  description: string;
  problem: string;
  objectives: string[];
  solution: string;
  role: string;
  features: string[];
  architecture: string[];
  integrations?: string[];
  stack: string[];
  challenge: string;
  outcome: string;
  url?: string;
  visual: "market" | "workflow" | "llm" | "data" | "game";
};

export const projects: Project[] = [
  {
    slug: "proxifix",
    name: "Proxifix",
    shortName: "Proxifix",
    category: "Full Stack",
    status: "En producción",
    description: "Marketplace de servicios locales para buscar, comparar y contactar con profesionales cerca de ti.",
    problem: "Encontrar profesionales locales suele exigir consultar directorios, recomendaciones personales y perfiles dispersos antes de poder decidir a quién contactar.",
    objectives: ["Centralizar la búsqueda por categoría y ubicación", "Facilitar la comparación y el contacto directo", "Dar a cada profesional un espacio para gestionar su visibilidad"],
    solution: "Construí una plataforma donde los clientes pueden filtrar por municipio, categoría y proximidad. Los perfiles públicos reúnen la información y ofrecen contacto por teléfono o WhatsApp. Un panel privado permite a los profesionales administrar su presencia.",
    role: "Proyecto personal de desarrollo integral. Conceptualización, diseño de producto e interfaces, arquitectura, frontend, backend, bases de datos, integraciones, despliegue y evolución.",
    features: [
      "Registro, autenticación, confirmación de correo y verificación automática de profesionales.",
      "Panel privado, edición de perfiles públicos y gestión de imágenes.",
      "Búsqueda geográfica con filtros por categoría y municipio y consultas de proximidad mediante PostGIS.",
      "Contacto directo por teléfono y WhatsApp.",
      "Planes, suscripciones con Stripe y ordenación según el plan de visibilidad.",
      "Las valoraciones forman parte del alcance del producto. Su estado operativo actual está por confirmar.",
    ],
    architecture: ["Usuario", "Next.js", "Supabase", "PostgreSQL / PostGIS"],
    integrations: ["Stripe · Suscripciones", "Resend · Correo", "Docker · EasyPanel · VPS"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "PostGIS", "Supabase Auth", "Supabase Storage", "Stripe", "Resend", "Docker", "VPS", "EasyPanel"],
    challenge: "Combinar filtros de servicio y ubicación con la búsqueda por proximidad y el orden de visibilidad, manteniendo un recorrido sencillo hasta el contacto.",
    outcome: "Producto digital funcional desplegado en producción. El proyecto abarcó el ciclo completo, desde el diseño y la implementación hasta el despliegue y la evolución.",
    url: "https://proxifix.es",
    visual: "market",
  },
  {
    slug: "ai-workflows",
    name: "AI Workflows — Automatización de solicitudes",
    shortName: "AI Workflows",
    category: "Automatización",
    status: "Proyecto formativo",
    year: 2026,
    description: "Diseño de workflows en n8n para transformar, validar y enriquecer solicitudes con IA.",
    problem: "Las solicitudes pueden llegar con campos, fechas y estructuras diferentes. Las etapas posteriores necesitan datos con un formato consistente.",
    objectives: ["Validar entradas y normalizar estructuras", "Calcular indicadores con JavaScript", "Integrar modelos de lenguaje y obtener salidas estructuradas"],
    solution: "Diseñé flujos en n8n que encadenan nodos de entrada, transformación y validación. Utilicé nodos Code para normalizar fechas y calcular indicadores, y practiqué el consumo de APIs REST y el procesamiento de respuestas de modelos.",
    role: "Diseño e implementación de los workflows y de la lógica JavaScript en ejercicios de formación.",
    features: ["Procesamiento de solicitudes y fechas", "Transformaciones con nodos Code", "Validación de información y cálculo de indicadores", "Consumo de REST APIs e integración de LLMs", "Tratamiento de respuestas estructuradas"],
    architecture: ["Entrada", "Validación", "Transformación", "Procesamiento IA", "Salida JSON"],
    stack: ["n8n", "JavaScript", "REST APIs", "JSON", "LLMs"],
    challenge: "Definir validaciones y transformaciones que respeten el contrato de datos entre los nodos, especialmente cuando un campo llega con un formato inesperado.",
    outcome: "Práctica en diseño de flujos, transformación de datos y tratamiento de respuestas estructuradas en n8n.",
    visual: "workflow",
  },
  {
    slug: "llm-engineering",
    name: "LLM Engineering — Integración de modelos y cadenas de procesamiento",
    shortName: "LLM Engineering",
    category: "Inteligencia Artificial",
    status: "Proyecto formativo",
    year: 2026,
    description: "Integración de modelos de lenguaje, diseño de prompts y validación de salidas con LangChain.",
    problem: "Los modelos generan texto flexible, mientras que las aplicaciones necesitan salidas con un esquema fiable para incorporarlas a su lógica.",
    objectives: ["Integrar modelos de OpenAI, Claude y Gemini", "Componer cadenas reutilizables con LCEL", "Validar respuestas y revisar ejecuciones"],
    solution: "Compuse plantillas, modelos y analizadores de salida con Runnables. En ejercicios como la selección dinámica de departamentos utilicé variables, validación de entradas y esquemas JSON con Pydantic.",
    role: "Implementación de ejercicios de integración, composición de cadenas, validación y depuración.",
    features: ["ChatPromptTemplate, variables dinámicas y MessagesPlaceholder", "Few-Shot Prompting y selección dinámica de departamentos", "Output Parsers, JSON y Pydantic", "LCEL, Runnables, invoke() y batch()", "Trazabilidad y depuración con LangSmith"],
    architecture: ["Input", "Prompt Template", "LLM", "Output Parser", "Validated Output"],
    integrations: ["LangSmith · Trazabilidad de ejecuciones"],
    stack: ["Python", "LangChain", "LangSmith", "Pydantic", "OpenAI", "Claude", "Gemini"],
    challenge: "Controlar entradas y salidas estructuradas y localizar errores entre la plantilla, el proveedor y el análisis de la respuesta.",
    outcome: "Práctica en integración multimodelo, validación de esquemas y diagnóstico de ejecuciones individuales y por lotes.",
    visual: "llm",
  },
  {
    slug: "python-data-apis",
    name: "Python — Data Processing & API Development",
    shortName: "Python · Data & APIs",
    category: "Backend & APIs",
    status: "Proyecto formativo",
    year: 2026,
    description: "Procesamiento de datos, persistencia e integración de APIs con Python.",
    problem: "Consumir una API, trabajar con archivos y almacenar registros requiere conciliar formatos y separar la lógica del manejo de datos.",
    objectives: ["Modelar ejercicios con programación orientada a objetos", "Leer y guardar datos en distintas representaciones", "Practicar el consumo y los fundamentos de las APIs REST"],
    solution: "Desarrollé ejercicios en Python para leer y escribir archivos JSON y CSV, consultar SQLite con SQL y consumir APIs REST. La formación incluyó fundamentos de FastAPI y PostgreSQL y manipulación con NumPy.",
    role: "Desarrollo de ejercicios de programación, persistencia y comunicación con servicios.",
    features: ["Programación orientada a objetos", "Lectura y escritura de JSON y CSV", "Consultas SQL con SQLite", "Consumo de APIs REST y fundamentos de FastAPI", "Fundamentos de PostgreSQL y manipulación con NumPy"],
    architecture: ["Archivos y APIs", "Python / NumPy", "SQLite / SQL", "Salida JSON"],
    stack: ["Python", "FastAPI", "SQLite", "SQL", "JSON", "CSV", "NumPy"],
    challenge: "Convertir formatos de entrada sin perder la estructura y mantener separadas la transformación, la persistencia y la comunicación con APIs.",
    outcome: "Consolidación de fundamentos para tareas de integración, persistencia y procesamiento de datos.",
    visual: "data",
  },
  {
    slug: "inazuma-eleven-tcg",
    name: "Inazuma Eleven TCG",
    shortName: "Inazuma Eleven TCG",
    category: "Game Development",
    status: "En desarrollo",
    description: "Proyecto personal e independiente de cartas estratégicas para PC y móvil, inspirado en Inazuma Eleven.",
    problem: "El diseño de un juego por turnos requiere coherencia entre las reglas, el estado de cada carta y las acciones disponibles en pantalla.",
    objectives: ["Modelar cartas, entidades y estados", "Diseñar una lógica de turnos que permita ampliar las reglas", "Explorar una interfaz adaptable a PC y móvil"],
    solution: "El proyecto trabaja el modelado de cartas con C# y ScriptableObjects en Unity y explora cómo organizar el estado de partida, la validación de reglas y la interfaz.",
    role: "Diseño y desarrollo de un proyecto personal, independiente y no oficial.",
    features: ["Sistemas trabajados: mazos, alineaciones, turnos de ataque y defensa, puntuación, energía y afinidades.", "Mecánicas contempladas en el desarrollo: acciones especiales, supertécnicas combinadas, temporizadores, sustituciones, animaciones y tablero interactivo."],
    architecture: ["Cartas", "Estado de partida", "Reglas y turnos", "Interfaz de juego"],
    stack: ["Unity", "C#", "ScriptableObjects", "Testing"],
    challenge: "Diseñar reglas, estados y acciones que puedan verificarse de forma independiente de su representación visual.",
    outcome: "Proyecto en desarrollo orientado al diseño de sistemas, la gestión de estados y la validación de reglas.",
    visual: "game",
  },
];
