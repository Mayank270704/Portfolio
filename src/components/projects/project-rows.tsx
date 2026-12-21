"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectRowsProps {
  projects: Project[];
  /** Heading level for each title, so the list nests under its section. */
  as?: "h2" | "h3";
  className?: string;
}

/**
 * Projects as an index, not cards.
 *
 * Each row: number, title, category, arrow. Hovering tints the row, slides the
 * title in, and turns the arrow 45°. Rows whose project has an `image` also
 * float a preview that follows the cursor (fine pointers only, motion allowed).
 */
export function ProjectRows({ projects, as: Heading = "h3", className }: ProjectRowsProps) {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const withPreview = finePointer && !reduced && projects.some((project) => project.image);

  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!withPreview || !list || !preview) return;

    let cancelled = false;
    let onMove: ((event: PointerEvent) => void) | undefined;

    // Loaded only when a preview can actually appear (desktop, motion on, and
    // at least one project with an image).
    void import("@/lib/gsap").then(({ gsap }) => {
      if (cancelled) return;
      const x = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3.out" });
      onMove = (event: PointerEvent) => {
        x(event.clientX + 24);
        y(event.clientY - 90);
      };
      list.addEventListener("pointermove", onMove, { passive: true });
    });

    return () => {
      cancelled = true;
      if (onMove) list.removeEventListener("pointermove", onMove);
    };
  }, [withPreview]);

  return (
    <>
      <ul
        ref={listRef}
        onPointerLeave={() => setActive(null)}
        className={cn("border-t border-line", className)}
      >
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              onPointerEnter={() => setActive(project.image ? project : null)}
              className="group relative grid grid-cols-1 items-center gap-2 border-b border-line py-7 md:grid-cols-[60px_1fr_220px_40px] md:gap-6 md:py-8 lg:grid-cols-[60px_1fr_260px_40px]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-accent/[0.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              <span
                aria-hidden
                className="relative hidden font-mono text-sm text-fg-subtle transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-5 group-hover:text-accent md:block"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="relative order-2 flex min-w-0 flex-col gap-1.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 md:order-none">
                <Heading className="font-display text-[1.625rem] font-medium leading-tight tracking-[-0.03em] text-fg sm:text-[1.875rem]">
                  {project.title}
                </Heading>
                {project.shortDescription ? (
                  <span className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-fg-subtle transition-colors duration-300 group-hover:text-fg-muted md:line-clamp-1">
                    {project.shortDescription}
                  </span>
                ) : null}
              </span>

              <span className="relative order-1 font-mono text-xs text-accent md:order-none md:text-[0.8125rem] md:text-fg-subtle md:group-hover:text-accent">
                {(project.category ?? "project").toLowerCase()}
              </span>

              <span
                aria-hidden
                className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-line-strong text-fg-muted transition-[transform,color,border-color,background-color] duration-500 ease-out-expo group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent md:flex"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {withPreview ? (
        <div
          ref={previewRef}
          aria-hidden
          className={cn(
            "pointer-events-none fixed left-0 top-0 z-40 w-72 overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl transition-[opacity,scale] duration-300",
            active ? "scale-100 opacity-100" : "scale-90 opacity-0",
          )}
        >
          {active?.image ? (
            <Image
              src={active.image.src}
              alt=""
              width={active.image.width}
              height={active.image.height}
              sizes="18rem"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
          ) : null}
        </div>
      ) : null}
    </>
  );
}
