import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCards } from "@/components/projects/project-cards";
import type { Project } from "@/data/projects";

/** The homepage carries at most this many case studies. */
export const FEATURED_LIMIT = 5;

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, FEATURED_LIMIT);

  return (
    <section id="work" aria-labelledby="work-heading" className="shell scroll-mt-[var(--header-h)]">
      <Reveal className="flex flex-col">
        <div data-reveal className="mb-9 mt-24 flex flex-wrap items-end justify-between gap-5">
          <h2 id="work-heading" className="section-title">
            Selected work
          </h2>
          <p className="max-w-[24rem] text-fg-muted">
            LLM, retrieval and ML systems, from the data pipeline to the interface people use.
          </p>
        </div>

        {featured.length > 0 ? (
          <ProjectCards projects={featured} />
        ) : (
          <EmptyState
            eyebrow="Selected work"
            title="Case studies are being written up"
            body="They go live as each one is finished, so what you read here is the whole story or nothing."
          />
        )}

        <div data-reveal className="mt-10 flex justify-center">
          <Button href="/projects" variant="outline">
            All projects
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
