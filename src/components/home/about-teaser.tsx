import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

/**
 * The short version of About: the introduction on the left, the three focus
 * areas on the right as hairline-separated rows. The full story is on /about.
 */
export function AboutTeaser() {
  return (
    <Section labelledBy="about-teaser-heading">
      <Reveal className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="flex flex-col gap-7">
          <span data-reveal className="eyebrow">
            about
          </span>
          <h2 id="about-teaser-heading" data-reveal className="section-title max-w-xl">
            From raw data to a model someone can use.
          </h2>
          <p data-reveal className="measure text-base leading-relaxed text-fg-muted sm:text-lg">
            {profile.introduction}
          </p>
          <div data-reveal>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 font-mono text-sm text-accent transition-colors hover:text-accent-bright"
            >
              more about me
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <span data-reveal className="label mb-4">
            what I build
          </span>
          <ul className="border-t border-line">
            {profile.focusAreas.map((area, index) => (
              <li
                key={area.label}
                data-reveal
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1.5 border-b border-line py-6 transition-colors duration-300 hover:bg-accent/[0.03]"
              >
                <span className="row-span-2 pt-0.5 font-mono text-xs text-fg-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-sm text-accent">{area.label}</span>
                <span className="text-[0.9375rem] leading-relaxed text-fg-muted">{area.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
