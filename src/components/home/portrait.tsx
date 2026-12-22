"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { PORTRAIT_ASSET } from "@/data/profile";

interface PortraitProps {
  /** Resolved on the server: is the real cutout present under `public/`? */
  available: boolean;
  alt: string;
}

/**
 * The hero portrait.
 *
 * No halo or frame: the liquid shows around the cutout. By default the figure
 * takes the liquid's colour (`mix-blend-mode: luminosity`) and turns back to
 * natural colour on hover. The bottom crop dissolves into the page ground.
 *
 * On a fine pointer it drifts a few pixels with the cursor, inertially, so it
 * reads as depth rather than as an image chasing the mouse.
 */
export function Portrait({ available, alt }: PortraitProps) {
  const scope = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();
  const interactive = finePointer && !reduced;

  useEffect(() => {
    const subject = scope.current?.querySelector<HTMLElement>("[data-portrait-subject]");
    if (!interactive || !subject) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    // GSAP is only needed for this desktop-only effect, so it is loaded here
    // rather than shipped to every visitor up front.
    void import("@/lib/gsap").then(({ gsap }) => {
      if (cancelled) return;

      // quickTo keeps one interpolating tween per property instead of spawning
      // a new tween on every pointer event.
      const toX = gsap.quickTo(subject, "x", { duration: 0.9, ease: "power3.out" });
      const toY = gsap.quickTo(subject, "y", { duration: 0.9, ease: "power3.out" });
      const toRotate = gsap.quickTo(subject, "rotate", { duration: 1.3, ease: "power3.out" });

      let frame = 0;
      let pointer = { x: 0, y: 0 };

      const render = () => {
        frame = 0;
        toX(pointer.x * 18);
        toY(pointer.y * 12);
        toRotate(pointer.x * 1.1);
      };

      const onMove = (event: PointerEvent) => {
        pointer = {
          x: (event.clientX / window.innerWidth) * 2 - 1,
          y: (event.clientY / window.innerHeight) * 2 - 1,
        };
        if (!frame) frame = requestAnimationFrame(render);
      };

      const onLeave = () => {
        pointer = { x: 0, y: 0 };
        if (!frame) frame = requestAnimationFrame(render);
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);

      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        gsap.set(subject, { x: 0, y: 0, rotate: 0 });
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [interactive]);

  return (
    <div ref={scope} className="relative mx-auto w-full max-w-[30rem]">
      <div className="relative aspect-[1/1.12] w-full">
        <div
          data-portrait-subject
          data-hero-portrait
          className="absolute inset-0 mix-blend-luminosity transition-[filter] duration-500 will-change-transform hover:mix-blend-normal"
        >
          {available ? (
            <Image
              src={PORTRAIT_ASSET}
              alt={alt}
              fill
              // The hero only shows the portrait from lg up. Lazy loading keeps
              // phones (where its column is display:none) from downloading it;
              // on desktop it is in view at once, so it still starts straight
              // away, and at high priority.
              loading="lazy"
              fetchPriority="high"
              sizes="(max-width: 1024px) 1px, 25rem"
              className="object-contain object-bottom"
              style={{
                maskImage: "linear-gradient(to bottom, #000 78%, transparent 99%)",
                WebkitMaskImage: "linear-gradient(to bottom, #000 78%, transparent 99%)",
              }}
            />
          ) : (
            <PortraitPlaceholder />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Shown until the real cutout is in place. A composition, not a stand-in for a
 * person: no figure is implied and nothing needs removing later.
 */
function PortraitPlaceholder() {
  return (
    <div aria-hidden className="relative h-full w-full">
      <div className="absolute inset-x-[16%] bottom-[6%] top-[14%] overflow-hidden rounded-t-full border border-line-strong/60">
        <div className="hairline-grid h-full w-full opacity-70" />
      </div>
    </div>
  );
}
