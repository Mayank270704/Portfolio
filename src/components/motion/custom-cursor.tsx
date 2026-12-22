"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** What makes the cursor grow: anything clickable, plus cards and the big CTA. */
const INTERACTIVE = "a, button, [role='button'], summary, label[for], [data-cursor='grow']";

const SIZE = 18;
const GROWN = 70;

/**
 * One 18px white circle with `mix-blend-mode: difference`, following the
 * pointer at a 0.2 lerp. It inverts whatever is under it, so it reads on the
 * liquid, on text and on the ground alike, and grows to 70px over anything
 * interactive.
 *
 * Only mounted for a fine pointer with motion allowed: touch devices and
 * reduced-motion visitors keep the native cursor and never load the loop.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = finePointer && !reduced;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    if (!enabled || !dot) return;

    const root = document.documentElement;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let raf = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      scale += (targetScale - scale) * 0.2;
      dot.style.transform = `translate3d(${pos.x - SIZE / 2}px, ${pos.y - SIZE / 2}px, 0) scale(${scale})`;

      const settled =
        Math.abs(target.x - pos.x) < 0.1 &&
        Math.abs(target.y - pos.y) < 0.1 &&
        Math.abs(targetScale - scale) < 0.005;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        root.classList.add("has-cursor");
        dot.style.opacity = "1";
      }

      const over = (event.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = over ? GROWN / SIZE : 1;
      wake();
    };

    const hide = () => {
      visible = false;
      root.classList.remove("has-cursor");
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] h-[18px] w-[18px] rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-300"
    />
  );
}
