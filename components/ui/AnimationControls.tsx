"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function AnimationToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-motion-paused", paused);
    return () => document.documentElement.removeAttribute("data-motion-paused");
  }, [paused]);

  const Icon = paused ? Play : Pause;
  return (
    <button type="button" className="icon-button motion-toggle" aria-label="Pausar animaciones" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      <Icon aria-hidden="true" size={15} />
    </button>
  );
}

export function RevealOnScroll() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = marker.current?.parentElement;
    const entries = root?.querySelectorAll("[data-reveal], [data-motion-region]");
    if (!entries) return;

    const observer = new IntersectionObserver((changes) => {
      for (const change of changes) {
        if (change.target.hasAttribute("data-motion-region")) {
          change.target.toggleAttribute("data-out-of-view", !change.isIntersecting);
        }
        if (change.isIntersecting && change.target.hasAttribute("data-reveal")) {
          change.target.classList.add("revealed");
          if (!change.target.hasAttribute("data-motion-region")) observer.unobserve(change.target);
        }
      }
    }, { rootMargin: "0px 0px -24px", threshold: 0.06 });
    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return <span hidden ref={marker} />;
}
