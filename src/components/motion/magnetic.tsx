"use client";

import { useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const FOLLOW = "transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)";
const RELEASE = "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)";

/**
 * Pulls its child toward the cursor by (pointer − centre) × (0.3, 0.4), and
 * springs back on leave. Fine pointers only, and off with reduced motion.
 * Plain transforms with CSS transitions: no animation library for a hover.
 */
export function Magnetic({
  children,
  strength = [0.3, 0.4],
}: {
  children: ReactNode;
  strength?: [number, number];
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const active = finePointer && !reduced;

  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    const node = ref.current;
    if (!active || !node || event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = node.getBoundingClientRect();
      const x = (clientX - (rect.left + rect.width / 2)) * strength[0];
      const y = (clientY - (rect.top + rect.height / 2)) * strength[1];
      node.style.transition = FOLLOW;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    node.style.transition = RELEASE;
    node.style.transform = "";
  };

  return (
    <span ref={ref} className="inline-block" onPointerMove={move} onPointerLeave={reset}>
      {children}
    </span>
  );
}
