import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { Reveal } from "@/components/motion/reveal";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Applied LLM, retrieval and machine learning projects: the problem, the approach, the architecture and the stack.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Systems I've built."
        lede="Each one is written up the same way: the problem, the approach, how it is put together, and the stack it runs on."
        meta={projects.length > 0 ? `${projects.length} projects` : undefined}
      />

      <Section flush>
        <Reveal>
          <div data-reveal>
            <ProjectExplorer projects={projects} />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
