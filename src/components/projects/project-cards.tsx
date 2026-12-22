import type { CSSProperties } from "react";
import { TiltCard } from "@/components/motion/tilt-card";
import { projectColor, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardsProps {
  projects: Project[];
  /** Heading level for card titles. */
  as?: "h2" | "h3";
  /** The first card spans both columns and stands taller. */
  leadFirst?: boolean;
  className?: string;
}

/**
 * Projects as a two-column grid of tilt cards, each in its own colour: a
 * blurred blob in the corner, a spotlight that follows the pointer, and a
 * border that lights up on hover.
 *
 * Each card sits in a `data-reveal` cell, so inside a Reveal the cards rise
 * in turn, odd and even 0.12s apart.
 */
export function ProjectCards({ projects, as: Heading = "h3", leadFirst = true, className }: ProjectCardsProps) {
  return (
    <ul className={cn("grid gap-[22px] md:grid-cols-2", className)}>
      {projects.map((project, index) => {
        const lead = leadFirst && index === 0;
        return (
          <li
            key={project.slug}
            data-reveal
            data-reveal-delay={(index % 2) * 0.12}
            className={cn("[perspective:1200px]", lead && "md:col-span-2")}
          >
            <TiltCard
              href={`/projects/${project.slug}`}
              className={cn("work-card h-full", lead ? "md:min-h-[440px]" : "max-md:min-h-[320px]")}
              style={{ "--c": projectColor(project) } as CSSProperties}
            >
              <div data-blob aria-hidden />

              <div className="flex items-center justify-between gap-3 text-[0.9375rem] font-semibold">
                {project.category ? (
                  <span className="rounded-full bg-[var(--c-ink)] px-3.5 py-1.5 text-on-accent">
                    {project.category}
                  </span>
                ) : (
                  <span />
                )}
                {project.date ? <span className="text-fg-muted">{project.date}</span> : null}
              </div>

              <div className="mt-16">
                <Heading className={cn("card-title", lead && "max-w-[18ch]")}>{project.title}</Heading>
                {project.shortDescription ? (
                  <p className="mt-3.5 max-w-[38rem] text-[#cfcfdc]">{project.shortDescription}</p>
                ) : null}
                <span data-go className="mt-[22px] inline-flex items-center gap-2 font-semibold text-[var(--c-ink)]">
                  Case study
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </div>
            </TiltCard>
          </li>
        );
      })}
    </ul>
  );
}
