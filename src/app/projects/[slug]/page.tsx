import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { EmptyState } from "@/components/ui/empty-state";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectPager } from "@/components/projects/project-pager";
import { ProjectToc, type TocItem } from "@/components/projects/project-toc";
import { ScreenshotPlaceholder } from "@/components/projects/screenshot-placeholder";
import { Reveal } from "@/components/motion/reveal";
import {
  getProject,
  getProjectLinks,
  getProjectNeighbours,
  hasCaseStudy,
  projects,
  type ProjectSection,
  type ProjectStatus,
} from "@/data/projects";
import { pageMetadata } from "@/lib/site";

/** Only published slugs resolve; anything else is a 404 rather than a shell page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description:
      project.shortDescription ?? `${project.title}, a project by Mayank Swaroop Nandan.`,
    path: `/projects/${project.slug}`,
  });
}

const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "shipped",
  "in-progress": "in progress",
  archived: "archived",
};

/** Every body section shares this frame: mono index, heading, then content. */
function BodySection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-reveal
      className="flex scroll-mt-[calc(var(--header-h)+2rem)] flex-col gap-6 border-t border-line pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-accent">{String(index).padStart(2, "0")}</span>
        <h2 id={`${id}-heading`} className="text-[clamp(1.75rem,3vw,2.25rem)] tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function ProseBlocks({ sections }: { sections: ProjectSection[] }) {
  return (
    <div className="flex flex-col">
      {sections.map((section) => (
        <div
          key={section.heading}
          className="flex flex-col gap-3 border-t border-line py-6 first:border-t-0 first:pt-0"
        >
          <h3 className="font-mono text-sm font-medium tracking-normal text-accent">
            {section.heading}
          </h3>
          <p className="measure leading-relaxed text-fg-muted">{section.body}</p>
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="flex flex-col gap-2 pt-1">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg-muted">
                  <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const links = getProjectLinks(project);
  const { previous, next } = getProjectNeighbours(project.slug);
  const architecture = project.architecture ?? [];
  const implementation = project.implementation ?? [];
  const features = project.features ?? [];
  const metrics = project.metrics ?? [];
  const gallery = project.gallery ?? [];
  const stack = project.stack ?? [];
  const documented = hasCaseStudy(project);

  // Only sections with data get a heading and a contents entry.
  const toc: TocItem[] = [
    project.problem ? { id: "problem", label: "Problem" } : null,
    project.approach ? { id: "approach", label: "Approach" } : null,
    architecture.length > 0 ? { id: "architecture", label: "Architecture" } : null,
    implementation.length > 0 ? { id: "implementation", label: "Implementation" } : null,
    features.length > 0 ? { id: "features", label: "Features" } : null,
    metrics.length > 0 ? { id: "metrics", label: "Metrics" } : null,
    documented ? { id: "screens", label: "Screens" } : null,
  ].filter((item): item is TocItem => item !== null);
  const indexOf = (id: string) => toc.findIndex((item) => item.id === id) + 1;

  const chips = [
    project.role ? `role · ${project.role}` : null,
    project.date ? `date · ${project.date}` : null,
    project.status ? `status · ${STATUS_LABEL[project.status]}` : null,
  ].filter((chip): chip is string => chip !== null);

  return (
    <>
      <PageHeader
        eyebrow="Project"
        title={project.title}
        lede={project.shortDescription}
        breadcrumb={
          <p className="font-mono text-[0.8125rem] text-fg-subtle">
            <span aria-hidden className="text-accent/70">{"// "}</span>
            <Link href="/projects" className="text-accent transition-colors hover:text-accent-bright">
              projects
            </Link>
            <span aria-hidden> / </span>
            <span className="text-fg-muted">{project.slug}</span>
          </p>
        }
      >
        <div className="flex flex-col gap-6">
          {chips.length > 0 || stack.length > 0 ? (
            <ul aria-label="Project details" className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip}>
                  <Tag className="text-fg">{chip}</Tag>
                </li>
              ))}
              {stack.map((item) => (
                <li key={item}>
                  <Tag className="border-accent/25 text-accent">{item}</Tag>
                </li>
              ))}
            </ul>
          ) : null}

          {links.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {links.map((link, index) => (
                <Button
                  key={link.href}
                  href={link.href}
                  external
                  size="md"
                  variant={index === 0 ? "primary" : "outline"}
                >
                  {link.label} ↗
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </PageHeader>

      <Section flush>
        <Reveal className="flex flex-col gap-16 lg:gap-24">
          {project.image ? (
            <div
              data-reveal
              className="edge-highlight overflow-hidden rounded-3xl border border-line bg-well"
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                sizes="(max-width: 1280px) 100vw, 80rem"
                className="h-auto w-full"
                preload
              />
            </div>
          ) : documented ? (
            <div data-reveal>
              <ScreenshotPlaceholder label={`${project.title} · cover`} aspect="aspect-[16/9] sm:aspect-[21/9]" />
            </div>
          ) : null}

          {!documented ? (
            <div data-reveal>
              <EmptyState
                eyebrow="case study"
                title="This write-up is still being written"
                body="The repository is public and is the most accurate record of the work right now. The full case study (problem, approach, architecture and stack) will follow here."
                action={
                  project.github ? (
                    <Button href={project.github} external variant="outline" size="sm">
                      View the repository ↗
                    </Button>
                  ) : undefined
                }
              />
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[13rem_1fr] lg:gap-20">
              <aside className="hidden lg:block">
                <div className="sticky top-[calc(var(--header-h)+2rem)]">
                  <ProjectToc items={toc} />
                </div>
              </aside>

              <div className="flex min-w-0 flex-col gap-14">
                {project.problem ? (
                  <BodySection id="problem" index={indexOf("problem")} title="Problem">
                    <p className="measure text-lg leading-relaxed text-fg-muted">{project.problem}</p>
                  </BodySection>
                ) : null}

                {project.approach ? (
                  <BodySection id="approach" index={indexOf("approach")} title="Approach">
                    <p className="measure text-lg leading-relaxed text-fg-muted">{project.approach}</p>
                  </BodySection>
                ) : null}

                {architecture.length > 0 ? (
                  <BodySection id="architecture" index={indexOf("architecture")} title="Architecture">
                    <ProseBlocks sections={architecture} />
                  </BodySection>
                ) : null}

                {implementation.length > 0 ? (
                  <BodySection id="implementation" index={indexOf("implementation")} title="Implementation">
                    <ProseBlocks sections={implementation} />
                  </BodySection>
                ) : null}

                {features.length > 0 ? (
                  <BodySection id="features" index={indexOf("features")} title="Features">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="glow-card flex gap-4 rounded-2xl p-5 text-[0.9375rem] leading-relaxed text-fg-muted"
                        >
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgb(125_249_196/0.8)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </BodySection>
                ) : null}

                {metrics.length > 0 ? (
                  <BodySection id="metrics" index={indexOf("metrics")} title="Metrics">
                    <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="glow-card flex flex-col-reverse justify-end gap-3 rounded-2xl p-6"
                        >
                          <dt className="flex flex-col gap-1">
                            <span className="text-sm text-fg-muted">{metric.label}</span>
                            {metric.note ? (
                              <span className="text-xs leading-relaxed text-fg-subtle">{metric.note}</span>
                            ) : null}
                          </dt>
                          <dd className="font-display text-[2.75rem] font-medium leading-none tracking-[-0.04em] text-accent tabular">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </BodySection>
                ) : null}

                <BodySection id="screens" index={indexOf("screens")} title="Screens">
                  {gallery.length > 0 ? (
                    <ProjectGallery images={gallery} />
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <ScreenshotPlaceholder label="screen 01" aspect="aspect-[4/3]" />
                      <ScreenshotPlaceholder label="screen 02" aspect="aspect-[4/3]" />
                    </div>
                  )}
                </BodySection>
              </div>
            </div>
          )}

          <div data-reveal className="flex flex-col gap-8 border-t border-line pt-12">
            <ProjectPager previous={previous} next={next} />
            <div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 font-mono text-sm text-fg-muted transition-colors hover:text-accent"
              >
                <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
                all projects
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
