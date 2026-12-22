import Link from "next/link";
import type { CSSProperties } from "react";
import { projectColor, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function Pager({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      rel={isNext ? "next" : "prev"}
      data-cursor="grow"
      // Each card carries its neighbour's colour, so the way on reads at a glance.
      style={{ "--c": projectColor(project) } as CSSProperties}
      className={cn("work-card group !min-h-48 gap-8", isNext && "sm:items-end sm:text-right")}
    >
      <div data-blob aria-hidden />
      <span className="flex items-center gap-3 font-semibold text-[var(--c-ink)]">
        {isNext ? null : (
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-2">
            ←
          </span>
        )}
        {isNext ? "Next project" : "Previous project"}
        {isNext ? (
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
            →
          </span>
        ) : null}
      </span>
      <span className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-fg">
        {project.title}
      </span>
    </Link>
  );
}

/**
 * Previous/next within the published order. Renders nothing when there is only
 * one project, and keeps the remaining side aligned when only one neighbour
 * exists.
 */
export function ProjectPager({ previous, next }: { previous: Project | null; next: Project | null }) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Project navigation" className="grid gap-[22px] sm:grid-cols-2">
      {previous ? <Pager project={previous} direction="previous" /> : <span aria-hidden className="hidden sm:block" />}
      {next ? <Pager project={next} direction="next" /> : null}
    </nav>
  );
}
