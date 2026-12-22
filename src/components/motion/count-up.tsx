"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const DURATION_MS = 900;

/**
 * A number that counts up from 0 over ~900ms the first time it scrolls into
 * view. Anything that isn't a plain number (e.g. "AI", "0.944") renders as it
 * is. The server renders the final value, so without JavaScript, with reduced
 * motion on, or after scrolling past it, the figure is simply there.
 */
export function CountUp({ value, className }: { value: number | string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const text = String(value);
  const target = /^\d+$/.test(text) ? Number(text) : null;

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced || target === null || target === 0) return;
    // Already on screen or scrolled past at load: leave the final value.
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.textContent = "0";
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          node.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      node.textContent = text;
    };
  }, [reduced, target, text]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
