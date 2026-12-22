"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * An endless strip whose speed follows the scroll.
 *
 * The track holds the content twice and slides left at 1px per frame, plus
 * |scroll velocity| × 0.6 (velocity eased at 0.1), wrapping by half its width.
 * The loop runs only while the strip is on screen. Static with reduced
 * motion on.
 *
 * Decorative: hidden from assistive tech, so whatever it lists must also be
 * readable somewhere else on the page.
 */
export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = track.current;
    if (!node || reduced) return;

    let offset = 0;
    let velocity = 0;
    let lastY = window.scrollY;
    let half = node.scrollWidth / 2;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      velocity += (y - lastY - velocity) * 0.1;
      lastY = y;
      offset -= 1 + Math.abs(velocity) * 0.6;
      if (-offset > half) offset += half;
      node.style.transform = `translate3d(${offset}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      half = node.scrollWidth / 2;
    });
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (entry.isIntersecting) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    });
    ro.observe(node);
    io.observe(node);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      node.style.transform = "";
    };
  }, [reduced]);

  return (
    <div aria-hidden className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0">{children}</div>
      </div>
    </div>
  );
}
