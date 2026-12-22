import { Hero } from "@/components/home/hero";
import { SkillsMarquee } from "@/components/home/skills-marquee";
import { Stats, type Stat } from "@/components/home/stats";
import { FeaturedWork } from "@/components/home/featured-work";
import { AboutTeaser } from "@/components/home/about-teaser";
import { CertificatesPreview } from "@/components/home/certificates-preview";
import { ContactCta } from "@/components/home/contact-cta";
import { featuredProjects, hasWrittenCaseStudy, projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { PORTRAIT_ASSET } from "@/data/profile";
import { hasPublicAsset } from "@/lib/assets";

/**
 * Every figure is computed from the data files; nothing here is typed in by
 * hand. `projects` holds only published projects, so the counts match what
 * the site actually shows.
 */
function buildStats(): Stat[] {
  const degree = education[0];
  const stats: Stat[] = [
    { value: projects.length, label: "AI projects" },
    { value: certificates.length, label: "Certifications" },
    { value: projects.filter(hasWrittenCaseStudy).length, label: "Case studies written" },
  ];

  if (degree?.specialisationShort) {
    stats.push({
      value: degree.specialisationShort,
      label: `CSE specialisation, ${degree.institutionShort ?? degree.institution}`,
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
      <SkillsMarquee />
      <Stats stats={buildStats()} />
      <FeaturedWork projects={highlights} />
      <AboutTeaser />
      <CertificatesPreview />
      <ContactCta />
    </>
  );
}
