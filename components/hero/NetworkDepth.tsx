"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

export function NetworkDepth({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const spring = { stiffness: 120, damping: 22 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse" || document.documentElement.hasAttribute("data-motion-paused")) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 7);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <div aria-hidden="true" onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="network-board" style={reducedMotion ? undefined : { x, y }}>{children}</motion.div>
    </div>
  );
}
