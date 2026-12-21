import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function Pager({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "glow-card group flex min-h-48 flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9",
        isNext && "sm:items-end sm:text-right",
      )}
    >
      <span className="flex items-center gap-3 font-mono text-[0.8125rem] text-fg-subtle transition-colors group-hover:text-accent">
        {isNext ? null : (
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-2">
            ←
          </span>
        )}
        {isNext ? "next project" : "previous project"}
        {isNext ? (
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
            →
          </span>
        ) : null}
      </span>
      <span className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] text-fg transition-colors group-hover:text-accent">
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
    <nav aria-label="Project navigation" className="grid gap-4 sm:grid-cols-2">
      {previous ? <Pager project={previous} direction="previous" /> : <span aria-hidden className="hidden sm:block" />}
      {next ? <Pager project={next} direction="next" /> : null}
    </nav>
  );
}
