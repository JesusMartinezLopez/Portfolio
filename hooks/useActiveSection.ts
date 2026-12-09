"use client";

import { useEffect, useState } from "react";

const ids = ["inicio", "especialidades", "proyectos", "sobre-mi", "stack", "experiencia", "formacion", "contacto"];

export function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = enabled ? ids.map((id) => document.getElementById(id)).filter((node) => node !== null) : [];
    let frame = 0;
    const update = () => {
      setScrolled(window.scrollY > 8);
      const marker = Math.min(window.innerHeight * 0.33, 210);
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= marker);
      setActive(current?.id ?? "");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);
  return { active, scrolled };
}
