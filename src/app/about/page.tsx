import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Timeline, type TimelineEntry } from "@/components/content/timeline";
import { Reveal } from "@/components/motion/reveal";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { PORTRAIT_ASSET, profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { skillCategories } from "@/data/skills";
import { isPhotoShown } from "@/lib/assets";
import { formatPeriod, joinMeta } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import type { CSSProperties } from "react";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: profile.introduction,
  path: "/about",
});

const educationEntries: TimelineEntry[] = education.map((entry) => ({
  id: entry.id,
  title: entry.program,
  subtitle: entry.institution,
  period: formatPeriod(entry.start, entry.end),
  meta: joinMeta([
    entry.specialisation,
    entry.location,
    entry.score,
    entry.status === "in-progress" ? "in progress" : null,
  ]),
  highlights: entry.highlights,
  href: entry.url,
  current: entry.status === "in-progress",
}));

const experienceEntries: TimelineEntry[] = experience.map((entry) => ({
  id: entry.id,
  title: entry.role,
  subtitle: entry.organisation,
  period: formatPeriod(entry.start, entry.end),
  meta: joinMeta([entry.kind.replace("-", " "), entry.location]),
  summary: entry.summary,
  highlights: entry.highlights,
  tags: entry.stack,
  href: entry.url,
  current: entry.end === null,
}));

/** Each skill group lights up in its own colour on hover. */
const GROUP_COLORS = ["#d7ff3a", "#ff5a36", "#7b8fff", "#b98cff", "#2ee6c5"];

/**
 * No role yet, so the timeline ends on what is being looked for rather than on
 * an invented job. Taken from the profile's own availability line.
 */
const nextEntry: TimelineEntry = {
  id: "next",
  title: "Looking for a first internship",
  subtitle: profile.availability,
  period: "next",
  current: true,
};

export default function AboutPage() {
  // Off while showPhoto is false: no frame is rendered and nothing is requested.
  const portraitAvailable = isPhotoShown();
  const journey = [
    ...experienceEntries,
    ...(experienceEntries.length === 0 ? [nextEntry] : []),
    ...educationEntries,
  ];

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineering that starts at the data and ends at the interface."
        lede={profile.positioning}
      />

      <Section flush>
        {/* With the photo: photo | everything else. Without it: introduction |
            focus areas and details, two even columns, so no space is left empty. */}
        <div
          className={cn(
            "grid gap-12 lg:gap-20",
            portraitAvailable ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-2",
          )}
        >
          {portraitAvailable ? (
            <Reveal>
              <div
                data-reveal
                className="relative isolate mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] border border-line lg:sticky lg:top-[calc(var(--header-h)+2rem)]"
                style={{ background: "var(--liquid-fallback)" }}
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 -z-10 h-1/2"
                  style={{ background: "linear-gradient(180deg, transparent, rgb(7 7 11 / 0.6))" }}
                />
                <Image
                  src={PORTRAIT_ASSET}
                  alt={`${profile.name}, ${profile.role}`}
                  fill
                  // In the first viewport on every screen size: the LCP image.
                  preload
                  sizes="(max-width: 1024px) 28rem, 32vw"
                  className="object-contain object-bottom"
                />
              </div>
            </Reveal>
          ) : null}

          {portraitAvailable ? null : (
            <Reveal>
              <p
                data-reveal
                className="text-xl leading-relaxed text-fg sm:text-2xl sm:leading-relaxed lg:sticky lg:top-[calc(var(--header-h)+2rem)]"
              >
                {profile.introduction}
              </p>
            </Reveal>
          )}

          <Reveal className="flex flex-col gap-10">
            {portraitAvailable ? (
              <p data-reveal className="text-xl leading-relaxed text-fg sm:text-2xl sm:leading-relaxed">
                {profile.introduction}
              </p>
            ) : null}

            <div data-reveal className="flex flex-col gap-4">
              <span className="eyebrow">What I build</span>
              <ul className="border-t border-line">
                {profile.focusAreas.map((area, index) => (
                  <li
                    key={area.label}
                    className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1.5 border-b border-line py-5"
                  >
                    <span className="row-span-2 pt-0.5 font-mono text-xs text-fg-subtle">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg text-lime">
                      {area.label}
                    </h2>
                    <p className="text-[0.9375rem] leading-relaxed text-fg-muted">{area.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <dl data-reveal className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              <div className="flex flex-col gap-1.5 bg-surface p-5">
                <dt className="eyebrow">Role</dt>
                <dd className="text-fg">{profile.roleLong}</dd>
              </div>
              {profile.location ? (
                <div className="flex flex-col gap-1.5 bg-surface p-5">
                  <dt className="eyebrow">Based in</dt>
                  <dd className="text-fg">{profile.location}</dd>
                </div>
              ) : null}
              <div className="flex flex-col gap-1.5 bg-surface p-5 sm:col-span-2">
                <dt className="eyebrow">Looking for</dt>
                <dd className="flex flex-wrap gap-2 pt-1">
                  {profile.goals.map((goal) => (
                    <span
                      key={goal}
                      className="rounded-full bg-lime px-3.5 py-1.5 text-sm font-semibold text-on-accent"
                    >
                      {goal}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="journey-heading">
        <Reveal className="flex flex-col gap-14">
          <div data-reveal>
            <SectionHeading
              id="journey-heading"
              eyebrow="Timeline"
              title="Where I am, and where I'm headed"
            />
          </div>
          <div data-reveal>
            <Timeline entries={journey} />
          </div>
        </Reveal>
      </Section>

      <Section labelledBy="skills-heading" flush>
        <Reveal className="flex flex-col gap-12">
          <div data-reveal>
            <SectionHeading
              id="skills-heading"
              eyebrow="Skills"
              title="The technical ground"
              lede="Taken straight from my resume, grouped by the layer each one belongs to."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {skillCategories.map((category, index) => (
              <div
                key={category.id}
                data-reveal
                style={{ "--c": GROUP_COLORS[index % GROUP_COLORS.length] } as CSSProperties}
                className="flex flex-col gap-5 rounded-[28px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-[var(--c)] sm:p-7"
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl text-[var(--c)]">{category.title}</h3>
                  <p className="text-sm text-fg-subtle">{category.summary}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line-strong bg-void px-3.5 py-1.5 text-sm text-fg-muted transition-colors duration-300 hover:border-[var(--c)] hover:bg-[var(--c)] hover:text-on-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {achievements.length > 0 ? (
        <Section labelledBy="achievements-heading">
          <Reveal className="flex flex-col gap-12">
            <div data-reveal>
              <SectionHeading
                id="achievements-heading"
                eyebrow="Highlights"
                title="Awards, competitions, and community"
              />
            </div>
            <ul data-reveal className="border-t border-line">
              {achievements.map((achievement) => (
                <li
                  key={achievement.id}
                  className="grid gap-3 border-b border-line py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
                >
                  <p className="label tabular sm:pt-1.5">{achievement.date ?? achievement.kind}</p>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl leading-snug">
                      {achievement.url ? (
                        <a
                          href={achievement.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent"
                        >
                          {achievement.title}
                        </a>
                      ) : (
                        achievement.title
                      )}
                    </h3>
                    {achievement.organisation ? (
                      <p className="text-sm text-fg-muted">{achievement.organisation}</p>
                    ) : null}
                    <p className="measure text-sm leading-relaxed text-fg-muted">
                      {achievement.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      ) : null}
    </>
  );
}
