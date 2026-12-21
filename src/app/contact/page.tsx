import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { CopyEmail } from "@/components/contact/copy-email";
import { ContactChannels } from "@/components/contact/contact-channels";
import { liveContactChannels, pendingContactChannels, primaryEmail, profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: profile.availability,
  path: "/contact",
});

/** No form: nothing here is wired to a backend, so every line goes direct. */
export default function ContactPage() {
  const others = liveContactChannels.filter((channel) => channel.id !== "email");

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden pt-[calc(var(--header-h)+4.5rem)] sm:pt-[calc(var(--header-h)+6rem)]"
    >
      <div
        aria-hidden
        className="hairline-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(70%_70%_at_80%_10%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow-accent) / 0.12), transparent)" }}
      />

      <div className="shell">
        {/* Above the fold: CSS entrance, so the headline never waits on hydration. */}
        <div className="flex flex-col gap-10">
          <p data-enter style={{ "--i": 0 } as CSSProperties} className="flex items-center gap-3 font-mono text-[0.8125rem] text-accent">
            <span aria-hidden className="pulse-dot" />
            {profile.status}
          </p>
          <h1 id="contact-heading" data-enter style={{ "--i": 1 } as CSSProperties} className="display text-[clamp(4rem,13vw,10rem)]">
            Say hello.
          </h1>
          <p
            data-enter
            style={{ "--i": 2 } as CSSProperties}
            className="measure text-lg leading-relaxed text-fg-muted sm:text-xl"
          >
            {profile.availability} The quickest way to reach me is email; I read everything.
          </p>
          {primaryEmail ? (
            <div data-enter style={{ "--i": 3 } as CSSProperties} className="pt-2">
              <CopyEmail email={primaryEmail} />
            </div>
          ) : null}
        </div>
      </div>

      <Section>
        <Reveal className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
          <div data-reveal className="flex flex-col gap-4">
            <span className="eyebrow">elsewhere</span>
            <p className="text-sm leading-relaxed text-fg-subtle">
              Code on GitHub, everything else on LinkedIn.
              {profile.location ? ` Based in ${profile.location}.` : null}
            </p>
          </div>
          <div data-reveal>
            <ContactChannels live={others} pending={pendingContactChannels} />
          </div>
        </Reveal>
      </Section>
    </section>
  );
}
