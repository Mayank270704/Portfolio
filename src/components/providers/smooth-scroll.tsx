"use client";

import { useEffect } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Lenis smooth scrolling for mouse and trackpad, plus the header's scroll
 * progress line.
 *
 * Lenis is skipped entirely for touch input (it leaves native touch scrolling
 * alone anyway) and for reduced motion, so phones never download it. Nothing
 * on the page is scroll-scrubbed, so Lenis runs on its own frame loop with no
 * ScrollTrigger bridge.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const smooth = finePointer && !reduced;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("motion-ready", !reduced);

    // Written on every scroll event, and a custom property on :root
    // invalidates style for everything that reads it. Three decimals is finer
    // than the 1px progress bar can show, and skipping unchanged values means
    // most scroll events write nothing at all.
    let lastProgress = "";
    let progressMax = Math.max(0, root.scrollHeight - window.innerHeight);
    const measure = () => {
      progressMax = Math.max(0, root.scrollHeight - window.innerHeight);
    };
    const writeProgress = () => {
      const value = (progressMax > 0 ? window.scrollY / progressMax : 0).toFixed(3);
      if (value === lastProgress) return;
      lastProgress = value;
      root.style.setProperty("--scroll-progress", value);
    };
    const onResize = () => {
      measure();
      writeProgress();
    };

    // The document grows after first paint (fonts, images), so the cached
    // maximum is refreshed whenever the body changes size.
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);

    writeProgress();
    window.addEventListener("scroll", writeProgress, { passive: true });
    window.addEventListener("resize", onResize);

    let destroyLenis: (() => void) | undefined;
    let cancelled = false;

    if (smooth) {
      void import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const header = parseFloat(getComputedStyle(root).getPropertyValue("--header-h")) || 4.5;
        const lenis = new Lenis({
          autoRaf: true,
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          syncTouch: false,
          // In-page links (the hero's "See selected work") glide too, and stop
          // clear of the fixed header.
          anchors: { offset: -header * 16 },
        });
        destroyLenis = () => lenis.destroy();
      });
    }

    return () => {
      cancelled = true;
      destroyLenis?.();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", writeProgress);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced, smooth]);

  return null;
}
