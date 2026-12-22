"use client";

import { useId, useState } from "react";
import { ProjectCards } from "@/components/projects/project-cards";
import { EmptyState } from "@/components/ui/empty-state";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const ALL = "All";

/**
 * The project index with category filters. Chips are built from the
 * categories the projects actually carry, in the order they first appear,
 * so a new category shows up the moment a project uses it.
 */
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(ALL);
  const statusId = useId();

  const categories = [
    ALL,
    ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean))),
  ] as string[];

  const visible =
    selected === ALL ? projects : projects.filter((project) => project.category === selected);

  if (projects.length === 0) {
    return (
      <EmptyState
        eyebrow="Projects"
        title="Case studies are being written up"
        body="They go live as each one is finished, so what you read here is the whole story or nothing."
      />
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {categories.length > 2 ? (
        <div className="flex flex-col gap-4">
          <ul aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = category === selected;
              const count =
                category === ALL
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              return (
                <li key={category}>
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-controls={statusId}
                    onClick={() => setSelected(category)}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[0.9375rem] font-semibold transition-[border-color,color] duration-300",
                      active
                        ? "border-transparent text-on-accent [background:var(--grad-soft)]"
                        : "border-white/25 bg-void/50 text-fg hover:border-white/60",
                    )}
                  >
                    {category}
                    <span className={cn("font-mono text-xs", active ? "text-on-accent" : "text-fg-subtle")}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p id={statusId} role="status" className="label">
            Showing {visible.length} of {projects.length}
          </p>
        </div>
      ) : null}

      <ProjectCards key={selected} projects={visible} as="h2" />
    </div>
  );
}
