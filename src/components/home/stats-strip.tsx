"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export type Stat = {
  /** A number counts up from 0; text is shown as is. */
  value: number | string;
  label: string;
};

/**
 * Four figures between hairlines. Numeric values count up the first time the
 * strip scrolls into view; the server renders the final values, so without
 * JavaScript (or with reduced motion) the numbers are simply there.
 */
export function StatsStrip({ stats }: { stats: Stat[] }) {
  const scope = useRef<HTMLDListElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = scope.current;
    if (!root || reduced) return;

    const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    if (counters.length === 0) return;

    // Already scrolled past (e.g. a reload halfway down): leave the totals.
    if (root.getBoundingClientRect().bottom < 0) return;

    counters.forEach((node) => (node.textContent = "0"));

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        counters.forEach((node) => {
          const target = Number(node.dataset.count);
          node.textContent = String(Math.round(target * eased));
        });
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      counters.forEach((node) => (node.textContent = node.dataset.count ?? ""));
    };
  }, [reduced]);

  return (
    <section aria-label="At a glance" className="relative">
      <div className="shell">
        <dl ref={scope} className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                // Label first in the DOM (dt before dd), value first on screen.
                "flex flex-col-reverse justify-end gap-2 px-4 py-8 sm:px-8 sm:py-10",
                index % 2 === 1 && "border-l border-line",
                index >= 2 && "border-t border-line lg:border-t-0",
                index === 2 && "lg:border-l",
              )}
            >
              <dt className="text-sm text-fg-subtle">{stat.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-none tracking-[-0.04em] text-fg tabular">
                {typeof stat.value === "number" ? (
                  <span data-count={stat.value}>{stat.value}</span>
                ) : (
                  stat.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
