import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { ProjectRows } from "@/components/projects/project-rows";
import type { Project } from "@/data/projects";

/** The homepage carries at most this many case studies. */
export const FEATURED_LIMIT = 5;

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, FEATURED_LIMIT);

  return (
    <Section id="work" labelledBy="work-heading" className="scroll-mt-[var(--header-h)]">
      <Reveal className="flex flex-col gap-12">
        <div data-reveal>
          <SectionHeading
            id="work-heading"
            eyebrow="selected work"
            title="Systems I've built"
            lede="Applied LLMs, retrieval and machine learning, each one with its problem, approach and stack written up."
            action={
              <Button href="/projects" variant="outline" size="sm">
                All projects
              </Button>
            }
          />
        </div>

        <div data-reveal>
          {featured.length > 0 ? (
            <ProjectRows projects={featured} />
          ) : (
            <EmptyState
              eyebrow="selected work"
              title="Case studies are being written up"
              body="They go live as each one is finished, so what you read here is the whole story or nothing."
            />
          )}
        </div>
      </Reveal>
    </Section>
  );
}
