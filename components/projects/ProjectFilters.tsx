"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { categories, type Project } from "@/data/projects";

type Card = { slug: string; category: Project["category"]; content: ReactNode };
const filters = ["Todos", ...categories] as const;

export function ProjectFilters({ cards }: { cards: Card[] }) {
  const [selection, setSelection] = useState<typeof filters[number] | null>(null);
  const filter = selection ?? "Todos";
  const reduced = useReducedMotion();
  const visible = filter === "Todos" ? cards : cards.filter((project) => project.category === filter);
  const canAnimate = !reduced && typeof document !== "undefined" && !document.documentElement.hasAttribute("data-motion-paused");

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrar proyectos">
        {filters.map((name) => <button key={name} type="button" aria-pressed={filter === name} aria-controls="resultados-proyectos" onClick={() => setSelection(name)}>{name}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length === 1 ? "1 proyecto" : `${visible.length} proyectos`}</p>
      <motion.div
        id="resultados-proyectos"
        key={filter}
        className="project-grid"
        initial={selection && canAnimate ? { opacity: 0.25, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
      >
        {visible.map(({ slug, content }) => <div key={slug} className={slug === "proxifix" ? "project-wide" : undefined}>{content}</div>)}
      </motion.div>
    </>
  );
}
