"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface TiltCardProps {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  "aria-label"?: string;
}

/**
 * A linked card that tilts toward the pointer and carries a spotlight.
 *
 * Pointer position is written to `--x` / `--y` (percentages) for the
 * spotlight gradient in CSS, and the card rotates by
 * rotateX((.5 − y) × 7°) rotateY((x − .5) × 9°). The parent grid supplies the
 * 1200px perspective. Fine pointers only, off with reduced motion; both reset
 * when the pointer leaves.
 */
export function TiltCard({ href, className, style, children, ...rest }: TiltCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const frame = useRef(0);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const active = finePointer && !reduced;

  const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!active || !node || event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = node.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      node.style.setProperty("--x", `${x * 100}%`);
      node.style.setProperty("--y", `${y * 100}%`);
      node.style.transform = `rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`;
    });
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    node.style.transform = "";
  };

  return (
    <Link
      ref={ref}
      href={href}
      data-cursor="grow"
      className={className}
      style={style}
      onPointerMove={move}
      onPointerLeave={reset}
      {...rest}
    >
      {children}
    </Link>
  );
}
