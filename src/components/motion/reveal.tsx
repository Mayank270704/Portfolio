"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  threshold?: number;
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Fades its `[data-reveal]` children up the first time they scroll into view.
 * Each one waits `delay + index × stagger`, or `delay + data-reveal-delay`
 * when it sets that attribute.
 *
 * Content is visible by default, in the server HTML and before hydration. A
 * block is only "armed" (hidden, waiting to be revealed) if it starts below
 * the fold, and arming happens in a layout effect, before the hydrated frame
 * is painted, so the visitor never sees it vanish. Anything already on screen
 * at load is never hidden, so it can never delay Largest Contentful Paint
 * while JavaScript loads.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  stagger = 0.08,
  threshold = 0.15,
}: RevealProps) {
  const scope = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = scope.current;
    if (!root || !document.documentElement.classList.contains("motion-ready")) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!targets.length) return;

    // Already in view: leave it alone.
    if (root.getBoundingClientRect().top < window.innerHeight) return;

    root.setAttribute("data-reveal-armed", "");

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)) {
          return;
        }
        observer.disconnect();
        targets.forEach((node, index) => {
          // A target can set its own offset (cards stagger odd/even, not in sequence).
          const own = node.dataset.revealDelay;
          node.style.transitionDelay = `${delay + (own !== undefined ? Number(own) : index * stagger)}s`;
          node.setAttribute("data-reveal-visible", "");
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [delay, stagger, threshold]);

  return (
    <Tag ref={scope} className={cn(className)}>
      {children}
    </Tag>
  );
}
