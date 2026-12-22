"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// The shader is a client island, fetched after the page has painted: the
// server HTML carries only the CSS gradient it fades in over.
const LiquidField = dynamic(() => import("@/components/background/liquid-field"), { ssr: false });

/**
 * A full-bleed liquid layer. Place it inside an element marked
 * `data-liquid-host` so the shader can follow the pointer across everything
 * layered over it.
 */
export function LiquidBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ background: "var(--liquid-fallback)" }}
    >
      <LiquidField />
    </div>
  );
}
