import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

/** Lime, coral, blue: one per focus area. */
const ACCENTS = ["text-lime", "text-coral", "text-blue-soft"];

/**
 * The short version of About: the introduction on the left, the focus areas
 * on the right. The full story is on /about.
 */
export function AboutTeaser() {
  return (
    <Section labelledBy="about-teaser-heading">
      <Reveal className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="flex flex-col gap-7">
          <span data-reveal className="eyebrow">
            About
          </span>
          <h2 id="about-teaser-heading" data-reveal className="section-title">
            From raw data to a model someone can use.
          </h2>
          <p data-reveal className="measure text-fg-muted sm:text-lg">
            {profile.introduction}
          </p>
          <div data-reveal>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 font-semibold text-lime transition-colors hover:text-accent-bright"
            >
              More about me
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <span data-reveal className="eyebrow mb-4">
            What I build
          </span>
          <ul className="border-t border-line">
            {profile.focusAreas.map((area, index) => (
              <li
                key={area.label}
                data-reveal
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1.5 border-b border-line py-6"
              >
                <span className="row-span-2 pt-1 font-mono text-xs text-fg-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`font-display text-xl font-bold ${ACCENTS[index % ACCENTS.length]}`}>
                  {area.label}
                </span>
                <span className="leading-relaxed text-fg-muted">{area.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
