import { Hero } from "@/components/home/hero";
import { StatsStrip, type Stat } from "@/components/home/stats-strip";
import { AboutTeaser } from "@/components/home/about-teaser";
import { TechWall } from "@/components/home/tech-wall";
import { FeaturedWork } from "@/components/home/featured-work";
import { CertificatesPreview } from "@/components/home/certificates-preview";
import { ContactCta } from "@/components/home/contact-cta";
import { featuredProjects, projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { PORTRAIT_ASSET } from "@/data/profile";
import { hasPublicAsset } from "@/lib/assets";

/** Every figure is computed from the data files; nothing here is typed in by hand. */
function buildStats(): Stat[] {
  const degree = education[0];
  const stats: Stat[] = [
    {
      // `projects` holds only published projects, so this matches what the
      // site actually shows.
      value: projects.filter((project) => project.github).length,
      label: "AI projects on GitHub",
    },
    { value: certificates.length, label: "certifications" },
    { value: "RAG", label: "LLMs, embeddings, agents" },
  ];

  if (degree) {
    stats.push({
      value: degree.abbreviation ?? degree.program,
      label: `${degree.program.split(",")[0]}, ${degree.start}–${degree.end ?? "present"}`,
    });
  }

  return stats;
}

export default function HomePage() {
  // Resolved at build time: the hero shows the real cutout the moment the file
  // is in place, and asks for nothing while it is not.
  const portraitAvailable = hasPublicAsset(PORTRAIT_ASSET);

  // Fall back to the full list so the homepage still leads with work before
  // anything has been explicitly flagged as featured.
  const highlights = featuredProjects.length > 0 ? featuredProjects : projects;

  return (
    <>
      <Hero portraitAvailable={portraitAvailable} />
      <StatsStrip stats={buildStats()} />
      <AboutTeaser />
      <TechWall />
      <FeaturedWork projects={highlights} />
      <CertificatesPreview />
      <ContactCta />
    </>
  );
}
