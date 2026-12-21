"use client";

import { useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const FOLLOW = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
const RELEASE = "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)";

/**
 * Pulls its child a little toward the cursor, and springs back on leave.
 * Plain transforms with CSS transitions: no animation library on the critical
 * path for a hover effect.
 */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();
  const active = finePointer && !reduced;

  const move = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current;
    if (!active || !node) return;
    const { clientX, clientY } = event;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = node.getBoundingClientRect();
      const x = (clientX - (rect.left + rect.width / 2)) * strength;
      const y = (clientY - (rect.top + rect.height / 2)) * strength;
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
    <span ref={ref} className="inline-block" onMouseMove={move} onMouseLeave={reset}>
      {children}
    </span>
  );
}
